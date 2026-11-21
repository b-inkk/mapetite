"""Serve public/ on http://localhost:8000 for checking changes locally.

Like `python3 -m http.server`, but tells the browser not to cache, so a plain refresh always
picks up the latest index.html, app.js and style.css together. (A cached old app.js with a
new index.html can break the page.) The /api numbers (crowd votes) don't run locally.

    python3 tools/serve.py          (on Windows: py tools/serve.py)
"""
import functools, http.server, os, sys

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public")

class NoCache(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

print(f"Mapetite on http://localhost:{PORT}  (Ctrl+C to stop)")
http.server.ThreadingHTTPServer(("", PORT), functools.partial(NoCache, directory=ROOT)).serve_forever()
