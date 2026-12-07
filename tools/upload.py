import http.server,base64,os,sys
ROOT=__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'..'))
class H(http.server.BaseHTTPRequestHandler):
    def _c(self):
        self.send_header('Access-Control-Allow-Origin','*');self.send_header('Access-Control-Allow-Methods','POST,OPTIONS');self.send_header('Access-Control-Allow-Headers','*')
    def do_OPTIONS(self):
        self.send_response(204);self._c();self.end_headers()
    def do_POST(self):
        n=int(self.headers['Content-Length']);b=self.rfile.read(n);p=self.path.lstrip('/')
        if '/' not in p:p='screenshots/'+p+('.jpg' if '.' not in p else '')
        if b[:5]==b'data:':b=base64.b64decode(b.split(b',',1)[1])
        dst=os.path.normpath(os.path.join(ROOT,p))
        assert dst.startswith(ROOT+'/')
        os.makedirs(os.path.dirname(dst),exist_ok=True);open(dst,'wb').write(b)
        self.send_response(200);self._c();self.end_headers();self.wfile.write(b'ok')
    def log_message(self,*a):pass
http.server.ThreadingHTTPServer(('127.0.0.1',8766),H).serve_forever()
