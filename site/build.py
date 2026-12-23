"""Build standalone offline-ready deliverables for the main site, /now (Kazan), and /yohc (Yoshkar-Ola)."""
import base64
import re
import shutil
from pathlib import Path

site = Path(__file__).resolve().parent
workspace = site.parent

ASSET_CACHE = {}
def data_url_for(name: str, mime: str) -> str:
    if name not in ASSET_CACHE:
        data = (site / 'assets' / name).read_bytes()
        ASSET_CACHE[name] = 'data:' + mime + ';base64,' + base64.b64encode(data).decode('ascii')
    return ASSET_CACHE[name]

def inline_bundle(shell_name: str, css_name: str, js_name: str, assets: list[tuple[str, str]], outputs: tuple[Path, ...]) -> None:
    html = (site / shell_name).read_text(encoding='utf-8')
    css = (site / css_name).read_text(encoding='utf-8')
    js = (site / js_name).read_text(encoding='utf-8')
    css_pattern = rf'<link rel="stylesheet" href="{re.escape(css_name)}\?v=[^"]*">'
    js_pattern = rf'<script src="{re.escape(js_name)}\?v=[^"]*"></script>'
    html, styles_found = re.subn(css_pattern, lambda _: '<style>' + css + '</style>', html)
    html, script_found = re.subn(js_pattern, lambda _: '<script>' + js + '</script>', html)
    if (styles_found, script_found) != (1, 1):
        raise ValueError(f'Expected one stylesheet and one script in {shell_name}')
    for name, mime in assets:
        html = html.replace('assets/' + name, data_url_for(name, mime))
    for output in outputs:
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(html, encoding='utf-8')
        print(f'Built {output.relative_to(workspace)} ({len(html):,} characters).')

inline_bundle(
    'shell.html',
    'style.css',
    'app.js',
    [
        ('logo.png', 'image/png'),
        ('pastors.png', 'image/png'),
        ('hero-church.jpg', 'image/jpeg'),
        ('fonts/ActayWide-Bold.otf', 'font/otf'),
        ('fonts/helvetica_boldcyrusbyme.otf', 'font/otf'),
    ],
    (workspace / 'index.html', site / 'index.html'),
)

inline_bundle(
    'now-shell.html',
    'now.css',
    'now.js',
    [
        ('logo.png', 'image/png'),
        ('welcome-slide.jpg', 'image/jpeg'),
        ('fonts/ActayWide-Bold.otf', 'font/otf'),
        ('fonts/helvetica_boldcyrusbyme.otf', 'font/otf'),
    ],
    (workspace / 'now' / 'index.html', site / 'now' / 'index.html'),
)

inline_bundle(
    'yohc-shell.html',
    'now.css',
    'yohc.js',
    [
        ('welcome-slide-yola.jpg', 'image/jpeg'),
        ('fonts/ActayWide-Bold.otf', 'font/otf'),
        ('fonts/helvetica_boldcyrusbyme.otf', 'font/otf'),
    ],
    (workspace / 'yohc' / 'index.html', site / 'yohc' / 'index.html'),
)

for pdf_name in ('Politika-svchurch-Kazan.pdf', 'Politika-YOHC.pdf'):
    pdf_src = site / pdf_name
    pdf_dst = workspace / pdf_name
    if pdf_src.exists():
        shutil.copyfile(pdf_src, pdf_dst)
        print(f'Synced {pdf_dst.name} ({pdf_dst.stat().st_size:,} bytes).')
