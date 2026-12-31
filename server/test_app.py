import unittest
from tempfile import TemporaryDirectory
from pathlib import Path
from server.app import create_app


class Local(unittest.TestCase):
    def test_service(self):
        with TemporaryDirectory() as d:
            root = Path(d)
            (root / "assets").mkdir()
            (root / "index.html").write_text("home")
            (root / "assets/a.css").write_text("body{}")
            c = create_app({}, dist=root).test_client()
            for path, code in [
                ("/", 200),
                ("/assets/a.css", 200),
                ("/healthz", 200),
                ("/booking.py", 404),
                ("/assets/../index.html", 404),
            ]:
                with c.get(path) as res:
                    self.assertEqual(res.status_code, code)
                    self.assertIn("Content-Security-Policy", res.headers)
                    self.assertNotIn("Strict-Transport-Security", res.headers)
            self.assertEqual(c.post("/api/booking").status_code, 503)
            sent = []
            env = dict(
                SITE_ORIGIN="https://example.org",
                MAIL_FROM="a@example.org",
                BOOKING_TO="b@example.org",
                BOOKING_STATE=d,
            )
            c = create_app(env, transport=sent.append).test_client()
            body = dict(
                name="A",
                email="c@example.org",
                kind="Live Gig / Panggung",
                location="B",
                date="",
                note="",
                website="",
            )

            def post(**changes):
                return c.post(
                    "/api/booking",
                    json=body | changes,
                    headers={"Origin": env["SITE_ORIGIN"]},
                )

            self.assertEqual(c.post("/api/booking", json=body).status_code, 403)
            self.assertEqual(post(email="x\n").status_code, 400)
            for _ in range(3):
                res = post()
                self.assertEqual(res.status_code, 202)
                self.assertTrue(res.json["accepted"])
            self.assertEqual(post().status_code, 429)
            self.assertEqual(len(sent), 3)
            self.assertEqual(sent[0]["To"], env["BOOKING_TO"])
