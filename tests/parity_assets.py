"""Run python tests/parity_assets.py ORIGINAL_URL REACT_URL with Playwright Chromium."""
import argparse
from collections import Counter
from playwright.sync_api import sync_playwright, Error


def audit(browser, url):
    page = browser.new_page(viewport={"width": 1440, "height": 900})
    page.route("https://**/*", lambda route: route.abort())
    page.goto(url, wait_until="domcontentloaded")
    errors = []
    results = {}
    for route in ('home', 'merch', 'galeri', 'home'):
        root = page.locator('#page-' + route)
        try:
            if results:
                page.locator(f'[data-route="{route}"]:visible, a[href="#/{route}"]:visible').first.click(timeout=3000)
            root.wait_for(state='visible', timeout=3000)
            page.wait_for_timeout(450)
            if route in results:
                continue
            sections = root.locator('section[id], #studio, #membersGrid, #stickerBoard, #vinylStage, #rgCanvas').evaluate_all('els=>els.map(e=>e.id)')
            images = root.locator('img:not([alt*="Preview Merch"])').evaluate_all("""async els => {
                return Promise.all(els.map(async img => {
                    img.loading = 'eager';
                    const src = img.currentSrc || img.src;
                    if (!src || src.startsWith('https:')) return null;
                    try { await img.decode() } catch { return 'BROKEN' }
                    const bytes = await (await fetch(src)).arrayBuffer();
                    return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))).join('-');
                }))
            }""")
            assets = Counter(filter(None, images))
            if (not assets and route != 'merch') or 'BROKEN' in assets:
                errors.append(route + ': missing or broken images')
            results[route] = set(sections), assets
            print(route, sorted(sections), assets.total(), 'images')
        except Error as exc:
            errors.append(route + ': ' + str(exc).splitlines()[0])
    page.close()
    return results, errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('original')
    parser.add_argument('react')
    args = parser.parse_args()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel='chrome')
        original, errors = audit(browser, args.original)
        if errors:
            raise SystemExit('Invalid baseline: ' + str(errors))
        react, errors = audit(browser, args.react)
        for route, (sections, images) in original.items():
            actual, media = react.get(route, (set(), Counter()))
            missing = sections - actual
            if missing or (route != 'merch' and images - media):
                errors.append(f'{route}: missing {sorted(missing)}, {(images-media).total()} images')
        if errors:
            raise SystemExit('\n'.join(errors))
        print('PASS: sections and non-merch images match (unreleased merch excluded)')


if __name__ == '__main__':
    main()