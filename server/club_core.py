"""Shared transactional model for Club, Signal and Control Room."""

from datetime import datetime, timezone, timedelta
from hashlib import sha256
import secrets, time, hmac
from flask import current_app, session, has_request_context, request
from sqlalchemy import (
    MetaData,
    Table,
    Column as C,
    Integer as I,
    Text as T,
    Boolean as B,
    DateTime,
    ForeignKey,
    UniqueConstraint,
    select,
    create_engine,
    event,
    text,
)

TOPICS = ("music", "live", "merch", "backstage", "exclusive", "community")
metadata = MetaData()
D = DateTime(timezone=True)


def now():
    return datetime.now(timezone.utc)


def utc(dt):
    return (
        dt.replace(tzinfo=timezone.utc)
        if dt.tzinfo is None
        else dt.astimezone(timezone.utc)
    )


def token():
    return secrets.token_urlsafe(32)


def digest(value):
    return sha256(value.encode()).hexdigest()


def link(path):
    return current_app.config["SITE_ORIGIN"] + path


def engine():
    return current_app.extensions["club_db"]


def pk():
    return C("id", I, primary_key=True)


def field(key):
    return C(key, T, nullable=False, default="")


def stamp():
    return C("created_at", D, nullable=False, default=now)


def member_fk(**kwargs):
    return C("member_id", I, ForeignKey("members.id", ondelete="CASCADE"), **kwargs)


members = Table(
    "members",
    metadata,
    pk(),
    C("email", T, unique=True, nullable=False),
    field("name"),
    field("city"),
    field("birthday"),
    C("code", T, unique=True),
    stamp(),
    C("verified_at", D),
    C("consent_at", D),
    field("consent_version"),
    C("subscribed", B, default=False, nullable=False),
    C("founding", B, default=False, nullable=False),
    sqlite_autoincrement=True,
)
subscriptions = Table(
    "subscriptions",
    metadata,
    member_fk(primary_key=True),
    C("topic", T, primary_key=True),
)
posts = Table(
    "posts",
    metadata,
    pk(),
    field("kind"),
    field("title"),
    field("body"),
    field("url"),
    field("city"),
    C("publish_at", D, default=now),
    stamp(),
)
audit_log = Table(
    "audit_log",
    metadata,
    pk(),
    field("action"),
    field("target"),
    field("role"),
    stamp(),
)
bookings = Table(
    "bookings",
    metadata,
    pk(),
    *(field(k) for k in ["name", "email", "kind", "date", "location", "note"]),
    C("status", T, default="new"),
    stamp(),
)
campaigns = Table(
    "campaigns",
    metadata,
    pk(),
    field("title"),
    field("body"),
    field("topic"),
    field("city"),
    C("send_at", D, nullable=False),
    C("state", T, default="scheduled"),
    stamp(),
)
outbox = Table(
    "outbox",
    metadata,
    pk(),
    member_fk(),
    C("campaign_id", I, ForeignKey("campaigns.id")),
    field("recipient"),
    field("subject"),
    field("body"),
    C("state", T, default="pending"),
    C("attempts", I, default=0),
    C("due", D, default=now, index=True),
    stamp(),
    UniqueConstraint("member_id", "campaign_id"),
)
limits = Table(
    "club_limits",
    metadata,
    C("key", T, primary_key=True),
    C("hits", I),
    C("until", I, index=True),
)


def viewer(conn):
    if not has_request_context():
        return None
    mid = session.get("member_id")
    if not mid:
        return None
    row = (
        conn.execute(
            select(members).where(
                members.c.id == mid, members.c.verified_at.is_not(None)
            )
        )
        .mappings()
        .first()
    )
    return dict(row) if row else None


def admin():
    if not has_request_context() or session.get("staff_until", 0) <= time.time():
        return None
    return current_app.config["STAFF"].get(session.get("staff_login"), {}).get("role")


def audit(conn, action, target):
    conn.execute(
        audit_log.insert().values(
            role=admin() or "system", action=str(action), target=str(target)
        )
    )


def queue_mail(conn, recipient, subject, body):
    if any(c in recipient + subject for c in "\r\n"):
        raise ValueError("invalid mail header")
    return conn.execute(
        outbox.insert().values(recipient=recipient, subject=subject, body=body)
    ).inserted_primary_key[0]


def limit(group, cap, seconds):
    # Shared between workers; do not persist the client's address in clear text.
    t = int(time.time())
    key = hmac.new(
        current_app.secret_key.encode(),
        f"{group}:{request.remote_addr}:{t//seconds}".encode(),
        "sha256",
    ).hexdigest()
    with engine().begin() as c:
        c.execute(limits.delete().where(limits.c.until < t))
        hits = c.execute(
            text(
                "INSERT INTO club_limits (key,hits,until) VALUES (:k,1,:t) ON CONFLICT(key) DO UPDATE SET hits=club_limits.hits+1 RETURNING hits"
            ),
            dict(k=key, t=t + seconds),
        ).scalar_one()
    return hits <= cap


def init_db(app, url):
    eng = create_engine(url, pool_pre_ping=True, hide_parameters=True)
    if eng.dialect.name == "sqlite":

        @event.listens_for(eng, "connect")
        def pragmas(db, _):
            db.execute("PRAGMA foreign_keys=ON")
            db.execute("PRAGMA busy_timeout=5000")

    app.extensions["club_db"] = eng
    with eng.begin() as conn:
        if eng.dialect.name == "postgresql":
            conn.execute(text("SELECT pg_advisory_xact_lock(735174)"))
        metadata.create_all(conn)
