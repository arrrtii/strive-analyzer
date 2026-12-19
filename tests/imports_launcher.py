"""Run with python -B -m unittest discover -s tests -p imports_launcher.py"""

import io
import unittest
from unittest.mock import patch

import app


class FakeConnection:
    """Exercise the actual HTTP request handler without opening a listening port."""

    def __init__(self, request):
        self.input = io.BytesIO(request)
        self.output = io.BytesIO()

    def makefile(self, *args):
        return self.input

    def sendall(self, data):
        self.output.write(data)


def request(method, path):
    conn = FakeConnection(f"{method} {path} HTTP/1.1\r\nHost: localhost\r\n\r\n".encode())
    app.StaticHandler(conn, ("127.0.0.1", 9999), None)
    return conn.output.getvalue().split(b"\r\n\r\n", 1)


class StaticLauncherTests(unittest.TestCase):
    def test_assets_exist_and_wasm_has_browser_mime(self):
        for name, mime in app.ASSETS.items():
            headers, body = request("GET", "/" + name)
            self.assertIn(b"200 OK", headers)
            self.assertIn(f"Content-Type: {mime}".encode(), headers)
            self.assertEqual(body, (app.DOCS / name).read_bytes())
        self.assertEqual(app.ASSETS["vendor/sql.js/sql-wasm.wasm"], "application/wasm")
        self.assertEqual(request("GET", "/")[1], (app.DOCS / "index.html").read_bytes())
        self.assertEqual(request("HEAD", "/")[1], b"")

    def test_only_packaged_assets_are_served(self):
        for path in ["/api/raw", "/api/backups", "/fixture.db", "/strive_export.json"]:
            self.assertIn(b"404", request("GET", path)[0])
        for path in ["/api/parse-db", "/api/shutdown"]:
            self.assertIn(b"501", request("POST", path)[0])

    def test_conflicting_port_uses_next_loopback_port(self):
        server = object()
        with patch.object(app, "ThreadingHTTPServer", side_effect=[OSError(), server]) as bind:
            self.assertIs(app.start_server(), server)
            self.assertEqual([call.args[0] for call in bind.call_args_list],
                             [("127.0.0.1", 8765), ("127.0.0.1", 8766)])


if __name__ == "__main__":
    unittest.main()
