"""Club membership and purpose-bound email links."""

from datetime import timedelta, datetime
import re
import sqlalchemy as sa
from flask import Blueprint, request, session, Response, current_app
from .club_core import (
    metadata,
    members,
    subscriptions,
    TOPICS,
    viewer,
    now,
    engine,
    digest,
    token,
    link,
    queue_mail,
    member_fk,
    D,
    outbox,
)

bp = Blueprint("membership", __name__, url_prefix="/api/club")
keys = sa.Table(
    "membership_keys",
    metadata,
    sa.Column("hash", sa.String(64), primary_key=True),
    member_fk(nullable=False),
    sa.Column("purpose", sa.String(20), nullable=False),
    sa.Column("expires", D, nullable=False),
)
bad = ({"error": "invalid"}, 400)


def data():
    value = request.get_json(silent=True)
    return value if isinstance(value, dict) else {}


def issue(c, mid, purpose):
    raw = token()
    ttl = dict(login=15, verify=1440, unsubscribe=525600)[purpose]
    c.execute(
        keys.insert().values(
            hash=digest(raw),
            member_id=mid,
            purpose=purpose,
            expires=now() + timedelta(minutes=ttl),
        )
    )
    return link("/club#" + purpose + "=" + raw)


@bp.get("/me")
def me():
    with engine().begin() as c:
        user = viewer(c)
        if user:
            user = {
                k: user[k]
                for k in (
                    "id",
                    "code",
                    "name",
                    "email",
                    "city",
                    "birthday",
                    "founding",
                    "subscribed",
                    "verified_at",
                )
            }
            user["verified_at"] = user["verified_at"].isoformat()
            user["topics"] = list(
                c.scalars(
                    sa.select(subscriptions.c.topic).where(
                        subscriptions.c.member_id == user["id"]
                    )
                )
            )
        return dict(member=user)


@bp.post("/signup")
@bp.post("/login")
@bp.post("/resend")
def send():
    cfg = current_app.config
    if not (
        cfg.get("TESTING")
        or cfg.get("TEST_INBOX")
        or current_app.extensions.get("club_transport")
        or all(
            cfg.get(k) for k in ("MAIL_FROM", "SMTP_HOST", "SMTP_USER", "SMTP_PASSWORD")
        )
    ):
        return {"error": "unconfigured"}, 503
    d = data()
    email = d.get("email")
    if (
        not isinstance(email, str)
        or len(email) > 254
        or not re.fullmatch(
            r"[A-Za-z0-9_+%-]+(?:[.][A-Za-z0-9_+%-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?[.])+[A-Za-z]{2,63}",
            email,
        )
    ):
        return bad
    email = email.lower()
    action = request.path.split("/")[-1]
    name = d.get("name")
    if action == "signup" and (
        d.get("consent") is not True
        or not isinstance(name, str)
        or not 1 <= len(name.strip()) <= 80
        or not name.isprintable()
        or type(d.get("subscribed", False)) is not bool
    ):
        return bad
    with engine().begin() as c:
        row = (
            c.execute(sa.select(members).where(members.c.email == email))
            .mappings()
            .first()
        )
        if not row and action == "signup":
            try:
                with c.begin_nested():
                    mid = c.execute(
                        members.insert().values(
                            email=email,
                            name=name.strip(),
                            code=token(),
                            consent_at=now(),
                            consent_version="club-v1",
                            subscribed=False,
                        )
                    ).inserted_primary_key[0]
            except sa.exc.IntegrityError:
                return dict(ok=True)
            row = dict(id=mid, verified_at=None)
        if row:
            purpose = "login" if row["verified_at"] else "verify"
            url = issue(c, row["id"], purpose)
            queue_mail(
                c,
                email,
                "SPOOR • " + ("Masuk" if purpose == "login" else "Verifikasi"),
                "Konfirmasi akun SPOOR. Abaikan jika bukan kamu.\n" + url,
            )
    return dict(ok=True, preview=bool(cfg.get("TEST_INBOX")))


@bp.post("/verify")
@bp.post("/login/confirm")
def confirm():
    raw = data().get("token")
    if not isinstance(raw, str) or not raw.isascii():
        return bad
    purpose = "verify" if request.path.endswith("/verify") else "login"
    with engine().begin() as c:
        mid = c.scalar(
            keys.delete()
            .where(
                keys.c.hash == digest(raw),
                keys.c.purpose == purpose,
                keys.c.expires > now(),
            )
            .returning(keys.c.member_id)
        )
        if not mid:
            return bad
        if purpose == "verify":
            founding = mid <= current_app.config.get("FOUNDING_MAX_ID", 0)
            c.execute(
                members.update()
                .where(members.c.id == mid)
                .values(verified_at=now(), founding=founding)
            )
        c.execute(
            keys.delete().where(keys.c.member_id == mid, keys.c.purpose == purpose)
        )
    session["member_id"] = mid
    return dict(ok=True)


def unsubscribe_url(conn, member_id):
    return issue(conn, member_id, "unsubscribe")


@bp.post("/unsubscribe")
def unsubscribe():
    raw = data().get("token")
    if not isinstance(raw, str) or not raw.isascii():
        return bad
    with engine().begin() as c:
        mid = c.scalar(
            sa.select(keys.c.member_id).where(
                keys.c.hash == digest(raw),
                keys.c.purpose == "unsubscribe",
                keys.c.expires > now(),
            )
        )
        if not mid:
            return bad
        c.execute(members.update().where(members.c.id == mid).values(subscribed=False))
        c.execute(subscriptions.delete().where(subscriptions.c.member_id == mid))
        c.execute(
            keys.delete().where(
                keys.c.member_id == mid, keys.c.purpose == "unsubscribe"
            )
        )
    return dict(ok=True)


@bp.post("/logout")
def logout():
    session.pop("member_id", None)
    return dict(ok=True)


@bp.post("/delete")
@bp.post("/preferences")
def manage():
    d = data()
    with engine().begin() as c:
        user = viewer(c)
        if not user:
            return {"error": "unauthorized"}, 401
        mid = user["id"]
        if request.path.endswith("/delete"):
            if d.get("confirm") is not True:
                return bad
            c.execute(outbox.delete().where(outbox.c.recipient == user["email"]))
            c.execute(members.delete().where(members.c.id == mid))
            return logout()
        values = {
            k: d.get(k, user[k]) for k in ("name", "city", "birthday", "subscribed")
        }
        for k in ("name", "city", "birthday"):
            v = values[k]
            if not isinstance(v, str) or len(v) > 80 or not v.isprintable():
                return bad
            values[k] = v.strip()
        if not values["name"] or type(values["subscribed"]) is not bool:
            return bad
        if values["birthday"]:
            try:
                date = datetime.strptime("2000-" + values["birthday"], "%Y-%m-%d")
                if date.strftime("%m-%d") != values["birthday"]:
                    return bad
            except ValueError:
                return bad
        topics = d.get("topics", [])
        if not isinstance(topics, list) or any(x not in TOPICS for x in topics):
            return bad
        if values["subscribed"] and not topics:
            return bad
        if not values["subscribed"]:
            topics = []
        if values["subscribed"] != user["subscribed"] or set(topics) != set(
            c.scalars(
                sa.select(subscriptions.c.topic).where(subscriptions.c.member_id == mid)
            )
        ):
            values.update(
                consent_at=now(),
                consent_version=(
                    "signal-v1" if values["subscribed"] else "signal-v1-off"
                ),
            )
            c.execute(
                keys.delete().where(
                    keys.c.member_id == mid, keys.c.purpose == "unsubscribe"
                )
            )
        c.execute(members.update().where(members.c.id == mid).values(**values))
        if "topics" in d:
            c.execute(subscriptions.delete().where(subscriptions.c.member_id == mid))
            for topic in set(topics):
                c.execute(subscriptions.insert().values(member_id=mid, topic=topic))
    return dict(ok=True)


@bp.get("/check/<code>")
def check(code):
    with engine().begin() as c:
        return dict(
            valid=bool(
                c.scalar(
                    sa.select(members.c.id).where(
                        members.c.code == code, members.c.verified_at.is_not(None)
                    )
                )
            )
        )


@bp.get("/card")
def card():
    import qrcode
    from qrcode.image.svg import SvgPathFillImage
    from io import BytesIO

    with engine().begin() as c:
        user = viewer(c)
        if not user:
            return {"error": "unauthorized"}, 401
    buf = BytesIO()
    qrcode.make(
        link("/club#check=" + user["code"]), image_factory=SvgPathFillImage
    ).save(buf)
    return Response(
        buf.getvalue(),
        mimetype="image/svg+xml",
        headers={"Cache-Control": "private, no-store"},
    )
