"""Exercise the built React page and API with an isolated loopback SMTP inbox."""
import smtplib
from email import message_from_bytes, policy
from tempfile import TemporaryDirectory
from threading import Thread
from aiosmtpd.controller import Controller
from playwright.sync_api import sync_playwright
from werkzeug.serving import make_server
from server.app import create_app


class Capture:
    async def handle_DATA(self, server, session, envelope):
        messages.append(message_from_bytes(envelope.content, policy=policy.default))
        return '250 OK'


def deliver(message):
    with smtplib.SMTP('127.0.0.1', 18726, timeout=3) as smtp:
        smtp.send_message(message)


messages = []
with TemporaryDirectory() as state, sync_playwright() as pw:
    app = create_app({}, state, deliver)
    http = make_server('127.0.0.1', 0, app)
    url = f'http://127.0.0.1:{http.server_port}'
    app.config.update(SITE_ORIGIN=url, MAIL_FROM='site@example.org')
    inbox = Controller(Capture(), hostname='127.0.0.1', port=18726)
    inbox.start()
    Thread(target=http.serve_forever, daemon=True).start()
    try:
        browser = pw.chromium.launch(channel='chrome')
        page = browser.new_page(viewport={'width': 390, 'height': 850})
        page.set_default_timeout(4500)
        page.goto(url+'/#booking')
        for field,value in [('email','team@example.org'),('name','Panitia'),('location','Jakarta'),('note','Uji lokal')]:
            page.fill(f'#booking [name={field}]',value)
        send = page.locator('#booking [type=submit]')
        send.click()
        page.wait_for_selector('#booking textarea[readonly]')
        assert not messages
        app.config['BOOKING_TO']='band@example.org'
        send.click()
        page.get_by_text('Server email menerima',exact=False).wait_for()
        assert len(messages)==1 and send.is_disabled()
        mail=messages[0]
        assert mail['To']=='band@example.org' and mail['Reply-To']=='team@example.org'
        assert 'Uji lokal' in mail.get_content()
        print('PASS: unconfigured fallback + React → Flask → loopback SMTP + Reply-To')
        browser.close()
    finally:
        http.shutdown()
        inbox.stop()
