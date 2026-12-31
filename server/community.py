from datetime import timedelta
from urllib.parse import urlsplit
import re
import secrets

from flask import Blueprint, request
import sqlalchemy as sa
from sqlalchemy import Column as C, Integer as I, String as S, select, func
from .club_core import (
    metadata,
    members,
    posts,
    engine,
    now,
    viewer,
    admin,
    digest,
    audit,
)

bp = Blueprint("community", __name__, url_prefix="/api/community")


def member_key():
    return C(
        "uid", I, sa.ForeignKey("members.id", ondelete="CASCADE"), primary_key=True
    )


def post_key():
    return C("pid", I, sa.ForeignKey("posts.id", ondelete="CASCADE"), primary_key=True)


wall = sa.Table(
    "fan_wall",
    metadata,
    C("id", I, primary_key=True),
    C("uid", I, sa.ForeignKey("members.id", ondelete="CASCADE"), nullable=False),
    C("text", S),
    C("url", S),
    C("status", S),
)
cities = sa.Table("city_requests", metadata, member_key(), C("city", S))
scores = sa.Table("fan_scores", metadata, member_key(), C("score", I))
votes = sa.Table("fan_votes", metadata, member_key(), post_key(), C("choice", I))
stamps = sa.Table("gig_stamps", metadata, member_key(), post_key())
codes = sa.Table(
    "gig_codes",
    metadata,
    post_key(),
    C("hashed", S),
    C("until", sa.DateTime(timezone=True)),
)


def entries(c, status, limit):
    return [
        dict(r)
        for r in c.execute(
            select(wall.c.id, wall.c.text, wall.c.url)
            .where(wall.c.status == status)
            .order_by(wall.c.id.desc())
            .limit(limit)
        ).mappings()
    ]


@bp.get("")
def state():
    with engine().begin() as c:
        uid = (viewer(c) or {}).get("id")
        count = func.count()
        city = cities.c.city
        totals = c.execute(
            select(city, count)
            .group_by(city)
            .having(count >= 3)
            .order_by(count.desc(), city)
            .limit(30)
        )
        leaders = c.execute(
            select(members.c.name, scores.c.score)
            .select_from(scores.join(members))
            .order_by(scores.c.score.desc(), scores.c.uid)
            .limit(10)
        )
        results = {}
        for pid, choice, n in c.execute(
            select(votes.c.pid, votes.c.choice, count).group_by(
                votes.c.pid, votes.c.choice
            )
        ):
            results.setdefault(str(pid), {})[str(choice)] = n
        return dict(
            wall=entries(c, "approved", 50),
            cities=dict(totals.all()),
            leaders=[dict(r) for r in leaders.mappings()],
            results=results,
            voted=list(c.scalars(select(votes.c.pid).where(votes.c.uid == uid))),
            stamps=list(c.scalars(select(stamps.c.pid).where(stamps.c.uid == uid))),
        )


@bp.get("/stats")
def stats():
    if admin() not in ("owner", "moderator"):
        return {"error": "Akses ditolak"}, 403
    with engine().begin() as c:
        counts = {
            t.name: c.scalar(select(func.count()).select_from(t))
            for t in (wall, cities, scores, votes, stamps)
        }
        return dict(
            counts=counts,
            pending=entries(c, "pending", 50),
            approved=entries(c, "approved", 50),
        )


def valid_url(url):
    try:
        p = urlsplit(url)
        return (
            len(url) <= 1024
            and p.scheme == "https"
            and p.hostname
            and not p.username
            and p.password is None
            and p.port != 0
            and not re.search(r"[\\\s\x00-\x1f]", url)
        )
    except ValueError:
        return False


BAD = {"error": "Data atau kode tidak valid"}, 400


@bp.post("/<action>")
def submit(action):
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return BAD
    try:
        with engine().begin() as c:
            if action in ("moderate", "code"):
                if admin() not in ("owner", "moderator"):
                    return {"error": "Akses ditolak"}, 403
            else:
                user = viewer(c)
                if not user:
                    return {"error": "Masuk dahulu"}, 401
                uid = user["id"]
            if action == "wall":
                text, url = data.get("text"), data.get("url", "")
                if (
                    not isinstance(text, str)
                    or not 1 <= len(text.strip()) <= 500
                    or "\0" in text
                ):
                    return BAD
                if not isinstance(url, str) or (url and not valid_url(url)):
                    return BAD
                c.execute(
                    wall.insert().values(
                        uid=uid, text=text.strip(), url=url, status="pending"
                    )
                )
            elif action == "moderate":
                key, status = data.get("id"), data.get("decision")
                if (
                    type(key) != int
                    or not 0 < key < 2**31
                    or status not in ("approved", "rejected")
                ):
                    return BAD
                if not c.execute(
                    wall.update().where(wall.c.id == key).values(status=status)
                ).rowcount:
                    return BAD
                audit(c, "wall." + status, str(key))
            elif action == "city":
                city = data.get("city")
                if not isinstance(city, str):
                    return BAD
                city = " ".join(city.split()).title()
                if (
                    not 2 <= len(city) <= 60
                    or not all(x.isalpha() or x in " .-" for x in city)
                    or not city[0].isalpha()
                ):
                    return BAD
                c.execute(cities.delete().where(cities.c.uid == uid))
                c.execute(cities.insert().values(uid=uid, city=city))
            elif action == "score":
                if "score" not in data:
                    return BAD
                value = data["score"]
                if value is not None and (
                    type(value) != int or not 0 <= value <= 1000000
                ):
                    return BAD
                c.execute(scores.delete().where(scores.c.uid == uid))
                if value is not None:
                    c.execute(scores.insert().values(uid=uid, score=value))
            elif action in ("vote", "code", "stamp"):
                pid = data.get("post")
                if type(pid) != int or not 0 < pid < 2**31:
                    return BAD
                body = c.scalar(
                    select(posts.c.body).where(
                        posts.c.id == pid,
                        posts.c.publish_at <= now(),
                        posts.c.kind == ("poll" if action == "vote" else "gig"),
                    )
                )
                if body is None:
                    return BAD
                if action == "vote":
                    choice = data.get("choice")
                    options = body.splitlines()
                    if (
                        type(choice) != int
                        or not 0 <= choice < len(options)
                        or not options[choice].strip()
                    ):
                        return BAD
                    c.execute(votes.insert().values(uid=uid, pid=pid, choice=choice))
                elif action == "code":
                    code = secrets.token_hex(5).upper()
                    c.execute(codes.delete().where(codes.c.pid == pid))
                    c.execute(
                        codes.insert().values(
                            pid=pid,
                            hashed=digest(code),
                            until=now() + timedelta(hours=8),
                        )
                    )
                    audit(c, "gig.code", str(pid))
                    return {"code": code}
                else:
                    code = data.get("code")
                    if not isinstance(code, str) or not re.fullmatch(
                        "[a-fA-F0-9]{10}", code
                    ):
                        return BAD
                    if not c.scalar(
                        select(codes.c.pid).where(
                            codes.c.pid == pid,
                            codes.c.until > now(),
                            codes.c.hashed == digest(code.upper()),
                        )
                    ):
                        return BAD
                    c.execute(stamps.insert().values(uid=uid, pid=pid))
            else:
                return {"error": "Tidak ditemukan"}, 404
            return {"ok": True}
    except sa.exc.IntegrityError:
        return {"error": "Sudah tercatat"}, 409
