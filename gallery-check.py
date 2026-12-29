"""Run with python gallery-check.py (Playwright + Chrome)."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parent
html = (root / 'encore.html').read_text()
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    page = browser.new_page(has_touch=True, viewport={'width': 360, 'height': 740})
    page.set_default_timeout(4000)
    page.set_content(html, wait_until='domcontentloaded')
    page.locator('[data-gallery-idx]').first.evaluate('b => b.click()')
    image = page.locator('#lightboxImg')
    expect(image).to_be_visible()
    meta = page.locator('#lightboxMeta')
    session = page.context.new_cdp_session(page)

    def swipe(dx, dy=0):
        box = image.bounding_box()
        for event, fraction in [('touchStart', 0), ('touchMove', .5), ('touchMove', 1), ('touchEnd', None)]:
            points = [] if fraction is None else [dict(x=180+dx*fraction, y=box['y']+box['height']/2+dy*fraction)]
            session.send('Input.dispatchTouchEvent', dict(type=event, touchPoints=points))
        page.wait_for_timeout(100)

    swipe(-110)
    assert meta.inner_text().startswith('02'), 'left swipe should advance'
    swipe(15)
    swipe(60, 100)
    assert meta.inner_text().startswith('02')
    swipe(110)
    assert meta.inner_text().startswith('01')
    for width in (360, 1200):
        page.set_viewport_size(dict(width=width, height=740))
        prev, nxt = [page.get_by_role('button', name='Foto '+s) for s in ('sebelumnya', 'berikutnya')]
        a, b = prev.bounding_box(), nxt.bounding_box()
        assert min(a['height'], b['height']) >= 44 and a['x'] < width/2 < b['x']
        nxt.click()
        assert meta.inner_text().startswith('02')
        page.keyboard.press('ArrowLeft')
        assert meta.inner_text().startswith('01')
    page.keyboard.press('Escape')
    expect(image).to_be_hidden()
    browser.close()
    print('Gallery OK')
