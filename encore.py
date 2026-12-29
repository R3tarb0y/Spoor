"""Bundle the editable source and optimized photos into the portable release."""
import base64
import mimetypes
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'encore-src'


def include(match):
    path = SRC / match[1]
    tag = 'style' if path.suffix == '.css' else 'script'
    return f'<{tag}>\n{path.read_text()}\n</{tag}>'


def embed(match):
    path = SRC / match[0] if match[0].startswith('media/') else ROOT / match[0]
    mime = mimetypes.guess_type(path.name)[0]
    assert mime, path
    return f'data:{mime};base64,' + base64.b64encode(path.read_bytes()).decode()


def build():
    html = re.sub(r'<!-- include ([\w.-]+) -->', include, (SRC / 'index.html').read_text())
    html = re.sub(r'(?:media/[a-f0-9]+\.\w+|assets/live/\d+(?:-sm)?\.webp)', embed, html)
    assert '<!-- include' not in html
    (ROOT / 'encore.html').write_text(html)


if __name__ == '__main__':
    build()
