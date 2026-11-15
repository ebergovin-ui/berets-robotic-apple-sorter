"""Serve the public CAD demo locally using only Python's standard library."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
ALLOWED = [ROOT / 'demo', ROOT / 'media', ROOT / 'software/flask_app/static/digital_twin/models']

class ViewerHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        path = unquote(urlsplit(self.path).path)
        if path == '/':
            self.send_response(302)
            self.send_header('Location', '/demo/')
            self.end_headers()
            return
        target = (ROOT / path.lstrip('/')).resolve()
        if not any(target.is_relative_to(folder.resolve()) for folder in ALLOWED):
            self.send_error(404)
            return
        if target.is_dir():
            target = target / 'index.html'
        if not target.is_file():
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header('Content-Type', self.guess_type(str(target)))
        self.send_header('Content-Length', str(target.stat().st_size))
        self.end_headers()
        with target.open('rb') as source:
            self.copyfile(source, self.wfile)

if __name__ == '__main__':
    print('BERETS 3D model: http://127.0.0.1:8942/demo/', flush=True)
    print('Drag to rotate; scroll to zoom. Ctrl+C stops the server.', flush=True)
    ThreadingHTTPServer(('127.0.0.1', 8942), ViewerHandler).serve_forever()
