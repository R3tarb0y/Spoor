"""End-to-end on a fresh private PostgreSQL schema and local mail capture. No external sends."""

import os, json, secrets, threading, time, re
from pathlib import Path
import pyotp
from sqlalchemy import create_engine, text
from sqlalchemy.engine import URL
from werkzeug.serving import make_server, WSGIRequestHandler
from werkzeug.security import generate_password_hash
from playwright.sync_api import sync_playwright
from server.app import create_app
from server.signal import tick
from server.club_core import engine


class Quiet(WSGIRequestHandler):
    def log(self, *args, **kw):
        pass


path = Path(os.environ["SPOOR_PREVIEW_DIR"]).resolve(strict=True)
assert path.stat().st_uid == os.getuid() and not path.stat().st_mode & 0o077
schema = "qa_" + secrets.token_hex(7)
url = URL.create(
    "postgresql+psycopg",
    database="spoor_test",
    query={"host": str(path), "port": "55496"},
)
base = create_engine(url)
with base.begin() as conn:
    conn.execute(text("CREATE SCHEMA " + schema))
mail = []
password = secrets.token_urlsafe(24)
totp = pyotp.TOTP(pyotp.random_base32())
app = create_app(
    {
        "DATABASE_URL": str(
            url.update_query_dict({"options": "-csearch_path=" + schema})
        ),
        "SITE_ORIGIN": "http://localhost",
        "SECRET_KEY": secrets.token_hex(32),
        "STAFF_JSON": json.dumps(
            {
                "tester": dict(
                    role="owner",
                    password_hash=generate_password_hash(
                        password, method="scrypt:32768:8:1"
                    ),
                    totp_secret=totp.secret,
                )
            }
        ),
        "MAIL_FROM": "spoor@example.org",
        "TEST_RECIPIENT": "internal@example.org",
    },
    transport=mail.append,
)
server = make_server("127.0.0.1", 0, app, request_handler=Quiet)
origin = "http://127.0.0.1:" + str(server.server_port)
app.config["SITE_ORIGIN"] = origin
threading.Thread(target=server.serve_forever, daemon=True).start()


def deliver():
    with app.app_context():
        for _ in range(10):
            if not tick():
                break


def post(page, route, data, expected=200):
    response = page.request.post(
        origin + "/api/" + route, data=data, headers={"Origin": origin}
    )
    assert response.status == expected, (route, response.status)
    return response.json()


def click(page, label):
    page.get_by_role("button", name=label, exact=True).first.click()


def page(b, w):
    p = b.new_page(viewport={"width": w, "height": 850})
    p.set_default_timeout(5200)
    p.route("https://**/*", lambda route: route.abort())
    p.on("pageerror", lambda e: errors.append(str(e)[:80]))
    return p


out = Path("dogfood-output/club")
out.mkdir(parents=True, exist_ok=True)
errors = []
try:
    with sync_playwright() as pw:
        b = pw.chromium.launch(channel="chrome")
        p = page(b, 390)
        s = page(b, 1280)
        p.goto(origin + "/club")
        p.fill("[name=email]", "member@example.org")
        p.fill("[name=name]", "Anggota Uji")
        p.check("[name=consent]")
        with p.expect_response("**/api/club/signup") as signup:
            click(p, "Kirim tautan")
        assert signup.value.ok
        deliver()
        assert len(mail) == 1
        url = mail.pop().get_content().strip().splitlines()[-1]
        assert url.startswith(origin + "/club#verify=")
        p.goto(origin + "/")
        p.goto(url)
        click(p, "Konfirmasi pendaftaran")
        p.wait_for_selector("[name=subscribed]")
        post(p, "club/verify", {"token": url.split("=")[-1]}, 400)
        p.fill(".membership [name=city]", "Bekasi")
        p.check("[name=subscribed]")
        p.check("[value=live]")
        with p.expect_response("**/api/club/preferences") as save:
            click(p, "Simpan preferensi")
        assert save.value.ok
        assert p.request.get(origin + "/api/club/me").json()["member"]["subscribed"]
        assert p.eval_on_selector(
            ".membership img",
            "async img=>{await img.decode();return !!img.naturalWidth}",
        )
        with p.expect_download() as download:
            click(p, "Unduh kartu PNG")
        assert download.value.path().read_bytes().startswith(b"\x89PNG")
        download.value.save_as(out / "example.png")
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        print("PASS signup, single-use verification, QR, PNG card, preferences")
        s.goto(origin + "/control")
        s.fill("[name=login]", "tester")
        s.fill("[name=password]", password)
        s.fill("[name=code]", totp.now())
        click(s, "Masuk")
        s.wait_for_selector("text=Ringkasan")
        click(s, "Publikasi")
        s.fill("input[name=title]", "Uji jadwal")
        s.fill("textarea[name=body]", "Uji panggung")
        s.select_option("[name=kind]", "gig")
        with s.expect_response("**/api/control/posts") as published:
            click(s, "Terbitkan / jadwalkan")
        gig = published.value.json()["id"]
        poll = post(
            s,
            "control/posts",
            dict(
                title="Uji voting",
                body="Smoking Kills\nCrawling Back Home",
                kind="poll",
            ),
            201,
        )["id"]
        post(
            s,
            "control/posts",
            dict(title="Privat", body="Anggota", kind="exclusive"),
            201,
        )
        post(p, "community/wall", {"text": "Uji lokal"})
        entry = s.request.get(origin + "/api/community/stats").json()["pending"][0]
        assert not p.request.get(origin + "/api/community").json()["wall"]
        post(s, "community/moderate", dict(id=entry["id"], decision="approved"))
        post(p, "community/vote", dict(post=poll, choice=0))
        post(p, "community/vote", dict(post=poll, choice=1), 409)
        code = post(s, "community/code", dict(post=gig))["code"]
        post(p, "community/stamp", dict(post=gig, code=code))
        post(p, "community/city", dict(city="Bekasi"))
        post(p, "community/score", dict(score=500))
        stats = p.request.get(origin + "/api/community").json()
        assert (
            stats["wall"]
            and stats["stamps"] == [gig]
            and not stats["cities"]
            and stats["leaders"]
        )
        assert len(p.request.get(origin + "/api/feed").json()["posts"]) == 3
        print(
            "PASS admin MFA, publication, moderation, gig check-in, vote, leaderboard, city threshold"
        )
        click(s, "Signal")
        s.fill("[name=title]", "Berita konser")
        s.fill("[name=body]", "Hanya uji")
        s.select_option("[name=topic]", "live")
        s.fill("[name=city]", "Bekasi")
        click(s, "Pratinjau & hitung penerima")
        s.wait_for_selector("text=1 penerima saat ini")
        s.on("dialog", lambda dialog: dialog.accept())
        with s.expect_response("**/api/control/campaigns") as queued:
            click(s, "Jadwalkan Signal")
        assert queued.value.ok
        deliver()
        assert len(mail) == 1
        link = re.search(r"http[^\s]+#unsubscribe=\S+", mail.pop().get_content())[0]
        p.goto(origin + "/")
        p.goto(link)
        click(p, "Berhenti berlangganan")
        p.wait_for_selector("text=Langganan dihentikan.")
        assert not p.request.get(origin + "/api/club/me").json()["member"]["subscribed"]
        post(p, "club/logout", {})
        assert len(p.request.get(origin + "/api/feed").json()["posts"]) == 2
        post(p, "club/login", dict(email="member@example.org"))
        deliver()
        assert len(mail) == 1
        post(
            p,
            "club/login/confirm",
            dict(token=mail.pop().get_content().strip().split("#login=")[-1]),
        )
        post(p, "club/delete", {"confirm": True})
        assert p.request.get(origin + "/api/club/me").json()["member"] is None
        assert not errors, errors
        print("PASS segmented Signal, opt-out, private feed, magic login, delete")
        b.close()
finally:
    server.shutdown()
    with app.app_context():
        engine().dispose()
    with base.begin() as conn:
        conn.execute(text("DROP SCHEMA " + schema + " CASCADE"))
