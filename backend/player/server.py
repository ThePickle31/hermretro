"""Loopback server that runs ModRetro's web player inside the Studio's sandboxed frame.

The engine's own preview server refuses framing and opaque origins on purpose, so it is not proxied: this assembles
the same page the way the engine does (``prepareAnnotations``). The frame's origin is opaque (``null``), so every
response allows any origin; the random path token is what keeps other pages out.
"""

from __future__ import annotations

import json
import logging
import re
import secrets
import socketserver
import threading
from contextlib import ExitStack, contextmanager
from dataclasses import dataclass
from http.server import ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

from .. import library
from ..system import paths
from . import skins
from .assets import (
    ANNOTATION_FILE,
    ANNOTATION_VERSION,
    annotation_snapshot,
    export_file,
)
from .capture_upload import (
    MAX_FORM,
    BodyReader,
    UploadBudget,
    UploadError,
    form_boundary,
    read_capture,
)
from .captures import (
    PREVIEW_CHANGED,
    CaptureChanged,
    CaptureRoot,
    capture_root,
    open_capture,
    pauses,
    publish_capture,
    staged_media,
)
from .guests import Guest, GuestRoutes, Guests
from .frame import (
    ANNOTATION_MOUNT,
    DEMO_ROM_PATH,
    SHELL_CONFIG,
    STALE_PLAYER,
    PlayerError,
    annotations_dir,
    build_for,
    demo_rom,
    demo_web_dir,
    device_colors,
    direct_build,
    frame_document,
    is_demo,
    shell_config,
    shell_rom_path,
)
from .http_response import MIME

logger = logging.getLogger(__name__)

MAX_JSON_BYTES = 64 * 1024
PEER_DISCONNECTED = (BrokenPipeError, ConnectionResetError, ConnectionAbortedError)
# Bind a frame to its installed ROM or direct build identity.
PINNED = re.compile(r"(rom|direct)-([0-9a-f]{64})(?:/(.*))?")


@dataclass(frozen=True)
class _Generation:
    root: CaptureRoot
    pin: tuple[str | None, str | None]
    rom_sha: str
    source_revision: str


class _LoopbackHTTPServer(ThreadingHTTPServer):
    """ThreadingHTTPServer without HTTPServer.server_bind's socket.getfqdn(host): a reverse DNS lookup of
    127.0.0.1 that took about 35 s on GitHub's Apple Silicon runners and can stall a Mac's first "show the game"."""

    def server_bind(self):
        socketserver.TCPServer.server_bind(self)
        self.server_name, self.server_port = self.server_address[:2]


class PlayerServer:
    def __init__(self, resolve, resolve_build=None):
        """``resolve(id) -> Path | None`` maps a game id to its project root."""
        self.resolve = resolve
        self.resolve_build = resolve_build or self._registered_build
        self.token = secrets.token_hex(32)
        self.generations: dict[str, dict[str, _Generation]] = {}
        self.uploads = UploadBudget()
        self.annotation_versions: dict[str, dict[str, bytes]] = {}
        self.guests = Guests()
        self.lock = threading.Lock()
        server = _LoopbackHTTPServer(("127.0.0.1", 0), _Handler)
        server.daemon_threads = True
        server.player = self  # type: ignore[attr-defined]
        self.httpd = server
        self.port = server.server_address[1]
        self.thread = threading.Thread(target=server.serve_forever, name="chromatic-studio-player", daemon=True)
        self.thread.start()

    @staticmethod
    def _registered_build(identifier: str) -> dict | None:
        entry = library.Registry(paths.library_dir()).get(identifier) or {}
        return entry.get("lastBuild")

    def base(self, identifier: str) -> str:
        return f"http://127.0.0.1:{self.port}/{self.token}/{identifier}/"

    def url(self, identifier: str, pin: str | None = None) -> str:
        """The frame's page; ``pin`` (a ROM's SHA-256) puts it, and everything it loads, under ``rom-<pin>/``, so the
        ROM it asks for is exactly that one (``frame.shell_build``)."""
        return self.base(identifier) + (f"rom-{pin}/" if pin else "") + "index.html"

    def direct_url(self, identifier: str, direct: dict) -> str:
        return self.base(identifier) + f'direct-{direct["identity"]}/index.html'

    def play_url(self, identifier: str, root: Path | None, *, direct: dict | None = None) -> str:
        """``url`` for what the game plays: pinned to its ROM when the shell plays it (``library.plays_in_shell``)."""
        if direct is not None:
            return self.direct_url(identifier, direct)
        if root is None or is_demo(identifier) or not library.plays_in_shell(root):
            return self.url(identifier)
        found = library.verified(root)
        return self.url(identifier, found["sha256"] if found else None)

    def guest_url(self, rom: bytes, colour: bool, title: str) -> dict:
        token, guest = self.guests.admit(rom, colour, title)
        return {"url": f"http://127.0.0.1:{self.port}/{token}/{guest.pin}/index.html", "romSha256": guest.sha256}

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


def get_server(resolve=None) -> PlayerServer:
    """The one server, started when there is none. ``resolve`` is the library's; without one (a guest's caller) a new
    server knows no game until the library asks for it."""
    global _server
    with _server_lock:
        if _server is None or not _server.thread.is_alive():
            _server = PlayerServer(resolve or (lambda _identifier: None))
        elif resolve is not None:
            _server.resolve = resolve
        return _server


def guest_url(rom: bytes, colour: bool, title: str = "") -> dict:
    """``{url, romSha256}``; raises ``PlayerError``."""
    return get_server().guest_url(rom, colour, title)


class _Handler(GuestRoutes):
    server_version = "ChromaticStudioPlayer"
    sys_version = ""
    protocol_version = "HTTP/1.1"
    disable_nagle_algorithm = True  # HTTP headers and body are separate writes on each keep-alive connection.
    pin: str | None = None  # the ROM a pinned frame was opened on (_route)
    direct_pin: str | None = None  # a native build's ROM and player settings
    raw_requestline: bytes | None = None  # http.server sets it on reading each request line

    def log_message(self, format, *args):  # keep the gateway log quiet; failures are logged explicitly
        pass

    def log_error(self, format, *args):
        # What http.server reports when it closes a connection without an answer (a read that timed out, a request
        # line it cannot use): a failure, so it is logged.
        logger.warning("hermretro player server: " + format, *args)

    def handle_one_request(self):
        first = self.raw_requestline is None
        try:
            super().handle_one_request()
        except PEER_DISCONNECTED:
            self.close_connection = True
            return
        if first and not self.raw_requestline:
            # Closed before sending anything: browsers open connections they never use, so only at debug level.
            logger.debug("hermretro player server: a connection from %s closed before its request", self.client_address)

    def _addressed(self) -> tuple[PlayerServer, list[str], Guest | None] | None:
        """(server, the path's segments, the guest its first one names) or None after refusing a request that is not
        for this machine."""
        player: PlayerServer = self.server.player  # type: ignore[attr-defined]
        host = (self.headers.get("Host") or "").rsplit(":", 1)[0]
        if host not in ("127.0.0.1", "localhost"):
            self._text(403, "Forbidden.")
            return None
        parts = urlsplit(self.path).path.split("/")
        return player, parts, player.guests.find(parts[1]) if len(parts) >= 4 else None

    def _relative(self, segments: list[str]) -> str | None:
        """The path under a game or a guest, or None after refusing one that steps out of it."""
        rel = unquote("/".join(segments))
        if "\\" in rel or "\0" in rel or any(seg in ("..", ".") for seg in rel.split("/")):
            self._text(400, "Bad path.")
            return None
        return rel

    def _route(self, player: PlayerServer, parts: list[str]):
        """(game id, project root, relative path) or None after answering."""
        if len(parts) < 4 or not secrets.compare_digest(parts[1], player.token):
            self._text(404, "Not found.")
            return None
        identifier = parts[2]
        root = capture_root(identifier, player.resolve)
        if root is None:
            self._text(404, "Unknown game.")
            return None
        rel = self._relative(parts[3:])
        if rel is None:
            return None
        self.pin = self.direct_pin = None
        pinned = PINNED.fullmatch(rel)
        if pinned:
            if pinned[1] == "direct":
                self.direct_pin = pinned[2]
            else:
                self.pin = pinned[2]
            rel = pinned[3] or ""
        return identifier, Path(root), rel

    def _direct(self, player: PlayerServer, identifier: str, root: Path, *, verify_sources=False) -> dict | None:
        if self.direct_pin is None:
            return None
        direct = (
            library.direct_player(
                root, player.resolve_build(identifier), pin=self.direct_pin, verify_sources=verify_sources
            )
            if not is_demo(identifier)
            else None
        )
        if direct is None:
            raise PlayerError(STALE_PLAYER)
        return direct

    def _direct_rom(self, root: Path, direct: dict) -> bytes:
        data = library.read_direct_rom(root, direct)
        if data is None:
            raise PlayerError(STALE_PLAYER)
        return data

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
            addressed = self._addressed()
            if addressed is None:
                return
            player, parts, guest = addressed
            if guest is not None:
                rel = self._relative(parts[3:])
                return None if rel is None else self._guest_get(player, guest, parts[2], rel)
            routed = self._route(player, parts)
            if routed is None:
                return
            identifier, root, rel = routed
            direct = self._direct(
                player,
                identifier,
                root,
                verify_sources=rel in ("", "index.html", SHELL_CONFIG) or rel.startswith("rom/"),
            )
            if rel in ("", "index.html"):
                return self._frame(player, root, identifier, direct)
            if rel.startswith(ANNOTATION_MOUNT + "/"):
                shell = direct is not None or is_demo(identifier)
                return self._annotation(
                    player,
                    rel[len(ANNOTATION_MOUNT) + 1 :],
                    lambda: demo_web_dir() if shell or library.plays_in_shell(root) else library.web_dir(root),
                )
            if rel == "codex-states":
                return self._json(200, {"states": []})
            if rel.startswith("codex-states/"):
                return self._text(404, "This saved moment is unavailable.")
            if rel.startswith("codex-captures/"):
                return self._capture_get(root, identifier, rel.split("/")[1:])
            if rel.startswith("codex-"):
                return self._text(404, "Not available in hermretro.")
            return self._export_file(root, rel, identifier, direct=direct)
        except PlayerError as error:
            self._text(409, str(error))
        except PEER_DISCONNECTED:
            self.close_connection = True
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

    def _body(self, length: int) -> bytes:
        with self._post_body(length) as reader:
            body = bytearray()
            while reader.remaining:
                body.extend(reader.read())
        return bytes(body)

    def _keep_save(self, identifier: str, length: int):
        asked = library.save_epoch()
        revision = parse_qs(urlsplit(self.path).query).get("revision", [""])[0]
        body = self._body(length)
        if not body:
            raise UploadError(400, "Expected the cartridge's RAM.")
        registry = library.Registry(paths.library_dir())
        try:
            kept = library.keep_battery_save(registry, identifier, body, revision, asked)
        except library.SaveChanged as error:
            return self._json(409, {"error": str(error)})
        return self._json(200, {"ok": True, "revision": kept})

    def do_POST(self):
        self._body_unread = True
        try:
            addressed = self._addressed()
            if addressed is None:
                return
            player, parts, guest = addressed
            if guest is not None:  # a guest takes nothing: answered with its body unread
                return self._text(404, "Not available in hermretro.")
            routed = self._route(player, parts)
            if routed is None:
                return
            identifier, root, rel = routed
            if rel == "codex-captures":
                return self._capture_post(player, identifier, self._post_length(MAX_FORM))
            if rel == "codex-save" and library.valid_id(identifier):
                return self._keep_save(identifier, self._post_length(library.MAX_SAVE_BYTES))
            if rel == "codex-device":
                body = self._body(self._post_length(MAX_JSON_BYTES))
                try:
                    request = json.loads(body or b"{}")
                except ValueError:
                    request = {}
                generation = request.get("generation") if isinstance(request, dict) else None
                direct = self._direct(player, identifier, root, verify_sources=True)
                if direct is not None:
                    self._direct_rom(root, direct)
                rom_sha = direct["romSha256"] if direct is not None else build_for(identifier, root)["romSha256"]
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
            self._json(409 if self.direct_pin else 400, {"error": str(error)})
        except PEER_DISCONNECTED:
            self.close_connection = True
        except Exception as error:
            logger.exception("hermretro player server failed on POST")
            self._json(500, {"error": f"{type(error).__name__}"})
        finally:
            self._body_unread = False

    def _frame(self, player: PlayerServer, root: Path, identifier: str, direct: dict | None):
        destination = CaptureRoot.inspect(root, identifier)
        if direct is not None:
            self._direct_rom(root, direct)
        build = direct_build(root, direct) if direct is not None else build_for(identifier, root)
        if self.pin and build["romSha256"] != self.pin:
            return self._text(409, STALE_PLAYER)
        # A HEAD response needs the document length without issuing a capture token.
        generation = "0" * 32
        if self.command != "HEAD":
            if destination != CaptureRoot.inspect(root, identifier):
                raise CaptureChanged(PREVIEW_CHANGED)
            generation = player.issue_generation(
                identifier,
                _Generation(destination, (self.pin, self.direct_pin), build["romSha256"], build["sourceRevision"]),
            )
        save = library.battery_save(library.Registry(paths.library_dir()), identifier)
        document = frame_document(build, generation, player.annotation_path(), save)
        return self._send(200, document, "text/html; charset=utf-8")

    def _export_file(self, root: Path, rel: str, identifier: str = "", *, direct: dict | None = None):
        if is_demo(identifier):
            if rel == DEMO_ROM_PATH:
                rom = demo_rom()
                return self._asset_file(rom) if rom else self._text(404, "Not found.")
            web = demo_web_dir().resolve()
        elif direct is not None:
            if rel == SHELL_CONFIG:
                self._direct_rom(root, direct)
                return self._asset(json.dumps(direct["config"]).encode(), MIME[".json"])
            if rel == direct["config"]["rom"]:
                return self._verified_asset(self._direct_rom(root, direct), MIME[".gbc"], direct["romSha256"])
            web = demo_web_dir().resolve()
        elif library.plays_in_shell(root):
            if rel == SHELL_CONFIG or rel.startswith("rom/"):
                return self._shell_rom(root, rel)
            web = demo_web_dir().resolve()
        else:
            web = library.web_dir(root).resolve()
        return self._web_file(web, rel)

    def _shell_rom(self, root: Path, rel: str):
        """A shell-played game's ``gbstudio.json`` and ROM: the bytes ``library.verified`` read and hashed, and only
        while they are the ROM the frame was opened on (its pin); 409 when the game changed since."""
        found = library.verified(root)
        if found is None or (self.pin and found["sha256"] != self.pin):
            return self._text(409, STALE_PLAYER)
        path = shell_rom_path(found["relative"])
        if rel == SHELL_CONFIG:
            return self._asset(shell_config(found["relative"]), MIME[".json"])
        if rel != path:
            return self._text(404, "Not found.")
        return self._asset(found["bytes"], MIME[".gbc"])

    def _annotation(self, player: PlayerServer, name: str, web):
        """A file of the annotation mount: the engine's player modules, a skin, or the runtime of the player folder
        ``web()`` names."""
        if re.fullmatch(r"binjgb-[a-f0-9]{64}\.wasm", name):
            wasm = export_file(web().resolve(), "js/binjgb.wasm")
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
        cid, part = rest
        with ExitStack() as files:
            try:
                name, stream, mime = files.enter_context(
                    open_capture(root, identifier, cid, metadata=part == "metadata")
                )
            except OSError:
                return self._text(404, "This capture is unavailable.")
            if stream is None:
                return self._json(200, {"id": cid, "media": name})
            return self._stream(stream, mime)

    def _capture_post(self, player: PlayerServer, identifier: str, length: int):
        asked = pauses()
        token = self.headers.get("x-codex-preview-capture", "")
        generation = player.generation(identifier, token)
        if generation is None or generation.pin != (self.pin, self.direct_pin):
            raise CaptureChanged(PREVIEW_CHANGED)
        types = self.headers.get_all("Content-Type", [])
        if len(types) != 1:
            raise UploadError(400, "Expected a multipart form.")
        boundary = form_boundary(types[0])

        def recheck(previous=None):
            current = capture_root(identifier, player.resolve)
            if (
                player.generation(identifier, token) != generation
                or current is None
                or CaptureRoot.inspect(current, identifier) != generation.root
            ):
                raise CaptureChanged(PREVIEW_CHANGED)
            try:
                root = Path(current)
                direct = self._direct(player, identifier, root, verify_sources=True)
                if direct is not None:
                    self._direct_rom(root, direct)
                build = (
                    direct_build(root, direct) if direct is not None else build_for(identifier, root, previous=previous)
                )
            except (PlayerError, OSError) as error:
                raise CaptureChanged(PREVIEW_CHANGED) from error
            if (build["romSha256"], build["sourceRevision"]) != (generation.rom_sha, generation.source_revision):
                raise CaptureChanged(PREVIEW_CHANGED)
            return build

        with player.uploads.take(length) as shrink:
            checked = recheck()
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
                    recheck=lambda: recheck(checked),
                    reserve_bytes=player.uploads.extra,
                )
        return self._json(200, receipt)
