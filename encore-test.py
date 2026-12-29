from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 p=b.new_page();p.set_default_timeout(3500);errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://**/*',lambda r:r.abort())
 p.goto(Path(sys.argv[1]).resolve().as_uri() if len(sys.argv)>1 else 'http://127.0.0.1:8793/encore.html')
 print(errors);assert p.evaluate("getComputedStyle(document.querySelector('header')).position==='sticky'"),'offline styles'
 for w in [1366,1024,768,320,390]:
  p.set_viewport_size({'width':w,'height':850});p.wait_for_timeout(300)
  overflow=p.evaluate("[...document.querySelectorAll('header, header>div,main section,form')].filter(e=>e.scrollWidth>e.clientWidth+4).map(e=>[e.id||e.tagName,e.scrollWidth])");print(w,overflow);assert not overflow
  if w in [1366,390]:p.screenshot(path=f'dogfood-output/screenshots/encore{w}.jpg')
 assert not p.is_visible('#rgPlayBtn'),'stage crowded'
 assert p.locator('#personel').bounding_box()['height']<1300
 assert not p.locator('iframe[title*=Spotify][src]').count()
 p.click('#stageToggle');p.wait_for_selector('#rgPlayBtn');p.click('#stageToggle');assert not p.is_visible('#rgPlayBtn')
 p.locator('[data-member-id]').first.click();p.wait_for_selector('#memberDrawerOverlay');p.keyboard.press('Escape');p.wait_for_selector('#memberDrawerOverlay',state='hidden')
 p.click('#heroListenBtn');p.wait_for_timeout(950);assert abs(p.locator('#rilisan').bounding_box()['y'])<150
 assert p.locator('#audioDock').count()==0 and p.is_visible('#spotifySlot')
 p.click('#mobileMenuToggle');assert p.get_attribute('#mobileMenuToggle','aria-label')=='Tutup menu navigasi';p.click('#mobileMenu [data-route=merch]');p.wait_for_selector('#merch');assert p.get_attribute('#mobileMenuToggle','aria-label')=='Buka menu navigasi'
 p.click('header [data-route=home]');p.wait_for_selector('#cover')
 p.click('#addStickerBtn');assert p.locator('.zine-sticker').count()==3
 assert p.locator('#poster').count(),'poster missing'
 with p.expect_download() as dl:p.click('#poster')
 dl.value.save_as('dogfood-output/screenshots/poster.png');p.click('#clearStickersBtn');assert p.locator('.zine-sticker').count()==2
 p.click('#mobileMenuToggle');p.click('#mobileMenu [data-route=merch]');p.locator('[data-add-merch]').first.click();p.reload();assert p.inner_text('#bagCountBadge')=='1','bag restore'
 p.click('#openBagBtn');p.click('[data-bag-inc]');assert p.inner_text('#bagCountBadge')=='2';p.click('#closeBagBtn');p.click('#mobileMenuToggle');p.click('#mobileMenu [data-route=galeri]');p.wait_for_selector('#galeri');print('ok',errors);assert not errors
