"""Read-only responsive checks for the local club + published site."""
from pathlib import Path
from playwright.sync_api import sync_playwright

out = Path('dogfood-output/club')
out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome')
    p = b.new_page()
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.set_default_timeout(6000)
    for route,selector in [('club','.membership form'),('control','.staff-login'),('privacy','h2'),('','#spoorter a')]:
        p.goto('http://127.0.0.1:8795/'+route)
        p.wait_for_selector(selector)
        for w in (320,390,768,1366):
            p.set_viewport_size({'width':w,'height':850})
            p.wait_for_timeout(180)
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), (w,route)
            if w in (390,1366):p.screenshot(path=out/f'{route}{w}.jpg')
    p.click('#spoorter a');p.wait_for_selector('.membership form')
    assert p.eval_on_selector('.membership [aria-pressed=true]', 'e=>getComputedStyle(e).color!==getComputedStyle(e).backgroundColor')
    assert not errors,errors
    print('PASS: home → club, staff login page, privacy, 4 screen widths')
    b.close()
