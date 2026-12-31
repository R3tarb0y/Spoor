import json
import re
import time

import pyotp
from flask import Blueprint, current_app, request, session
from sqlalchemy import Column, Integer, String, Table, func, or_, select
from sqlalchemy.exc import IntegrityError
from werkzeug.security import check_password_hash

from .club_core import (
    admin,
    audit,
    audit_log,
    bookings,
    digest,
    engine,
    members,
    metadata,
    utc,
)

bp = Blueprint("staff", __name__, url_prefix="/api/staff")
steps = Table(
    "staff_steps",
    metadata,
    Column("identity", String(64), primary_key=True),
    Column("step", Integer, nullable=False),
)


def parse_staff(raw):
    if not raw:
        return {}
    try:
        records = json.loads(raw)
        for login, record in records.items():
            method, salt, value = record["password_hash"].split("$")
            if not (
                re.fullmatch(r"[A-Za-z0-9_.@+-]{1,100}", login)
                and record["role"] in ("owner", "editor", "moderator")
                and method in ("scrypt:32768:8:1", "scrypt:65536:8:1")
                and salt
                and re.fullmatch("[a-f0-9]{128}", value)
                and re.fullmatch("[A-Z2-7]{32,128}", record["totp_secret"])
            ):
                raise ValueError
            pyotp.TOTP(record["totp_secret"]).at(0)
        return records
    except (AttributeError, KeyError, TypeError, ValueError, RecursionError):
        raise ValueError("Invalid STAFF_JSON") from None


def payload():
    data = request.get_json(silent=True)
    return data if isinstance(data, dict) else {}


@bp.get("/me")
def me():
    return {"role": admin()}


def claim(conn, identity, step):
    row = steps.c.identity == identity
    if conn.execute(
        steps.update().where(row, steps.c.step < step).values(step=step)
    ).rowcount:
        return True
    try:
        with conn.begin_nested():
            conn.execute(steps.insert().values(identity=identity, step=step))
    except IntegrityError:
        return False
    return True


@bp.post("/login")
def login():
    data = payload()
    name, password, code = (data.get(k) for k in ("login", "password", "code"))
    staff = current_app.config.get("STAFF", {})
    record = staff.get(name) if isinstance(name, str) else None
    candidate = record or next(iter(staff.values()), None)
    valid = (
        candidate
        and isinstance(password, str)
        and 0 < len(password) <= 1024
        and check_password_hash(candidate["password_hash"], password)
    )
    instant = int(time.time())
    with engine().begin() as conn:
        if (
            valid
            and record
            and isinstance(code, str)
            and re.fullmatch("[0-9]{6}", code)
            and pyotp.TOTP(record["totp_secret"]).verify(code, for_time=instant)
            and claim(conn, digest(record["totp_secret"]), instant // 30)
        ):
            session.update(staff_login=name, staff_until=instant + 3600)
            audit(conn, "staff.login", "staff")
            return {"role": record["role"]}
        audit(conn, "staff.denied", "staff")
        return {"error": "invalid_credentials"}, 401


@bp.post("/logout")
def logout():
    if admin():
        with engine().begin() as conn:
            audit(conn, "staff.logout", "staff")
    session.pop("staff_login", None)
    session.pop("staff_until", None)
    return {"role": None}


@bp.route("/overview", methods=["GET", "POST"])
def overview():
    role = admin()
    if not role:
        return {"error": "unauthorized"}, 401
    with engine().begin() as conn:

        def count(table, condition=True):
            return conn.scalar(select(func.count()).select_from(table).where(condition))

        stats = dict(
            members=count(members),
            verified=count(members, members.c.verified_at.is_not(None)),
            subscribed=count(members, members.c.subscribed),
            new=count(bookings, bookings.c.status == "new"),
        )
        if role != "owner":
            return {"stats": stats}
        page = request.args.get("page", 1, type=int)
        inbox = request.args.get("inbox", 1, type=int)
        q = payload().get("q", "") if request.method == "POST" else ""
        if (
            not isinstance(q, str)
            or len(q) > 150
            or not (1 <= page <= 100000 and 1 <= inbox <= 100000)
        ):
            return {"error": "invalid_filter"}, 400
        match = or_(
            *(
                col.icontains(q.strip(), autoescape=True)
                for col in (members.c.name, members.c.code, members.c.email)
            )
        )

        def rows(table, number=1, condition=True):
            query = (
                select(table)
                .where(condition)
                .order_by(table.c.id.desc())
                .limit(20)
                .offset((number - 1) * 20)
            )
            return [
                dict(row, created_at=utc(row["created_at"]).isoformat())
                for row in conn.execute(query).mappings()
            ]

        return dict(
            stats=stats,
            members=rows(members, page, match),
            total=count(members, match),
            bookings=rows(bookings, inbox),
            bookingTotal=count(bookings),
            audit=rows(audit_log),
        )


@bp.post("/bookings/<int:booking_id>")
def change_status(booking_id):
    if admin() != "owner":
        return {"error": "forbidden"}, 403
    status = payload().get("status")
    if status not in ("new", "contacted", "closed") or booking_id > 2147483647:
        return {"error": "invalid_status"}, 400
    with engine().begin() as conn:
        if not conn.execute(
            bookings.update().where(bookings.c.id == booking_id).values(status=status)
        ).rowcount:
            return {"error": "not_found"}, 404
        audit(conn, "booking." + status, str(booking_id))
    return {"status": status}
