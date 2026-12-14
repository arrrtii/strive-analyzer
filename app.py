import json
import os
import sys
import tempfile
import threading
import urllib.request
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, unquote, urlparse

from strive_core import (
    BASE_DIR,
    ONEDRIVE_BACKUP_DIR,
    OUT_LLM_PATH,
    discover_backups,
    load_sqlite,
    load_strive_data,
)


DOCS_DIR = os.path.join(BASE_DIR, "docs")

MIME_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".md": "text/markdown; charset=utf-8",
    ".rules": "text/plain; charset=utf-8",
    ".svg": "image/svg+xml",
}


class LocalStriveHandler(BaseHTTPRequestHandler):
    """Serves the static GitHub Pages bundle locally plus OneDrive .db auto-loading."""

    server_version = "StriveLocal/2.0"

    def log_message(self, format, *args):
        pass

    def _send_json(self, payload, status=200):
        body = json.dumps(payload, ensure_ascii=False, default=str).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _serve_static(self, rel_path):
        docs_root = os.path.abspath(DOCS_DIR)
        clean = os.path.normpath(rel_path.lstrip("/\\"))
        target = os.path.abspath(os.path.join(docs_root, clean))
        try:
            inside = os.path.commonpath([docs_root, target]) == docs_root
        except ValueError:
            inside = False
        if not inside or not os.path.isfile(target):
            print(f"[404] {rel_path} -> {target}")
            self.send_error(404, "Not found")
            return
        ext = os.path.splitext(target)[1].lower()
        ctype = MIME_TYPES.get(ext, "application/octet-stream")
        with open(target, "rb") as f:
            data = f.read()
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def _read_body(self):
        length = int(self.headers.get("Content-Length", "0") or "0")
        return self.rfile.read(length) if length > 0 else b""

    def do_GET(self):
        parsed = urlparse(self.path)
        route = parsed.path

        if route == "/favicon.ico":
            self.send_response(204)
            self.end_headers()
            return

        if route == "/api/backups":
            self._send_json({
                "backups": discover_backups(),
                "onedrive_dir": ONEDRIVE_BACKUP_DIR,
                "out_llm_path": OUT_LLM_PATH,
            })
            return

        if route == "/api/raw":
            qs = parse_qs(parsed.query)
            req_path = unquote(qs["path"][0]) if "path" in qs and qs["path"] else None
            try:
                data, name, resolved = load_strive_data(req_path)
                self._send_json({"name": name, "path": resolved, "data": data})
            except Exception as exc:
                self._send_json({"error": str(exc)}, status=400)
            return

        rel = "index.html" if route in ("", "/") else route
        self._serve_static(rel)

    def do_POST(self):
        parsed = urlparse(self.path)
        route = parsed.path

        if route == "/api/parse-db":
            raw = self._read_body()
            tmp_path = None
            try:
                with tempfile.NamedTemporaryFile(suffix=".db", delete=False) as tf:
                    tf.write(raw)
                    tmp_path = tf.name
                data, _ = load_sqlite(tmp_path)
                self._send_json(data)
            except Exception as exc:
                self._send_json({"error": str(exc)}, status=400)
            finally:
                if tmp_path and os.path.exists(tmp_path):
                    try:
                        os.remove(tmp_path)
                    except OSError:
                        pass
            return

        if route == "/api/shutdown":
            self._send_json({"ok": True})
            threading.Thread(target=self.server.shutdown, daemon=True).start()
            return

        self.send_error(404, "Not found")


class ReusableHTTPServer(ThreadingHTTPServer):
    allow_reuse_address = True


def _stop_stale_server(port=8765):
    """Ask any previously launched Strive local server on the default port to shut down cleanly."""
    try:
        req = urllib.request.Request(f"http://127.0.0.1:{port}/api/shutdown", data=b"{}", method="POST")
        with urllib.request.urlopen(req, timeout=0.6):
            pass
        import time
        time.sleep(0.25)
    except Exception:
        pass


def start_server():
    _stop_stale_server(8765)
    for port in list(range(8765, 8781)) + [0]:
        try:
            return ReusableHTTPServer(("127.0.0.1", port), LocalStriveHandler)
        except OSError:
            continue
    raise RuntimeError("Nie udało się otworzyć lokalnego portu HTTP.")


def main():
    try:
        sys.stdout.reconfigure(encoding="utf-8")
    except Exception:
        pass

    httpd = start_server()
    port = httpd.server_address[1]
    url = f"http://127.0.0.1:{port}/"
    print("==============================================")
    print("  STRIVE LOG - LOKALNY SERWER TESTOWY")
    print(f"  Adres: {url}")
    print(f"  Katalog statyczny (GitHub Pages): {DOCS_DIR}")
    print(f"  Folder backupow OneDrive: {ONEDRIVE_BACKUP_DIR}")
    print("==============================================")

    threading.Timer(0.45, lambda: webbrowser.open(url)).start()
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
