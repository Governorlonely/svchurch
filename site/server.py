from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os

os.chdir(Path(__file__).resolve().parent)

YOHC_PATHS = (
    '/yohc', '/yohc/', '/yohc.html',
    '/yola', '/yola/', '/yola.html',
    '/now/yohc', '/now/yohc/',
    '/now/yola', '/now/yola/',
)

class PreviewHandler(SimpleHTTPRequestHandler):
    def _rewrite_path(self):
        path = self.path.split('?', 1)[0]
        if path in ('/updated.html', '/layout-v3.html', '/actay.html', '/glass.html'):
            self.path = '/index.html'
        elif path in YOHC_PATHS:
            self.path = '/yohc/index.html'
        elif path in ('/now', '/now/', '/now.html'):
            self.path = '/now/index.html'

    def do_GET(self):
        self._rewrite_path()
        super().do_GET()

    def do_HEAD(self):
        self._rewrite_path()
        super().do_HEAD()

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()

ThreadingHTTPServer(('0.0.0.0', 3000), PreviewHandler).serve_forever()
