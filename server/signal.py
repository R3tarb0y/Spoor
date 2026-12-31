"""Signal: publication, audience selection and durable delivery queue."""

import os, time, secrets
from datetime import datetime, timedelta
from email.message import EmailMessage
from pathlib import Path
from urllib.parse import urlsplit
from flask import Blueprint, current_app, request
from sqlalchemy import select, func, or_, and_, update
from itsdangerous import URLSafeSerializer, BadSignature
from .club_core import (
    TOPICS,
    admin,
    audit,
    campaigns,
    engine,
    link,
    members,
    now,
    outbox,
    posts,
    queue_mail,
    subscriptions,
    utc,
    viewer,
)

bp = Blueprint("signal", __name__)
KINDS = ("news", "release", "gig", "photo", "exclusive", "poll")


def clean(data, key, maximum, optional=False):
    value = data.get(key, "")
    if (
        not isinstance(value, str)
        or len(value) > maximum
        or (not optional and not value.strip())
    ):
        raise ValueError
    if any(ord(x) < 32 and not (key == "body" and x in "\n\r\t") for x in value):
        raise ValueError
    value.encode()
    return value.strip()


def fields(data):
    return dict(
        title=clean(data, "title", 120),
        body=clean(data, "body", 4000),
        city=clean(data, "city", 80, True),
    )


def schedule(data):
    raw = clean(data, "when", 40, True)
    if not raw:
        return now()
    dt = datetime.fromisoformat(raw)
    if not dt.tzinfo:
        raise ValueError
    return utc(dt)


def pack(row):
    return {
        k: utc(v).isoformat() if isinstance(v, datetime) else v for k, v in row.items()
    }


@bp.get("/api/feed")
def feed():
    with engine().begin() as c:
        q = select(posts).where(posts.c.publish_at <= now())
        if not viewer(c):
            q = q.where(posts.c.kind != "exclusive")
        rows = c.execute(
            q.order_by(posts.c.publish_at.desc(), posts.c.id.desc()).limit(100)
        ).mappings()
        return {"posts": [pack(row) for row in rows]}


@bp.route("/api/control/posts", methods=["GET", "POST"])
def publishing():
    if not admin():
        return {"error": "forbidden"}, 403
    with engine().begin() as c:
        if request.method == "GET":
            rows = c.execute(
                select(posts).order_by(posts.c.id.desc()).limit(200)
            ).mappings()
            return {"posts": [pack(row) for row in rows]}
        if admin() not in ("owner", "editor"):
            return {"error": "forbidden"}, 403
        d = request.json
        try:
            data = fields(d)
            kind = d.get("kind")
            url = clean(d, "url", 1000, True)
            if kind not in KINDS:
                raise ValueError
            if url:
                u = urlsplit(url)
                if u.scheme != "https" or not u.hostname or u.username or "\\" in url:
                    raise ValueError
            if kind == "poll" and not 2 <= len(set(data["body"].splitlines())) <= 10:
                raise ValueError
            when = schedule(d)
        except (ValueError, OverflowError):
            return {"error": "invalid"}, 400
        values = dict(**data, kind=kind, url=url, publish_at=when)
        if d.get("id"):
            key = d["id"]
            if type(key) != int:
                return {"error": "invalid"}, 400
            old = c.execute(select(posts).where(posts.c.id == key)).mappings().first()
            if not old or old["kind"] != kind or kind == "poll":
                return {"error": "locked"}, 409
            c.execute(posts.update().where(posts.c.id == key).values(**values))
        else:
            key = c.execute(posts.insert().values(**values)).inserted_primary_key[0]
        audit(c, "post.save", key)
        return {"id": key}, 201


@bp.post("/api/control/posts/<int:key>/hide")
def hide(key):
    if admin() not in ("owner", "editor"):
        return {"error": "forbidden"}, 403
    with engine().begin() as c:
        c.execute(
            posts.update()
            .where(posts.c.id == key)
            .values(publish_at=datetime(9999, 1, 1, tzinfo=now().tzinfo))
        )
        audit(c, "post.hide", key)
    return {"ok": True}


def audience(row):
    q = (
        select(members.c.id)
        .join(subscriptions)
        .where(
            members.c.subscribed.is_(True),
            members.c.verified_at.is_not(None),
            members.c.consent_at.is_not(None),
            subscriptions.c.topic == row["topic"],
        )
    )
    if row["city"]:
        q = q.where(func.lower(members.c.city) == row["city"].lower())
    return q


@bp.get("/api/control/campaigns")
def history():
    if admin() not in ("owner", "editor"):
        return {"error": "forbidden"}, 403
    with engine().begin() as c:
        rows = [
            pack(x)
            for x in c.execute(
                select(campaigns).order_by(campaigns.c.id.desc()).limit(60)
            ).mappings()
        ]
        for row in rows:
            row["counts"] = dict(
                c.execute(
                    select(outbox.c.state, func.count())
                    .where(outbox.c.campaign_id == row["id"])
                    .group_by(outbox.c.state)
                ).all()
            )
    return {"campaigns": rows}


@bp.post("/api/control/<any(preview,test,campaigns):action>")
def campaign(action):
    if admin() not in ("owner", "editor") or (
        action == "campaigns" and admin() != "owner"
    ):
        return {"error": "forbidden"}, 403
    try:
        d = request.json
        data = fields(d)
        data["topic"] = d.get("topic")
        when = schedule(d)
        if data["topic"] not in TOPICS:
            raise ValueError
    except (ValueError, OverflowError):
        return {"error": "invalid"}, 400
    with engine().begin() as c:
        if action == "preview":
            return {
                "count": c.scalar(
                    select(func.count()).select_from(audience(data).subquery())
                )
            }
        if action == "test":
            recipient = current_app.config["TEST_RECIPIENT"]
            if not recipient:
                return {"error": "no_test_recipient"}, 503
            queue_mail(c, recipient, "[TEST] " + data["title"], data["body"])
            audit(c, "campaign.test", "internal")
            return {"queued": True}, 202
        key = c.execute(
            campaigns.insert().values(**data, send_at=when)
        ).inserted_primary_key[0]
        audit(c, "campaign.schedule", key)
        return {"id": key}, 201


@bp.post("/api/control/campaigns/<int:key>/cancel")
def cancel(key):
    if admin() != "owner":
        return {"error": "forbidden"}, 403
    with engine().begin() as c:
        c.execute(
            campaigns.update().where(campaigns.c.id == key).values(state="cancelled")
        )
        c.execute(
            outbox.delete().where(
                outbox.c.campaign_id == key, outbox.c.state == "pending"
            )
        )
        audit(c, "campaign.cancel", key)
    return {"ok": True}


def signer():
    return URLSafeSerializer(current_app.secret_key, salt="signal-unsubscribe-v1")


@bp.post("/api/signal/stop/<signature>")
def one_click(signature):
    if request.form.get("List-Unsubscribe") != "One-Click":
        return {"error": "invalid"}, 400
    try:
        mid, stamp = signer().loads(signature)
    except (BadSignature, ValueError, TypeError):
        return {"error": "invalid"}, 400
    with engine().begin() as c:
        row = c.execute(select(members).where(members.c.id == mid)).mappings().first()
        if row and row["consent_at"] and utc(row["consent_at"]).isoformat() == stamp:
            c.execute(
                members.update().where(members.c.id == mid).values(subscribed=False)
            )
            c.execute(subscriptions.delete().where(subscriptions.c.member_id == mid))
    return {"ok": True}


def expand(c):
    row = (
        c.execute(
            select(campaigns)
            .where(campaigns.c.state == "scheduled", campaigns.c.send_at <= now())
            .order_by(campaigns.c.id)
            .limit(1)
            .with_for_update(skip_locked=True)
        )
        .mappings()
        .first()
    )
    if not row:
        return False
    ids = c.scalars(audience(row)).all()
    if ids:
        c.execute(
            outbox.insert(), [dict(campaign_id=row["id"], member_id=i) for i in ids]
        )
    c.execute(
        campaigns.update().where(campaigns.c.id == row["id"]).values(state="queued")
    )
    return True


def send_one(c, row):
    cfg = current_app.config
    msg = EmailMessage()
    msg["From"] = cfg["MAIL_FROM"] or "test@example.org"
    if row["campaign_id"]:
        from .membership import unsubscribe_url

        camp = (
            c.execute(select(campaigns).where(campaigns.c.id == row["campaign_id"]))
            .mappings()
            .first()
        )
        member = (
            c.execute(
                select(members).where(
                    members.c.id == row["member_id"], members.c.id.in_(audience(camp))
                )
            )
            .mappings()
            .first()
        )
        if not member or camp["state"] == "cancelled":
            return "skipped"
        subject, recipient = camp["title"], member["email"]
        stop = unsubscribe_url(c, member["id"])
        sig = signer().dumps([member["id"], utc(member["consent_at"]).isoformat()])
        msg["List-Unsubscribe"] = "<" + link("/api/signal/stop/" + sig) + ">"
        msg["List-Unsubscribe-Post"] = "List-Unsubscribe=One-Click"
        body = (
            camp["body"]
            + "\n\nSPOOR SIGNAL · "
            + link("/club")
            + "\nBerhenti berlangganan: "
            + stop
        )
    else:
        if utc(row["created_at"]) < now() - timedelta(minutes=15):
            return "expired"
        subject, recipient, body = row["subject"], row["recipient"], row["body"]
    msg["To"] = recipient
    msg["Subject"] = subject
    msg.set_content(body)
    transport = current_app.extensions.get("club_transport")
    if transport:
        transport(msg)
    elif cfg["TEST_INBOX"]:
        dest = Path(cfg["TEST_INBOX"])
        dest.mkdir(mode=0o700, parents=True, exist_ok=True)
        with open(dest / (secrets.token_hex(16) + ".eml"), "xb") as f:
            f.write(msg.as_bytes())
    else:
        from .app import deliver

        deliver(cfg, msg)
    return "sent"


def tick():
    with engine().begin() as c:
        if expand(c):
            return True
        row = (
            c.execute(
                select(outbox)
                .where(outbox.c.state == "pending", outbox.c.due <= now())
                .order_by(outbox.c.campaign_id.asc().nulls_first(), outbox.c.id)
                .limit(1)
                .with_for_update(skip_locked=True)
            )
            .mappings()
            .first()
        )
        if not row:
            return False
        count = row["attempts"] + 1
        try:
            state = send_one(c, row)
        except (OSError, ValueError):
            state = "pending" if count < 4 else "failed"
        values = dict(
            state=state,
            attempts=count,
            due=now() + timedelta(seconds=30 * count * count),
        )
        if state != "pending":
            values.update(recipient="", body="", subject="")
        c.execute(outbox.update().where(outbox.c.id == row["id"]).values(**values))
        return True
