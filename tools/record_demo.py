from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlsplit
import json,re

ROOT=Path(__file__).resolve().parents[1]
TWIN=ROOT/'software/flask_app/static/digital_twin'
OUT=ROOT/'recordings';OUT.mkdir(parents=True,exist_ok=True)
EXTRA=ROOT/'tools/recording_ui.js'
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*a,**kw): super().__init__(*a,directory=str(TWIN),**kw)
    def do_GET(self):
        path=urlsplit(self.path).path
        if path=='/presentation':
            text=(TWIN/'index.html').read_text(encoding='utf-8')
            text=text.replace('<head>','<head><base href="/">')
            text=text.replace('</body>','<script src="/recording-ui.js"></script></body>')
            self.send_response(200);self.send_header('Content-Type','text/html; charset=utf-8');self.end_headers();self.wfile.write(text.encode())
        elif path=='/recording-ui.js':
            self.send_response(200);self.send_header('Content-Type','application/javascript; charset=utf-8');self.end_headers();self.wfile.write(EXTRA.read_bytes())
        elif path=='/viewer.bundle.js':
            text=(TWIN/'viewer.bundle.js').read_text(encoding='utf-8')
            text=text.replace('new ca2({ canvas, antialias: true, powerPreference: "high-performance" })','new ca2({ canvas, antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" })')
            text=text.replace('setView("iso");','window.BERETSRecordingView=function(){scene.fog=null; controls.enableDamping=false; controls.update(); camera.position.fromArray([1150,1350,1050]); controls.target.fromArray([300,420,260]); const recordingCameraOffset=camera.position.clone().sub(controls.target).multiplyScalar(1.25); camera.position.copy(controls.target).add(recordingCameraOffset); controls.update(); controls.enabled=false;}; window.BERETSRecordingView();')
            start=text.index('var ROUTE_STEPS = Object.freeze([');end=text.index(']);',start)+3
            stages=iter(['Approach the full tray','Insert forks under the full tray','Lift and retract the full tray','Move through the clearance corridor','Place the full tray in its colour stack','Withdraw the forks','Approach the empty-tray stack','Insert forks under the next empty tray','Lift the replacement tray','Install empty tray at the station','Withdraw from the new tray','Return to standby'])
            block=re.sub(r'label: "[^"\n]*"',lambda m:'label: '+json.dumps(next(stages)),text[start:end])
            text=text[:start]+block+text[end:]
            self.send_response(200);self.send_header('Content-Type','application/javascript; charset=utf-8');self.end_headers();self.wfile.write(text.encode())
        else: super().do_GET()
    def do_POST(self):
        path=urlsplit(self.path).path
        names={'/capture/full-cycle.webm':'full-cycle.webm','/capture/still.png':'still.png','/capture/manifest.json':'manifest.json'}
        if path not in names or self.headers.get('Origin')!='http://127.0.0.1:8941':self.send_error(403);return
        count=int(self.headers.get('Content-Length',0))
        if not 0<count<100_000_000:self.send_error(413);return
        (OUT/names[path]).write_bytes(self.rfile.read(count))
        self.send_response(200);self.end_headers();self.wfile.write(b'OK')
    def log_message(self,fmt,*args):
        if 'POST' in fmt%args or '404' in fmt%args:print(fmt%args,flush=True)
print('BERETS recording preview: http://127.0.0.1:8941/presentation',flush=True)
ThreadingHTTPServer(('127.0.0.1',8941),Handler).serve_forever()
