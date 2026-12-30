import sys
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

url = sys.argv[1] if len(sys.argv) > 1 else (Path(__file__).resolve().parents[1] / 'encore.html').as_uri()
with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
    page = browser.new_page(service_workers='block')
    page.set_default_timeout(5000)
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('https://**/*', lambda route: route.abort())
    page.add_init_script("""window.voices=[];
    const OriginalAudio=window.Audio;
    window.Audio=function(...args){
        const sound=new OriginalAudio(...args);
        if(/09ae3596b9be00.mp3|^data:audio/.test(args[0])){
          sound.addEventListener('playing',()=>voices.push(sound.currentTime));
          window.voiceTrack=sound;
        }
        return sound;
    };""")
    page.goto(url)
    el = page.locator
    for state in ('ON', 'OFF'):
        el('#chaosModeBtn').click()
        expect(el('#chaosLabel')).to_have_text('Chaos: ' + state)
        if state=='ON':
            page.wait_for_selector('#spoor3dLayer[data-engine]' if url.startswith('http') else '#spoor3dLayer')
            page.wait_for_timeout(400)
    with page.expect_download() as event:
        el('#poster').click()
    download = event.value
    assert download.suggested_filename == 'SPOOR-poster.png'
    assert download.path().read_bytes().startswith(b'\x89PNG')
    el('#stageToggle').click()
    expect(el('#studio')).to_be_visible()
    for label in ('Stop Jam Loop', 'Mulai Jam Loop'):
        el('#jamToggleBtn').click()
        expect(el('#jamLabel')).to_have_text(label)
    el('#stageToggle').click()
    expect(el('#studio')).to_be_hidden()
    el('[data-member-id="vito"]').click()
    page.evaluate('''async () => {
      if(!voiceTrack.ended) await Promise.race([new Promise(resolve=>voiceTrack.addEventListener('ended',resolve,{once:true})),new Promise(resolve=>setTimeout(resolve,6000))]);
    }''')
    assert page.evaluate('voices.length > 0 && voiceTrack.ended')
    el('#drawerVoiceBtn').click()
    page.wait_for_timeout(900)
    assert page.evaluate('voices.length > 1')
    browser.close()
    assert not errors, errors
    print('PASS Chaos, poster PNG, stage, jam, Vito autoplay/replay; no page errors')
