from pathlib import Path
from playwright.sync_api import sync_playwright

out = Path('dogfood-output/v2')
out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome', args=['--enable-unsafe-swiftshader'])
    p = browser.new_page()
    p.set_default_timeout(6000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto('http://127.0.0.1:8794/')
    btn=p.locator('#chaosModeBtn')
    def on():return btn.get_attribute('aria-pressed')=='true'
    for width in (1366,1024,768,390,320):
        p.set_viewport_size({'width':width,'height':850})
        assert btn.is_visible() and not on()
        p.evaluate('document.fonts.ready');p.wait_for_timeout(300)
        initial=p.locator('#ribbon').bounding_box()['y']
        print(width,initial)
        if width==1366:
            p.keyboard.press('Control+c');assert not on(),'Ctrl+C activated Chaos'
        btn.click();p.wait_for_timeout(500)
        assert on() and p.locator('#chaosLabel').inner_text().lower()=='chaos: on'
        assert abs(initial-p.locator('#ribbon').bounding_box()['y'])<2,'layout shift'
        assert p.eval_on_selector('header>div','e=>e.scrollWidth<=e.clientWidth+1')
        assert p.eval_on_selector('#heroMainLogo','e=>e.complete && !!e.naturalWidth')
        assert p.eval_on_selector('#spoor3dLayer',"e=>getComputedStyle(e).pointerEvents==='none'")
        if width in (1366,390):p.screenshot(path=out/f'chaos-{width}.jpg')
        btn.click();assert not on()
    p.keyboard.down('c');p.keyboard.down('c');p.keyboard.up('c');assert on()
    p.reload();assert on(),'preference lost'
    for width in (390,1280):
        p.set_viewport_size({'width':width,'height':844})
        p.click('.stageLink')
        assert p.is_visible('#studio') and p.evaluate('document.activeElement.id')=='rgPlayBtn'
        p.wait_for_timeout(1100)
        assert p.eval_on_selector('#studio', 'e=>e.scrollWidth<=e.clientWidth+2')
        p.screenshot(path=out/f'stage-{width}.jpg')
        p.click('#stageToggle')
    p.emulate_media(reduced_motion='reduce');assert not p.is_visible('#spoor3dLayer')
    p.keyboard.press('c');assert not on()
    p.focus('#bookName');p.keyboard.press('c');assert not on()
    assert not errors,errors
    print('PASS: responsive toggle, no layout shift, keyboard, preference, reduced motion')
