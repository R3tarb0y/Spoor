from playwright.sync_api import sync_playwright
import sys
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':390,'height':850});p.set_default_timeout(7500)
 p.on('pageerror',lambda e:print('error',str(e)[:130]))
 p.on('requestfailed',lambda r:print(r.url.split('?')[0][:70],r.failure) if r.resource_type in ('script','document') else None)
 p.goto('http://127.0.0.1:8793/'+sys.argv[1],wait_until='domcontentloaded');assert not p.locator('#audioDock').count(),'floating player'
 p.click('#heroListenBtn');p.wait_for_timeout(1000)
 def state():print(p.inner_text('#recordStatus'),p.get_attribute('#vinylStage','class'),p.inner_text('#toggleVinylBtn'))
 p.wait_for_selector('#tab-player iframe',timeout=15000);p.wait_for_timeout(2400);state();p.screenshot(path='dogfood-output/screenshots/record-mobile.jpg')
 p.eval_on_selector('#vinylStage',"s=>window.scrollTo({top:s.getBoundingClientRect().top+scrollY-78,behavior:'instant'})");p.click('#toggleVinylBtn');p.wait_for_timeout(4200);state();print(p.frames[-1].locator('body').inner_text(timeout=2500)[:155]);p.screenshot(path='dogfood-output/screenshots/playing-mobile.jpg')
 assert p.locator('.vinyl-spinning').count()==1
 p.click('#toggleVinylBtn');p.wait_for_timeout(1100);state();assert not p.locator('.vinyl-spinning').count()
