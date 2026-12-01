"""Loopback server that runs ModRetro's real web player inside the Studio's sandboxed frame.

The engine's own preview server refuses framing and opaque origins on purpose, so the Studio does
not proxy it. It assembles the same page the way the engine does (``dist/server.js``
``prepareAnnotations``): the game's GB Studio web export, the engine's player modules
(``src/web-annotations``), its device artwork and the engine's bootstrap, plus a small frame shim
(storage, the host annotation API, page commands). The frame's origin is opaque (``null``), so every
response allows any origin; the random path token is what keeps other pages out.

Stdlib only and no Hermes imports. One server per gateway process, started on first use.
"""

from __future__ import annotations

import json
import logging
import mimetypes
import os
import re
import secrets
import socketserver
import threading
from contextlib import contextmanager
from dataclasses import dataclass
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

from .. import library
from . import skins
from .assets import (
    ANNOTATION_FILE,
    ANNOTATION_VERSION,
    ASSET_VERSION_PARAM,
    IMMUTABLE,
    REVALIDATE,
    WEB_ASSET,
    annotation_snapshot,
    digest,
    export_file,
    read_asset,
)
from .capture_upload import MAX_FORM, BodyReader, UploadBudget, UploadError, form_boundary, read_capture
from .captures import (
    MEDIA_EXTENSIONS,
    PREVIEW_CHANGED,
    CaptureChanged,
    CaptureRoot,
    capture_root,
    find_capture,
    pauses,
    publish_capture,
    staged_media,
)
from .frame import (
    ANNOTATION_MOUNT,
    DEMO_ROM_PATH,
    SHELL_CONFIG,
    PlayerError,
    annotations_dir,
    build_for,
    demo_rom,
    demo_web_dir,
    frame_document,
    is_demo,
    shell_config,
    shell_rom_path,
    device_colors,
)

logger = logging.getLogger(__name__)

MAX_JSON_BYTES = 64 * 1024
# A frame bound to one ROM: ``rom-<SHA-256>/`` before its own paths.
PINNED = re.compile(r"rom-([0-9a-f]{64})(?:/(.*))?")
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


@dataclass(frozen=True)
class _Generation:
    root: CaptureRoot
    pin: str | None
    rom_sha: str
    source_revision: str


# -- the server ---------------------------------------------------------------------------


class _LoopbackHTTPServer(ThreadingHTTPServer):
    """ThreadingHTTPServer without HTTPServer.server_bind's socket.getfqdn(host): a reverse DNS lookup of
    127.0.0.1 that took about 35 s on GitHub's Apple Silicon runners and can stall a Mac's first "show the game"."""

    def server_bind(self):
        socketserver.TCPServer.server_bind(self)
        self.server_name, self.server_port = self.server_address[:2]


class PlayerServer:
    def __init__(self, resolve):
        """``resolve(id) -> Path | None`` maps a game id to its project root."""
        self.resolve = resolve
        self.token = secrets.token_hex(32)
        self.generations: dict[str, dict[str, _Generation]] = {}
        self.uploads = UploadBudget()
        self.annotation_versions: dict[str, dict[str, bytes]] = {}
        self.lock = threading.Lock()
        server = _LoopbackHTTPServer(("127.0.0.1", 0), _Handler)
        server.daemon_threads = True
        server.player = self  # type: ignore[attr-defined]
        self.httpd = server
        self.port = server.server_address[1]
        self.thread = threading.Thread(target=server.serve_forever, name="chromatic-studio-player", daemon=True)
        self.thread.start()

    def base(self, identifier: str) -> str:
        return f"http://127.0.0.1:{self.port}/{self.token}/{identifier}/"

    def url(self, identifier: str, pin: str | None = None) -> str:
        """The frame's page; ``pin`` (a ROM's SHA-256) puts it, and everything it loads, under ``rom-<pin>/``, so the
        ROM it asks for is exactly that one (``frame.shell_build``)."""
        return self.base(identifier) + (f"rom-{pin}/" if pin else "") + "index.html"

    def play_url(self, identifier: str, root: Path | None) -> str:
        """``url`` for what the game plays: pinned to its ROM when the shell plays it (``library.plays_in_shell``)."""
        if root is None or is_demo(identifier) or not library.plays_in_shell(root):
            return self.url(identifier)
        found = library.verified(root)
        return self.url(identifier, found["sha256"] if found else None)

    def capture_url(self, identifier: str, cid: str) -> str:
        return self.base(identifier) + f"codex-captures/{cid}/media"

    def issue_generation(self, identifier: str, generation: _Generation) -> str:
        token = secrets.token_hex(16)
        with self.lock:
            issued = self.generations.setdefault(identifier, {})
            if len(issued) == 32:
                del issued[next(iter(issued))]
            issued[token] = generation
        return token

    def generation(self, identifier: str, token: str) -> _Generation | None:
        with self.lock:
            return self.generations.get(identifier, {}).get(token)

    def annotation_path(self) -> str:
        directory = annotations_dir()
        version, files = annotation_snapshot(directory, device_colors(directory / "device-colors.js"))
        with self.lock:
            self.annotation_versions.pop(version, None)
            self.annotation_versions[version] = files
            if len(self.annotation_versions) > 8:
                del self.annotation_versions[next(iter(self.annotation_versions))]
        return f"{ANNOTATION_MOUNT}/v-{version}"

    def annotation_asset(self, version: str, name: str) -> bytes | None:
        with self.lock:
            return self.annotation_versions.get(version, {}).get(name)

    def close(self) -> None:
        self.httpd.shutdown()
        self.httpd.server_close()


_server: PlayerServer | None = None
_server_lock = threading.Lock()


def get_server(resolve) -> PlayerServer:
    global _server
    with _server_lock:
        if _server is None or not _server.thread.is_alive():
            _server = PlayerServer(resolve)
        else:
            _server.resolve = resolve
        return _server


class _Handler(BaseHTTPRequestHandler):
    server_version = "ChromaticStudioPlayer"
    sys_version = ""
    protocol_version = "HTTP/1.1"
    disable_nagle_algorithm = True  # HTTP headers and body are separate writes on each keep-alive connection.
    pin: str | None = None  # the ROM a pinned frame was opened on (_route)
    _body_unread = False
    raw_requestline: bytes | None = None  # http.server sets it on reading each request line

    def log_message(self, format, *args):  # noqa: A002 - base class name  # keep the gateway log quiet; failures are logged explicitly
        pass

    def log_error(self, format, *args):  # noqa: A002 - base class name
        # What http.server reports when it closes a connection without an answer (a read that timed out, a request
        # line it cannot use): a failure, so it is logged.
        logger.warning("hermretro player server: " + format, *args)

    def handle_one_request(self):
        first = self.raw_requestline is None
        super().handle_one_request()
        if first and not self.raw_requestline:
            # Closed before sending anything: browsers open connections they never use, so only at debug level.
            logger.debug("hermretro player server: a connection from %s closed before its request", self.client_address)

    # -- responses ---------------------------------------------------------------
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
        etag = f'"{sha}"'
        cache = IMMUTABLE if immutable or expected is not None else REVALIDATE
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
            if expected is None or (path.suffix == ".wasm" and library.file_sha256(path) == expected):
                return self._file(path)
            return self._text(404, "The player asset changed.")
        return self._asset(body, _mime(path), expected=expected)

    def _file(self, path: Path, content_type: str | None = None) -> None:
        try:
            stream = path.open("rb")
        except OSError:
            return self._text(404, "Not found.")
        with stream:
            remaining = os.fstat(stream.fileno()).st_size
            self._headers(200, content_type or _mime(path), remaining)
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

    # -- routing -----------------------------------------------------------------
    def _route(self):
        """(server, game id, project root, relative path) or None after answering."""
        player: PlayerServer = self.server.player  # type: ignore[attr-defined]
        host = (self.headers.get("Host") or "").rsplit(":", 1)[0]
        if host not in ("127.0.0.1", "localhost"):
            self._text(403, "Forbidden.")
            return None
        parts = urlsplit(self.path).path.split("/")
        if len(parts) < 4 or not secrets.compare_digest(parts[1], player.token):
            self._text(404, "Not found.")
            return None
        identifier = parts[2]
        root = capture_root(identifier, player.resolve)
        if root is None:
            self._text(404, "Unknown game.")
            return None
        rel = unquote("/".join(parts[3:]))
        if "\\" in rel or "\0" in rel or any(seg in ("..", ".") for seg in rel.split("/")):
            self._text(400, "Bad path.")
            return None
        pinned = PINNED.fullmatch(rel)  # a frame bound to one ROM (PlayerServer.url's pin)
        self.pin, rel = (pinned.group(1), pinned.group(2) or "") if pinned else (None, rel)
        return player, identifier, Path(root), rel

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, HEAD, POST, OPTIONS")
        requested = self.headers.get("Access-Control-Request-Headers")
        self.send_header("Access-Control-Allow-Headers", requested if requested and len(requested) < 1024 else "*")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Access-Control-Max-Age", "600")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        try:
            routed = self._route()
            if routed is None:
                return
            player, identifier, root, rel = routed
            if rel in ("", "index.html"):
                return self._frame(player, root, identifier)
            if rel.startswith(ANNOTATION_MOUNT + "/"):
                return self._annotation(player, root, rel[len(ANNOTATION_MOUNT) + 1 :], identifier)
            if rel == "codex-states":
                return self._json(200, {"states": []})
            if rel.startswith("codex-states/"):
                return self._text(404, "This saved moment is unavailable.")
            if rel.startswith("codex-captures/"):
                return self._capture_get(root, identifier, rel.split("/")[1:])
            if rel.startswith("codex-"):
                return self._text(404, "Not available in hermretro.")
            return self._export_file(root, rel, identifier)
        except PlayerError as error:
            self._text(409, str(error))
        except Exception as error:  # never let the gateway thread die on a bad request
            logger.exception("hermretro player server failed on GET")
            self._text(500, f"{type(error).__name__}")

    def handle_expect_100(self):
        # Check the capture's route, pins and limits before inviting the client to send the body.
        return True if self.command == "POST" else super().handle_expect_100()

    @contextmanager
    def _post_body(self, length: int):
        if length and self.request_version >= "HTTP/1.1" and self.headers.get("Expect", "").lower() == "100-continue":
            self.send_response_only(100)
            self.end_headers()
        timeout = self.connection.gettimeout()
        reader = BodyReader(self.rfile, length, self.connection.settimeout)
        try:
            yield reader
        finally:
            self.connection.settimeout(timeout)
            self._body_unread = bool(reader.remaining)

    def _post_length(self, limit: int) -> int:
        lengths = self.headers.get_all("Content-Length", [])
        if self.headers.get("Transfer-Encoding") is not None or len(lengths) != 1:
            raise UploadError(400, "Expected a single Content-Length.")
        if not re.fullmatch(r"[0-9]+", lengths[0]):
            raise UploadError(400, "Invalid Content-Length.")
        length = lengths[0].lstrip("0") or "0"
        if len(length) > len(str(limit)) or int(length) > limit:
            raise UploadError(413, "Too large.")
        count = int(length)
        self._body_unread = bool(count)
        return count

    def do_POST(self):
        self._body_unread = True
        try:
            routed = self._route()
            if routed is None:
                return
            player, identifier, root, rel = routed
            if rel == "codex-captures":
                return self._capture_post(player, identifier, self._post_length(MAX_FORM))
            if rel == "codex-device":
                with self._post_body(self._post_length(MAX_JSON_BYTES)) as reader:
                    body = bytearray()
                    while reader.remaining:
                        body.extend(reader.read())
                try:
                    request = json.loads(body or b"{}")
                except ValueError:
                    request = {}
                generation = request.get("generation") if isinstance(request, dict) else None
                rom_sha = build_for(identifier, root)["romSha256"]
                # Installing from inside the player stays off: the Studio's own Install on Chromatic is a page
                # button with hermretro's own confirm dialog (device_install). Nothing is proxied to a device.
                return self._json(
                    200,
                    {
                        "generation": generation,
                        "devices": [],
                        "rom": {"sha256": rom_sha},
                        "available": False,
                        "blocked": False,
                        "detecting": False,
                    },
                )
            return self._text(404, "Not available in hermretro.")
        except UploadError as error:
            self._json(error.status, {"error": str(error)})
        except CaptureChanged as error:
            self._json(409, {"error": str(error)})
        except PlayerError as error:
            self._json(400, {"error": str(error)})
        except (BrokenPipeError, ConnectionResetError):
            self.close_connection = True
        except Exception as error:
            logger.exception("hermretro player server failed on POST")
            self._json(500, {"error": f"{type(error).__name__}"})
        finally:
            self._body_unread = False

    # -- handlers ------------------------------------------------------------------
    def _frame(self, player: PlayerServer, root: Path, identifier: str):
        destination = CaptureRoot.inspect(root, identifier)
        build = build_for(identifier, root)
        if self.pin and build["romSha256"] != self.pin:
            return self._text(409, "The game changed since it was opened. Press Play again.")
        # A HEAD response needs the document length without issuing a capture token.
        generation = "0" * 32
        if self.command != "HEAD":
            if destination != CaptureRoot.inspect(root, identifier):
                raise CaptureChanged(PREVIEW_CHANGED)
            generation = player.issue_generation(
                identifier, _Generation(destination, self.pin, build["romSha256"], build["sourceRevision"])
            )
        document = frame_document(build, generation, player.annotation_path())
        return self._send(200, document, "text/html; charset=utf-8")

    def _export_file(self, root: Path, rel: str, identifier: str = ""):
        if is_demo(identifier):
            if rel == DEMO_ROM_PATH:
                rom = demo_rom()
                return self._asset_file(rom) if rom else self._text(404, "Not found.")
            web = demo_web_dir().resolve()
        elif library.plays_in_shell(root):
            if rel == SHELL_CONFIG or rel.startswith("rom/"):
                return self._shell_rom(root, rel)
            web = demo_web_dir().resolve()
        else:
            web = library.web_dir(root).resolve()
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

    def _shell_rom(self, root: Path, rel: str):
        """A shell-played game's ``gbstudio.json`` and ROM: the bytes ``library.verified`` read and hashed, and only
        while they are the ROM the frame was opened on (its pin); 409 when the game changed since."""
        found = library.verified(root)
        if found is None or (self.pin and found["sha256"] != self.pin):
            return self._text(409, "The game changed since it was opened. Press Play again.")
        path = shell_rom_path(found["relative"])
        if rel == SHELL_CONFIG:
            return self._asset(shell_config(found["relative"]), MIME[".json"])
        if rel != path:
            return self._text(404, "Not found.")
        return self._asset(found["bytes"], MIME[".gbc"])

    def _annotation(self, player: PlayerServer, root: Path, name: str, identifier: str):
        if re.fullmatch(r"binjgb-[a-f0-9]{64}\.wasm", name):
            shell = is_demo(identifier) or library.plays_in_shell(root)
            web = (demo_web_dir() if shell else library.web_dir(root)).resolve()
            wasm = export_file(web, "js/binjgb.wasm")
            return self._asset_file(wasm, name[7:71]) if wasm else self._text(404, "Not found.")
        versioned = ANNOTATION_VERSION.fullmatch(name)
        version, name = versioned.groups() if versioned else (None, name)
        if re.fullmatch(r"chromatic-[a-z0-9-]+\.(?:webp|png)", name):
            skin = skins.image_for(name.removeprefix("chromatic-").rsplit(".", 1)[0])
            return self._asset_file(skin) if skin is not None else self._text(404, "Not found.")
        if ANNOTATION_FILE.fullmatch(name):
            mime = MIME[Path(name).suffix]
            if version:
                body = player.annotation_asset(version, name)
                return self._asset(body, mime, immutable=True) if body is not None else self._text(404, "Not found.")
            source = annotations_dir() / name
            if not source.is_file():
                return self._text(404, "Not found.")
            if name == "device-colors.js":
                body = device_colors(source)
                return self._asset(body, mime) if body is not None else self._text(404, "Not found.")
            return self._asset_file(source)
        return self._text(404, "Not found.")

    def _capture_get(self, root: Path, identifier: str, rest: list[str]):
        if len(rest) != 2 or rest[1] not in ("media", "metadata"):
            return self._text(404, "Not found.")
        path = find_capture(root, identifier, rest[0])
        if path is None:
            return self._text(404, "This capture is unavailable.")
        if rest[1] == "media":
            return self._file(path, MEDIA_EXTENSIONS[path.suffix.lower()])
        sidecar = path.with_name(path.name + ".json")
        if sidecar.is_file():
            return self._file(sidecar, "application/json; charset=utf-8")
        return self._json(200, {"id": rest[0], "media": path.name})

    def _capture_post(self, player: PlayerServer, identifier: str, length: int):
        asked = pauses()
        token = self.headers.get("x-codex-preview-capture", "")
        generation = player.generation(identifier, token)
        if generation is None or generation.pin != self.pin:
            raise CaptureChanged(PREVIEW_CHANGED)
        types = self.headers.get_all("Content-Type", [])
        if len(types) != 1:
            raise UploadError(400, "Expected a multipart form.")
        boundary = form_boundary(types[0])

        def recheck():
            current = capture_root(identifier, player.resolve)
            if (
                player.generation(identifier, token) != generation
                or current is None
                or CaptureRoot.inspect(current, identifier) != generation.root
            ):
                raise CaptureChanged(PREVIEW_CHANGED)
            try:
                build = build_for(identifier, Path(current))
            except (PlayerError, OSError) as error:
                raise CaptureChanged(PREVIEW_CHANGED) from error
            if (build["romSha256"], build["sourceRevision"]) != (generation.rom_sha, generation.source_revision):
                raise CaptureChanged(PREVIEW_CHANGED)

        with player.uploads.take(length) as shrink:
            recheck()
            with staged_media(asked) as media:
                with self._post_body(length) as reader:
                    kind, media_type, metadata = read_capture(reader, boundary, media)
                shrink(media.size)
                receipt = publish_capture(
                    generation.root,
                    identifier,
                    media,
                    kind,
                    media_type,
                    metadata,
                    asked,
                    extra={"romSha256": generation.rom_sha, "sourceRevision": generation.source_revision},
                    recheck=recheck,
                    reserve_bytes=player.uploads.extra,
                )
        return self._json(200, receipt)
