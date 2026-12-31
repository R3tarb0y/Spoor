"""Same-origin booking service. No client-selected destination or HTML email."""

import os
import re
import smtplib
import sqlite3
import ssl
import time
from datetime import date
from email.message import EmailMessage
from pathlib import Path

from flask import Flask, request, send_from_directory, abort

FIELDS = {
    "name": 100,
    "email": 254,
    "kind": 50,
    "location": 160,
    "date": 10,
    "note": 1500,
    "website": 0,
}
TYPES = {"Live Gig / Panggung", "Kolaborasi Konten", "Liputan / Interview"}
ADDRESS = re.compile(
    r"[a-zA-Z0-9_+%-]+(?:\.[a-zA-Z0-9_+%-]+)*@(?:[a-zA-Z0-9-]+\.)+[A-Za-z]{2,63}"
)


def validate(body):
    if not isinstance(body, dict) or body.keys() != FIELDS.keys():
        raise ValueError
    for key, limit in FIELDS.items():
        value = body[key]
        if not isinstance(value, str) or len(value) > limit or "\0" in value:
            raise ValueError
        if key != "note" and ("\n" in value or "\r" in value):
            raise ValueError
        value.encode("utf-8")
        body[key] = value.strip()
    if not body["name"] or not body["location"] or body["kind"] not in TYPES:
        raise ValueError
    if not ADDRESS.fullmatch(body["email"]):
        raise ValueError
    if body["date"] and date.fromisoformat(body["date"]).isoformat() != body["date"]:
        raise ValueError
    return body


def allowed(db, ip):
    now = int(time.time())
    conn = sqlite3.connect(db, timeout=2)
    try:
        with conn:
            conn.execute("CREATE TABLE IF NOT EXISTS hits (ip TEXT, ts INTEGER)")
            conn.execute("DELETE FROM hits WHERE ts <= ?", (now - 600,))
            total, personal = conn.execute(
                "SELECT count(*),sum(ip=?) FROM hits", (ip,)
            ).fetchone()
            if total >= 40 or (personal or 0) >= 3:
                return False
            conn.execute("INSERT INTO hits VALUES (?,?)", (ip, now))
            return True
    finally:
        conn.close()


def deliver(cfg, message):
    with smtplib.SMTP_SSL(
        cfg["SMTP_HOST"], 465, timeout=8, context=ssl.create_default_context()
    ) as smtp:
        smtp.login(cfg["SMTP_USER"], cfg["SMTP_PASSWORD"])
        smtp.send_message(message)


def create_app(env=None, directory=None, transport=None, dist=None):
    env = os.environ if env is None else env
    app = Flask(__name__, static_folder=None)
    if env.get("TRUST_ONE_PROXY") == "1":
        from werkzeug.middleware.proxy_fix import ProxyFix

        app.wsgi_app = ProxyFix(app.wsgi_app, x_for=1, x_proto=0, x_host=0)
    cfg = app.config
    cfg["MAX_CONTENT_LENGTH"] = 16384
    for key in (
        "SITE_ORIGIN",
        "MAIL_FROM",
        "BOOKING_TO",
        "SMTP_HOST",
        "SMTP_USER",
        "SMTP_PASSWORD",
    ):
        cfg[key] = env.get(key, "")
    state = Path(directory or env.get("BOOKING_STATE") or app.instance_path)

    root = Path(dist or Path(app.root_path).parent / "web/dist")

    from .club_core import init_db, limit, bookings, engine
    from . import membership, staff, community, signal
    from datetime import timedelta

    cfg.update(
        SECRET_KEY=env.get("SECRET_KEY", ""),
        STAFF=staff.parse_staff(env.get("STAFF_JSON", "{}")),
        SESSION_COOKIE_HTTPONLY=True,
        SESSION_COOKIE_SAMESITE="Lax",
        SESSION_COOKIE_SECURE=cfg["SITE_ORIGIN"].startswith("https://"),
        PERMANENT_SESSION_LIFETIME=timedelta(days=7),
        SESSION_COOKIE_NAME="spoor_club",
        TESTING=env.get("CLUB_TESTING") == "1",
        TEST_INBOX=env.get("SPOOR_LOCAL_INBOX", ""),
        TEST_RECIPIENT=env.get("TEST_RECIPIENT", ""),
        FOUNDING_MAX_ID=int(env.get("FOUNDING_MAX_ID") or 0),
        MAX_CONTENT_LENGTH=32768,
    )
    app.extensions["club_transport"] = transport
    for module in (membership, staff, community, signal):
        app.register_blueprint(module.bp)
    url = env.get("DATABASE_URL")
    if not url and (cfg["TESTING"] or directory is not None):
        state.mkdir(exist_ok=True, parents=True, mode=0o700)
        url = "sqlite:///" + str(state / "club.sqlite3")
    if url and len(cfg["SECRET_KEY"]) >= 32 and cfg["SITE_ORIGIN"]:
        from urllib.parse import urlsplit

        origin = urlsplit(cfg["SITE_ORIGIN"])
        local = origin.hostname in ("localhost", "127.0.0.1", "::1")
        if not local and (
            origin.scheme != "https" or cfg["TEST_INBOX"] or cfg["TESTING"]
        ):
            raise ValueError("Use HTTPS and disable test inbox outside localhost")
        if not cfg["TESTING"] and not url.startswith("postgresql+psycopg://"):
            raise ValueError("Use PostgreSQL for the club")
        init_db(app, url)

    @app.before_request
    def club_guard():
        if not request.path.startswith("/api/") or request.path == "/api/booking":
            return
        if "club_db" not in app.extensions:
            return {"error": "unconfigured"}, 503
        if request.method == "POST":
            if request.endpoint != "signal.one_click":
                if request.headers.get("Origin") != cfg["SITE_ORIGIN"]:
                    return {"error": "origin"}, 403
                if not request.is_json:
                    return {"error": "json"}, 415
                try:
                    body = request.get_json(silent=True)
                except RecursionError:
                    return {"error": "invalid"}, 400
                if not isinstance(body, dict):
                    return {"error": "invalid"}, 400
            sensitive = any(
                x in request.path
                for x in ("login", "join", "signup", "register", "resend", "magic")
            )
            if not limit(
                "access" if sensitive else "post", 10 if sensitive else 90, 600
            ):
                return {"error": "rate"}, 429, {"Retry-After": "600"}

    @app.get("/club")
    @app.get("/control")
    @app.get("/privacy")
    @app.get("/")
    def home():
        return send_from_directory(root, "index.html")

    @app.get("/assets/<path:name>")
    def assets(name):
        base = root / "assets"
        if not (base / name).resolve().is_relative_to(base.resolve()):
            abort(404)
        return send_from_directory(base, name)

    @app.get("/healthz")
    def health():
        return {"ok": True}

    @app.after_request
    def headers(response):
        response.headers["Content-Security-Policy"] = (
            "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; media-src 'self' blob:; connect-src 'self'; frame-src https://open.spotify.com; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'"
        )
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["Referrer-Policy"] = "no-referrer"
        response.headers["X-Frame-Options"] = "DENY"
        if request.path.startswith("/api/"):
            response.headers["Cache-Control"] = "no-store"
        return response

    @app.post("/api/booking")
    def booking():
        if not (
            cfg["SITE_ORIGIN"]
            and ADDRESS.fullmatch(cfg["MAIL_FROM"])
            and ADDRESS.fullmatch(cfg["BOOKING_TO"])
            and (
                transport
                or all(cfg[k] for k in ("SMTP_HOST", "SMTP_USER", "SMTP_PASSWORD"))
            )
        ):
            return {"error": "unconfigured"}, 503
        if request.headers.get("Origin") != cfg["SITE_ORIGIN"]:
            return {"error": "origin"}, 403
        try:
            data = validate(request.get_json(silent=True))
        except (ValueError, RecursionError):
            return {"error": "invalid"}, 400
        try:
            state.mkdir(parents=True, exist_ok=True, mode=0o700)
            if not allowed(state / "limits.sqlite3", request.remote_addr):
                return {"error": "rate"}, 429, {"Retry-After": "600"}
            msg = EmailMessage()
            msg["From"], msg["To"] = cfg["MAIL_FROM"], cfg["BOOKING_TO"]
            msg["Reply-To"] = data["email"]
            msg["Subject"] = "Booking SPOOR: " + data["kind"]
            msg.set_content(
                "\n".join(
                    [
                        f"Nama: {data['name']}",
                        f"Kontak: {data['email']}",
                        f"Kebutuhan: {data['kind']}",
                        f"Tanggal: {data['date'] or 'Fleksibel'}",
                        f"Lokasi: {data['location']}",
                        "",
                        data["note"],
                    ]
                )
            )
            if transport is None:
                deliver(cfg, msg)
            else:
                transport(msg)
        except (sqlite3.Error, OSError, smtplib.SMTPException):
            app.logger.error("Booking delivery not confirmed")
            return {"error": "delivery"}, 502
        if "club_db" in app.extensions:
            try:
                with engine().begin() as conn:
                    conn.execute(
                        bookings.insert().values(
                            **{k: v for k, v in data.items() if k != "website"}
                        )
                    )
            except Exception:
                app.logger.error("SMTP accepted booking but inbox storage failed")
        return {"accepted": True}, 202

    return app


if __name__ == "__main__":
    create_app().run(host="127.0.0.1", port=8000)
