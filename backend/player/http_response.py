"""HTTP response handling shared by the loopback player routes."""

from __future__ import annotations

import json
import mimetypes
import os
import re
import socketserver
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from .. import catalog
from .assets import ASSET_VERSION_PARAM, IMMUTABLE, REVALIDATE, WEB_ASSET, digest, export_file, read_asset
from .frame import SHELL_CONFIG

MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".mjs": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".wasm": "application/wasm",
    ".gb": "application/octet-stream",
    ".gbc": "application/octet-stream",
    ".png": "image/png",
    ".webp": "image/webp",
    ".map": "application/json; charset=utf-8",
    ".webm": "video/webm",
    ".mp4": "video/mp4",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
    ".ttf": "font/ttf",
    ".woff": "font/woff",
    ".woff2": "font/woff2",
    ".mp3": "audio/mpeg",
    ".ogg": "audio/ogg",
    ".wav": "audio/wav",
}


def _mime(path: Path) -> str:
    return MIME.get(path.suffix.lower()) or mimetypes.guess_type(path.name)[0] or "application/octet-stream"


class PlayerHTTPResponse(BaseHTTPRequestHandler):
    _body_unread = False

    def _headers(
        self, status: int, content_type: str, length: int | None, *, cache: str = "no-store", etag: str | None = None
    ) -> None:
        self.send_response(status)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", cache)
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cross-Origin-Resource-Policy", "cross-origin")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Content-Type", content_type)
        if length is not None:
            self.send_header("Content-Length", str(length))
        if etag is not None:
            self.send_header("ETag", etag)
        if self._body_unread:
            self.close_connection = True
            self.send_header("Connection", "close")
        self.end_headers()

    def _send(
        self, status: int, body: bytes, content_type: str, *, cache: str = "no-store", etag: str | None = None
    ) -> None:
        self._headers(status, content_type, len(body), cache=cache, etag=etag)
        if self.command != "HEAD":
            self.wfile.write(body)

    def _json(self, status: int, value) -> None:
        self._send(status, json.dumps(value).encode(), "application/json; charset=utf-8")

    def _text(self, status: int, text: str) -> None:
        self._send(status, text.encode(), "text/plain; charset=utf-8")

    def _asset(self, body: bytes, mime: str, *, expected: str | None = None, immutable: bool = False) -> None:
        sha = digest(body)
        if expected is not None and expected != sha:
            return self._text(404, "The player asset changed.")
        return self._verified_asset(body, mime, sha, immutable=immutable or expected is not None)

    def _verified_asset(self, body: bytes, mime: str, sha: str, *, immutable: bool = False) -> None:
        """Serve bytes whose SHA-256 the caller has already checked."""
        etag = f'"{sha}"'
        cache = IMMUTABLE if immutable else REVALIDATE
        validators = self.headers.get("If-None-Match", "").split(",")
        if any(value.strip().removeprefix("W/") in (etag, "*") for value in validators):
            return self._headers(304, mime, None, cache=cache, etag=etag)
        self._send(200, body, mime, cache=cache, etag=etag)

    def _asset_file(self, path: Path, expected: str | None = None) -> None:
        try:
            body = read_asset(path)
        except OSError:
            return self._text(404, "Not found.")
        if body is None:
            if expected is None or (path.suffix == ".wasm" and catalog.file_sha256(path) == expected):
                return self._file(path)
            return self._text(404, "The player asset changed.")
        return self._asset(body, _mime(path), expected=expected)

    def _web_file(self, web: Path, rel: str) -> None:
        """``rel`` of the player folder ``web`` (resolved): its scripts and styles under the version the frame page
        gave them, the rest as it is."""
        target = export_file(web, rel)
        if target is None:
            return self._text(404, "Not found.")
        if WEB_ASSET.fullmatch(rel):
            versions = parse_qs(urlsplit(self.path).query, keep_blank_values=True).get(ASSET_VERSION_PARAM, [])
            if versions and (len(versions) != 1 or not re.fullmatch(r"[a-f0-9]{64}", versions[0])):
                return self._text(404, "Not found.")
            return self._asset_file(target, versions[0] if versions else None)
        if rel in (SHELL_CONFIG, "js/binjgb.wasm") or target.suffix.lower() in (".gb", ".gbc"):
            return self._asset_file(target)
        return self._file(target)

    def _file(self, path: Path, content_type: str | None = None) -> None:
        try:
            stream = path.open("rb")
        except OSError:
            return self._text(404, "Not found.")
        with stream:
            self._stream(stream, content_type or _mime(path))

    def _stream(self, stream, content_type: str) -> None:
        remaining = os.fstat(stream.fileno()).st_size
        self._headers(200, content_type, remaining)
        if self.command == "HEAD":
            return
        while remaining:
            try:
                chunk = stream.read(min(remaining, 256 * 1024))
                if chunk:
                    self.wfile.write(chunk)
            except OSError:
                self.close_connection = True
                return
            if not chunk:
                self.close_connection = True
                return
            remaining -= len(chunk)


class LoopbackHTTPServer(ThreadingHTTPServer):
    """ThreadingHTTPServer without HTTPServer.server_bind's socket.getfqdn(host): a reverse DNS lookup of
    127.0.0.1 that took about 35 s on GitHub's Apple Silicon runners and can stall a Mac's first "show the game"."""

    def server_bind(self):
        socketserver.TCPServer.server_bind(self)
        self.server_name, self.server_port = self.server_address[:2]
