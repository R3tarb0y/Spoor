from playwright.sync_api import sync_playwright
import sys
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome');p=b.new_page();p.set_default_timeout(4000);errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)));p.route('https://**/*',lambda r:r.abort())
 p.goto(Path(sys.argv[1]).resolve().as_uri() if len(sys.argv)>1 else 'http://127.0.0.1:8793/encore.html')
 assert p.locator('[data-gallery-idx]').count()==18,'missing photos'
 for w in [390,1366]:
  p.set_viewport_size({'width':w,'height':850});p.eval_on_selector('#ribbon',"e=>e.scrollIntoView({block:'center',behavior:'instant'})");p.wait_for_timeout(250)
  assert p.eval_on_selector('.ticker-track',"e=>getComputedStyle(e).animationPlayState")=="running"
  p.click('#pauseRibbon');assert p.eval_on_selector('.ticker-track',"e=>getComputedStyle(e).animationPlayState")=="paused";p.click('#pauseRibbon')
  p.screenshot(path=f'dogfood-output/screenshots/ribbon{w}.jpg')
 p.click('#ribbon a');p.wait_for_selector('#galleryGrid');p.wait_for_timeout(600)
 for w in [1366,390,320]:
  p.set_viewport_size({'width':w,'height':850});p.wait_for_timeout(350);p.screenshot(path=f'dogfood-output/screenshots/live{w}.jpg')
  assert p.eval_on_selector('#galeri','e=>e.scrollWidth<=e.clientWidth+1')
 for key,n in [('live',12),('crowd',4),('archive',6),('all',18)]:
  p.click('[data-gallery-filter='+key+']');assert p.locator('[data-gallery-idx]').count()==n
  p.locator('[data-gallery-idx]').first.click();p.click('#prevLightboxBtn');assert p.inner_text('#lightboxMeta').startswith(str(n).zfill(2));p.keyboard.press('Escape')
 p.click('[data-gallery-filter=live]');p.locator('[data-gallery-idx]').first.click()
 for i in range(12):
  p.eval_on_selector('#lightboxImg','async e=>{await e.decode();if(Math.max(e.naturalWidth,e.naturalHeight)<1500)throw Error("resolution")}');p.click('#nextLightboxBtn')
 assert not errors,errors;print('18 gallery entries, 12 live originals optimized, filters, wraparound, ticker OK')
