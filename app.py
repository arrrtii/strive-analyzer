"""Launch the same static files as GitHub Pages, without handling backups."""

from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser


DOCS = Path(__file__).resolve().parent / "docs"
# Do not serve arbitrary files placed in the repository or a backup folder.
ASSETS = {
    "index.html": "text/html; charset=utf-8",
    "styles.css": "text/css; charset=utf-8",
    **{f"{name}.css": "text/css; charset=utf-8" for name in ("balance", "library", "technique")},
    "plates.svg": "image/svg+xml",
    "vendor/sql.js/sql-wasm.js": "application/javascript",
    "vendor/sql.js/sql-wasm.wasm": "application/wasm",
    "vendor/manrope/manrope-latin-ext-wght-normal.woff2": "font/woff2",
    "vendor/manrope/manrope-latin-wght-normal.woff2": "font/woff2",
    **{f"js/{name}.js": "application/javascript" for name in (
        "app", "analytics", "parser", "import-worker", "recommendations", "storage",
        "balance", "library", "movement", "technique",
        "atlas-upper", "atlas-arms", "atlas-legs", "atlas-core", "atlas-extra",
        "muscles", "animator",
    )},
    **{f"data/{name}.json": "application/json" for name in (
        "engine_taxonomy", "rules_matrix", "systems_kb"
    )},
}

# Only expose optional assets installed in this version of the site.
ASSETS = {name: mime for name, mime in ASSETS.items() if (DOCS / name).is_file()}


class StaticHandler(BaseHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def do_GET(self):
        self._serve(body=True)

    def do_HEAD(self):
        self._serve(body=False)

    def _serve(self, body):
        path = self.path.partition("?")[0]
        name = "index.html" if path == "/" else path[1:]
        if not path.startswith("/") or name not in ASSETS:
            self.send_error(404)
            return
        try:
            content = (DOCS / name).read_bytes()
        except OSError:
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Content-Type", ASSETS[name])
        self.send_header("Content-Length", str(len(content)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        if body:
            self.wfile.write(content)


def start_server():
    # Keep the original origin where possible so the page can clear its old
    # browser cache. Never contact or shut down another running application.
    for port in range(8765, 8781):
        try:
            return ThreadingHTTPServer(("127.0.0.1", port), StaticHandler)
        except OSError:
            continue
    return ThreadingHTTPServer(("127.0.0.1", 0), StaticHandler)


def main():
    with start_server() as server:
        url = f"http://127.0.0.1:{server.server_port}/"
        print(f"Strive Analyzer · {url}\nAby zamknąć serwer, naciśnij Ctrl+C.")
        webbrowser.open(url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
