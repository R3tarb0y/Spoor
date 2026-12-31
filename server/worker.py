"""Single local worker, or multiple Postgres workers with SKIP LOCKED."""

from time import sleep
from .app import create_app
from .signal import tick


def run(app=None):
    app = app or create_app()
    if "club_db" not in app.extensions:
        raise SystemExit("Club database not configured")
    if not app.config["TEST_INBOX"] and not all(
        app.config[k] for k in ["MAIL_FROM", "SMTP_HOST", "SMTP_USER", "SMTP_PASSWORD"]
    ):
        raise SystemExit("Mail transport not configured")
    with app.app_context():
        while True:
            try:
                sleep(0.25 if tick() else 3)
            except Exception:
                app.logger.error(
                    "Signal worker failed; review database and mail settings"
                )
                sleep(15)


if __name__ == "__main__":
    run()
