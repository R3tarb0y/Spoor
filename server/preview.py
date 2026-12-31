"""Local, non-delivering club preview. Only Unix-domain PostgreSQL, never production credentials."""

import os, secrets, sys
from pathlib import Path


def settings():
    root = Path(os.environ["SPOOR_PREVIEW_DIR"]).resolve(strict=True)
    if root.stat().st_uid != os.getuid() or root.stat().st_mode & 0o077:
        raise RuntimeError("Private directory required")
    key = root / "preview.key"
    if not key.exists():
        with key.open("x") as f:
            f.write(secrets.token_hex(32))
    return dict(
        DATABASE_URL=f"postgresql+psycopg:///spoor_preview?host={root}&port=55496",
        SITE_ORIGIN="http://127.0.0.1:8795",
        SECRET_KEY=key.read_text().strip(),
        SPOOR_LOCAL_INBOX=str(root / "inbox"),
        MAIL_FROM="preview@example.org",
        TEST_RECIPIENT="preview@example.org",
        BOOKING_STATE=str(root / "limits"),
    )


def app():
    from .app import create_app

    return create_app(settings())


if __name__ == "__main__":
    from .worker import run

    run(app())
