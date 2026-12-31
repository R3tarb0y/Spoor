import tempfile, unittest, time
from server.app import create_app
from server.club_core import members, subscriptions, engine, now, outbox
from server.signal import tick
from sqlalchemy import select


class TestSignal(unittest.TestCase):
    def test_delivery(self):
        with tempfile.TemporaryDirectory() as tmp:
            received = []
            origin = "http://localhost"
            app = create_app(
                dict(
                    SITE_ORIGIN=origin,
                    SECRET_KEY="A" * 40,
                    CLUB_TESTING="1",
                    MAIL_FROM="from@example.org",
                ),
                tmp,
                received.append,
            )
            app.config["STAFF"] = {"staff": {"role": "owner"}}
            client = app.test_client()

            def post(path, **data):
                return client.post(
                    "/api/control/" + path, json=data, headers={"Origin": origin}
                )

            with app.app_context(), engine().begin() as c:
                for n in range(4):
                    c.execute(
                        members.insert().values(
                            email=f"m{n}@example.org",
                            name="Tes",
                            code=f"SPR-{n}",
                            city="Bekasi" if n != 1 else "Bogor",
                            subscribed=n != 2,
                            verified_at=now(),
                            consent_at=now(),
                        )
                    )
                    c.execute(
                        subscriptions.insert().values(member_id=n + 1, topic="live")
                    )
            self.assertEqual(post("posts").status_code, 403)
            with client.session_transaction() as s:
                s.update(staff_login="staff", staff_until=int(time.time()) + 600)
            self.assertEqual(
                post(
                    "posts",
                    kind="gig",
                    title="Gig",
                    body="Bekasi",
                    url="javascript:alert(1)",
                ).status_code,
                400,
            )
            self.assertEqual(
                post("posts", kind="news", title="Kabar", body="SPOOR").status_code, 201
            )
            self.assertEqual(client.get("/api/feed").json["posts"][0]["title"], "Kabar")
            payload = dict(title="Gig kota", body="Live", topic="live", city="Bekasi")
            self.assertEqual(post("preview", **payload).json["count"], 2)
            cid = post("campaigns", **payload).json["id"]
            with app.app_context():
                tick()
                with engine().begin() as c:
                    self.assertEqual(len(c.execute(select(outbox)).all()), 2)
                    c.execute(
                        members.update()
                        .where(members.c.id == 4)
                        .values(subscribed=False)
                    )
                tick()
                tick()
                self.assertEqual(len(received), 1)
                self.assertEqual(str(received[0]["To"]), "m0@example.org")
                self.assertIn("Berhenti", received[0].get_content())
