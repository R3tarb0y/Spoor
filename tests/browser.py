"""Run against the unconfigured local Gunicorn preview only; never send real email."""
from pathlib import Path
from playwright.sync_api import sync_playwright

artifacts = Path('dogfood-output/v2')
artifacts.mkdir(exist_ok=True, parents=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome')
    page = browser.new_page(reduced_motion='reduce')
    page.set_default_timeout(6000)
    errors, remote = [], []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request',lambda request: remote.append(request.url) if request.url.startswith('https:') else None)
    page.add_init_script("window.violations=[];document.addEventListener('securitypolicyviolation',e=>violations.push([e.effectiveDirective,e.blockedURI]))")
    response=page.goto('http://127.0.0.1:8794/')
    assert response.ok and "frame-ancestors 'none'" in response.headers['content-security-policy']
    page.wait_for_selector('#booking form')
    for width in (320,390,768,1024,1440):
        page.set_viewport_size({'width':width,'height':850})
        page.wait_for_timeout(250)
        overflow=page.evaluate("document.documentElement.scrollWidth-innerWidth")
        assert overflow<=1,(width,overflow)
        if width in (390,1440):page.screenshot(path=artifacts/f'cover{width}.jpg')
    assert not remote,remote
    assert page.locator('#audioDock').count()==0
    page.click('#addStickerBtn');assert page.locator('.zine-sticker').count()==3
    with page.expect_download() as dl:page.click('#poster')
    assert dl.value.suggested_filename.endswith('.png')
    page.click('#clearStickersBtn');assert page.locator('.zine-sticker').count()==2
    page.locator('[data-member-id]').first.click();page.wait_for_selector('#memberDrawerOverlay')
    page.keyboard.press('Escape');page.wait_for_selector('#memberDrawerOverlay',state='hidden')
    page.click('#stageToggle');page.wait_for_selector('#rgPlayBtn');page.click('#stageToggle')
    assert page.is_visible('#spoorter a[href="/club"]')
    page.locator('header [data-route=galeri]').first.click();page.wait_for_selector('#galeri')
    assert page.locator('[data-gallery-idx]').count()==18
    for key,n in [('live',12),('crowd',4),('archive',6),('all',18)]:
        page.click('[data-gallery-filter='+key+']');assert page.locator('[data-gallery-idx]').count()==n
        page.locator('[data-gallery-idx]').first.click();page.keyboard.press('ArrowLeft')
        assert page.inner_text('#lightboxMeta').startswith(str(n).zfill(2))
        page.keyboard.press('Escape')
    page.locator('header [data-route=merch]').first.click();page.wait_for_selector('#merch')
    page.reload();page.wait_for_selector('#merch')
    for w in [1366,390,320]:
        page.set_viewport_size(dict(width=w,height=840));page.wait_for_timeout(350)
        assert 'Coming Soon' in page.inner_text('#merch')
        assert not page.locator('#openBagBtn,#bagDrawerOverlay,[data-add-merch],#merch form').count()
        assert page.eval_on_selector('#merch','e=>e.scrollWidth<=e.clientWidth+1')
        page.screenshot(path=artifacts/f'merch-soon-{w}.jpg')
    page.click('#merch [data-route=home]');page.wait_for_selector('#cover')
    assert not page.evaluate("[...document.images].filter(i=>i.getAttribute('src')&&i.complete&&!i.naturalWidth).map(i=>i.src)")
    assert not page.evaluate('window.violations'),page.evaluate('window.violations')
    assert not errors,errors
    print('Layout, poster, profile, stage, gallery, comments, coming soon, CSP, opt-in OK')
    browser.close()