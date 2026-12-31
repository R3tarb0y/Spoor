import unittest
from unittest.mock import patch
from flask import Flask
import sqlalchemy as sa
from . import membership as mod


class MembershipTest(unittest.TestCase):
    def setUp(self):
        self.db = sa.create_engine("sqlite://")
        self.addCleanup(self.db.dispose)
        mod.metadata.create_all(self.db)
        self.mail = []
        for key, value in dict(
            engine=lambda: self.db,
            link=lambda p: "http://localhost" + p,
            queue_mail=lambda *args: self.mail.append(args[-1]),
        ).items():
            stub = patch.object(mod, key, value)
            stub.start()
            self.addCleanup(stub.stop)
        app = Flask(__name__)
        app.config.update(
            TESTING=True, SECRET_KEY="x" * 40, SITE_ORIGIN="http://localhost"
        )
        app.register_blueprint(mod.bp)
        self.client = app.test_client()
        self.email = "a@example.org"

    def post(self, route, **data):
        return self.client.post("/api/club/" + route, json=data)

    def me(self):
        return self.client.get("/api/club/me").json["member"]

    def test_signup(self):
        for consent in [False, 1, "yes"]:
            self.assertEqual(
                self.post(
                    "signup", email=self.email, name="Ana", consent=consent
                ).status_code,
                400,
            )
        self.assertFalse(self.mail)
        self.post("signup", email=self.email, name="Ana", consent=True)
        self.assertIsNone(self.me())
        key = self.mail[-1].split("#verify=")[1].split()[0]
        self.assertEqual(self.post("verify", token=key).status_code, 200)
        self.assertFalse(self.me()["subscribed"])
        self.assertEqual(self.post("verify", token=key).status_code, 400)

    def test_management(self):
        self.assertEqual(self.post("preferences").status_code, 401)
        self.test_signup()
        code = self.me()["code"]
        self.assertEqual(self.post("preferences", birthday="02-31").status_code, 400)
        self.post(
            "preferences",
            city="Solo",
            birthday="02-29",
            subscribed=True,
            topics=["music"],
        )
        self.assertEqual(self.me()["topics"], ["music"])
        with self.db.begin() as c:
            key = mod.unsubscribe_url(c, self.me()["id"]).split("=")[-1]
        self.post("logout")
        self.assertIsNone(self.me())
        self.post("unsubscribe", token=key)
        self.post("login", email=self.email)
        self.post("login/confirm", token=self.mail[-1].split("#login=")[1].strip())
        self.assertFalse(self.me()["subscribed"])
        self.assertIn(b"<svg", self.client.get("/api/club/card").data)
        url = "/api/club/check/" + code
        self.assertEqual(self.client.get(url).json, {"valid": True})
        self.post("delete", confirm=True)
        self.assertIsNone(self.me())
        self.assertFalse(self.client.get(url).json["valid"])
