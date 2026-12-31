import unittest
from unittest.mock import patch
from flask import Flask, session
import sqlalchemy as sa
from . import community as h


class Community(unittest.TestCase):
    def setUp(self):
        db = sa.create_engine("sqlite://")
        h.metadata.create_all(db)
        app = Flask(__name__)
        app.secret_key = "fixture"
        app.register_blueprint(h.bp)
        self.client = app.test_client()
        for key, value in dict(
            engine=lambda: db,
            admin=lambda: session.get("role"),
            viewer=lambda c: {"id": session["uid"]} if session.get("uid") else None,
            audit=lambda *args: None,
        ).items():
            fixture = patch.object(h, key, value)
            fixture.start()
            self.addCleanup(fixture.stop)
        with db.begin() as c:
            for i in range(1, 4):
                c.execute(
                    h.members.insert().values(
                        id=i,
                        name="M",
                        email=f"{i}@example.org",
                        code=str(i),
                        created_at=h.now(),
                        verified_at=h.now(),
                    )
                )
            for i, kind in enumerate(["gig", "poll"], 1):
                c.execute(
                    h.posts.insert().values(
                        id=i,
                        kind=kind,
                        title="T",
                        body="A\nB",
                        url="",
                        city="",
                        created_at=h.now(),
                        publish_at=h.now(),
                    )
                )

    def post(self, path, status=200, **data):
        r = self.client.post("/api/community/" + path, json=data)
        self.assertEqual(r.status_code, status, r.data)
        return r.json

    def login(self, uid=1, role=None):
        with self.client.session_transaction() as s:
            s.update(uid=uid, role=role)

    def state(self):
        return self.client.get("/api/community").json

    def test_wall(self):
        self.post("wall", 401, text="a", role="owner")
        self.login(role="editor")
        self.post("wall", 400, text="a", url="http://example.org")
        self.post("wall", text="a", url="https://example.org")
        self.assertEqual(self.state()["wall"], [])
        self.post("moderate", 403, id=1, decision="approved", role="owner")
        self.login(role="moderator")
        self.assertEqual(
            self.client.get("/api/community/stats").json["pending"][0]["text"], "a"
        )
        self.post("moderate", id=1, decision="approved")
        self.assertEqual(self.state()["wall"][0]["text"], "a")

    def test_city_score(self):
        for i in range(1, 4):
            self.login(i)
            self.assertFalse(self.state()["cities"])
            self.post("city", city="Malang")
        self.assertEqual(self.state()["cities"], {"Malang": 3})
        self.post("score", 400, score=1000001)
        self.post("score", score=22)
        self.assertEqual(self.state()["leaders"][0]["score"], 22)
        self.post("score", score=None)
        self.assertFalse(self.state()["leaders"])

    def test_events(self):
        self.login()
        self.post("vote", 400, post=2, choice=2)
        self.post("vote", post=2, choice=1)
        self.post("vote", 409, post=2, choice=0)
        self.post("code", 403, post=1)
        self.login(role="owner")
        code = self.post("code", post=1)["code"]
        self.login()
        self.post("stamp", 400, post=1, code="wrong")
        self.post("stamp", post=1, code=code)
        self.assertEqual(self.state()["stamps"], [1])
