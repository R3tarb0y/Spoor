import json
import unittest
import pyotp
from werkzeug.security import generate_password_hash
from sqlalchemy import select
from .staff import parse_staff
from .club_core import engine, members, bookings, now


class StaffTests(unittest.TestCase):
    def setUp(self):
        self.otp = pyotp.TOTP(pyotp.random_base32())
        self.record = dict(
            role="owner",
            password_hash=generate_password_hash("test password"),
            totp_secret=self.otp.secret,
        )
        from flask import Flask
        from sqlalchemy import create_engine
        from .staff import bp, metadata

        self.app = Flask(__name__)
        self.app.config.update(
            TESTING=True,
            SECRET_KEY="x" * 40,
            STAFF=parse_staff(json.dumps({"ops": self.record})),
        )
        self.app.register_blueprint(bp)
        db = create_engine("sqlite://")
        self.app.extensions["club_db"] = db
        metadata.create_all(db)
        self.addCleanup(db.dispose)
        self.client = self.app.test_client()

    def post(self, path, **data):
        return self.client.post(
            "/api/staff/" + path, json=data, headers={"Origin": "http://localhost"}
        )

    def login(self):
        return self.post(
            "login",
            login="ops",
            password="test password",
            code=self.otp.now(),
            role="editor",
        )

    def test_auth(self):
        self.assertFalse(parse_staff(None))
        for key in self.record:
            with self.assertRaises(ValueError):
                parse_staff(json.dumps({"ops": {**self.record, key: "bad"}}))
        self.assertEqual(
            self.post(
                "login", login="ops", password="wrong", code=self.otp.now()
            ).status_code,
            401,
        )
        with self.client.session_transaction() as s:
            s["member_id"] = 17
        self.assertEqual(self.login().json, {"role": "owner"})
        self.post("logout")
        with self.client.session_transaction() as s:
            self.assertEqual(s["member_id"], 17)
        self.assertIsNone(self.client.get("/api/staff/me").json["role"])
        self.assertEqual(self.login().status_code, 401)

    def test_overview(self):
        with self.app.app_context(), engine().begin() as c:
            for i in range(21):
                c.execute(
                    members.insert().values(
                        name="Fan",
                        email=f"{i}@example.org",
                        code=f"C{i}",
                        created_at=now(),
                    )
                )
            c.execute(
                bookings.insert().values(
                    id=1,
                    name="Band",
                    email="private@example.org",
                    kind="gig",
                    date="2027-01-01",
                    location="City",
                    note="",
                    status="new",
                    created_at=now(),
                )
            )
        url = "/api/staff/overview"
        self.assertEqual(self.client.get(url).status_code, 401)
        self.login()
        result = self.post("overview?page=2", q="Fan").json
        self.assertEqual(len(result["members"]), 1)
        self.assertEqual(result["total"], 21)
        self.assertEqual(self.post("overview", q="%").json["total"], 0)
        self.assertEqual(self.post("bookings/1", status="bad").status_code, 400)
        self.assertEqual(self.post("bookings/1", status="closed").status_code, 200)
        result = self.client.get(url).json
        self.assertEqual(result["bookings"][0]["status"], "closed")
        self.assertTrue(result["audit"])
        for role in ("editor", "moderator"):
            self.app.config["STAFF"]["ops"]["role"] = role
            self.assertEqual(set(self.client.get(url).json), {"stats"})
            self.assertEqual(self.post("bookings/1", status="new").status_code, 403)
        with self.client.session_transaction() as s:
            s["staff_until"] = 1
        self.assertEqual(self.client.get(url).status_code, 401)
