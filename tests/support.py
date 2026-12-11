"""Shared test helpers, imported as ``from tests.support import ...``: tests/ on sys.path would make tests/backend
shadow the real backend package."""

import hashlib
import json
import os
import secrets
import shutil
import tempfile
import time
from contextlib import ExitStack, contextmanager
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

from backend.hermes import api as hermes_api
from backend.hermes import host as hermes_host
from backend.library import direct_play, freshness
from backend.system import paths


# Set in a developer's shell, these would win over HERMRETRO_HOME.
FOLDER_OVERRIDES = ("HERMRETRO_LIBRARY_DIR", "HERMRETRO_RUNTIME_DIR", "HERMRETRO_GAMES_DIR")


def isolated_home(test) -> SimpleNamespace:
    """Its own hermretro home and Hermes plugin data folder for ``test``, in one temp folder: ``HERMRETRO_HOME`` alone
    does not move the plugin data folder."""
    return test.enterContext(home_isolation())


@contextmanager
def home_isolation():
    """``isolated_home`` for code that is not a test case."""
    with tempfile.TemporaryDirectory() as tmp:
        base = Path(tmp).resolve()
        home, data = base / "hermretro", base / "profile" / "plugin-data" / "hermretro"
        data.mkdir(parents=True)
        # Short enough for the broker socket however deep the temp base is; an inherited one would win.
        runtime = tempfile.mkdtemp(prefix="hrt-", dir="/tmp")
        environ = {key: value for key, value in os.environ.items() if key not in FOLDER_OVERRIDES}
        # A delete a test runs on Linux goes to its own home trash (backend/system/trash.py).
        environ.update(HERMRETRO_HOME=str(home), HERMRETRO_RUNTIME_DIR=runtime, XDG_DATA_HOME=str(base / "data"))
        try:
            with mock.patch.dict(os.environ, environ, clear=True), throwaway_profile(base):
                yield SimpleNamespace(base=base, home=home, data=data, runtime=Path(runtime))
        finally:
            shutil.rmtree(runtime, ignore_errors=True)


def throwaway_profile(base: Path):
    """The plugin data folder inside ``base``; its profile home ``base/profile`` holds the session database, so
    session lookups read nothing real either. Hermes itself need not be importable."""
    data = Path(base) / "profile" / "plugin-data" / "hermretro"
    return mock.patch.object(hermes_host, "_data_dir", lambda: data)


def fake_profile_config(test, api=hermes_api) -> list[tuple[str, object]]:
    """Hermes's profile config reads and one-key writes, for the rest of ``test``: config.yaml is JSON here (YAML
    reads it the same) and, as in Hermes, a write goes through a link to its target and None removes the key."""
    written = []

    def read(home):
        try:
            return json.loads((home / "config.yaml").read_text())
        except FileNotFoundError:
            return {}

    def write_key(home, key, value):
        written.append((key, value))
        config = section = read(home)
        *parents, last = key.split(".")
        for name in parents:
            if not isinstance(section.get(name), dict):
                section[name] = {}
            section = section[name]
        if value is None:
            section.pop(last, None)
        else:
            section[last] = value
        (home / "config.yaml").write_text(json.dumps(config))

    for name, effect in (("read_profile_config", read), ("write_profile_config_key", write_key)):
        patch = mock.patch.object(api, name, side_effect=effect)
        patch.start()
        test.addCleanup(patch.stop)
    return written


@contextmanager
def throwaway_deps(base: Path):
    """The downloads are fixed at import, so ``HERMRETRO_HOME`` does not move them."""
    cache = Path(base) / ".cache"
    with ExitStack() as stack:
        stack.enter_context(mock.patch.object(paths, "DEPS_ROOT", cache))
        stack.enter_context(mock.patch.object(paths, "PREPARED_ENGINE", cache / f"engine-{paths.ENGINE_IDENTITY}"))
        stack.enter_context(
            mock.patch.object(paths, "DEVICE_CLI_RECEIPT", cache / f"device-cli-{paths.ENGINE_IDENTITY}.json")
        )
        stack.enter_context(mock.patch.object(paths, "setup_root", lambda: cache / "toolchain"))
        yield cache


class FakeBrokerClient:
    """A connected broker client (``backend/broker/client.py``): it records what it is sent and answers ``answer``
    (a dict, or a function given what was sent)."""

    hello = {"pid": -1}  # the broker's handshake; -1 is no real process

    def __init__(self, answer=None):
        self.answer, self.asked, self.calls = answer, [], []

    def __enter__(self):
        return self

    def __exit__(self, *_exc):
        return False

    def _reply(self, *sent, **options):
        return self.answer(*sent, **options) if callable(self.answer) else self.answer

    def request(self, message):
        self.asked.append(message)
        return self._reply(message)

    def call(self, *args, **options):
        self.calls.append(args)
        return self._reply(*args, **options)


def registered_hook(name: str, ctx=None):
    """The callback the plugin registers for the Hermes hook ``name``: one feature's, or the chain of every
    feature that hooks it (backend/hermes/declare.py), built from the ``backend`` modules tests patch."""
    from backend.features import FEATURES
    from backend.hermes import declare

    return declare.collect("backend", FEATURES).hook(name, ctx)


def encode_png(width, height, pixel):
    import struct
    import zlib

    def chunk(kind, body):
        return struct.pack(">I", len(body)) + kind + body + struct.pack(">I", zlib.crc32(kind + body))

    rows = b"".join(b"\0" + bytes(value for x in range(width) for value in pixel(x, y)) for y in range(height))
    return (
        b"\x89PNG\r\n\x1a\n"
        + chunk(b"IHDR", struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0))
        + chunk(b"IDAT", zlib.compress(rows))
        + chunk(b"IEND", b"")
    )


COVER = encode_png(
    160,
    144,
    lambda x, y: ((40, 120, 60, 255), (230, 160, 60, 255), (60, 90, 200, 255), (250, 250, 240, 255))[
        (x // 40 + y // 36) % 4
    ],
)


def complete_card(root: Path) -> None:
    (root / "cover.png").write_bytes(COVER)
    (root / "game.json").write_text(
        json.dumps(
            {
                "version": 1,
                "title": "Space Game",
                "tagline": "Fly a tiny ship through a meteor field.",
                "description": "Dodge meteors, grab fuel cells and reach the space station before your tank runs dry.",
                "genres": ["Arcade"],
                "cover": "cover.png",
            }
        )
    )


TILE = encode_png(8, 8, lambda x, y: (40, 120, 60, 255) if (x + y) % 2 else (250, 250, 240, 255))


def add_images(root: Path, count: int, folder: str = "sprites", prefix: str = "image") -> list[Path]:
    """No ``.gbsres`` sidecar, so each is named by its file stem."""
    where = root / "assets" / folder
    where.mkdir(parents=True, exist_ok=True)
    images = [where / f"{prefix}{index:03d}.png" for index in range(count)]
    for image in images:
        image.write_bytes(TILE)
    return images


def write_web_manifest(web_dir: Path, rom: str = "rom/game.gbc") -> None:
    """The engine's record of a web export it made, so ``games.engine_made_export`` takes the folder as the engine's."""
    files = [
        {"path": relative, "sha256": hashlib.sha256((web_dir / relative).read_bytes()).hexdigest()}
        for relative in ("index.html", rom)
    ]
    manifest = {"version": 1, "builder": "gb-studio-cli", "indexPath": "index.html", "romPath": rom, "files": files}
    (web_dir / ".codex-web-build.json").write_text(json.dumps(manifest))


def make_project(base: Path, name="Space Game", web=True, built=True, card=True) -> Path:
    root = base / name.lower().replace(" ", "-")
    (root / "project").mkdir(parents=True)
    (root / f"{root.name}.gbsproj").write_text(json.dumps({"_resourceType": "project", "name": name}))
    (root / "project" / "scene.gbsres").write_text("{}")
    if built:
        (root / "build").mkdir()
        (root / "build" / "game.gbc").write_bytes(b"\1" * 512)
    if web:
        web_dir = root / "build" / "web"
        (web_dir / "js").mkdir(parents=True)
        (web_dir / "rom").mkdir()
        (web_dir / "rom" / "game.gbc").write_bytes(b"\1" * 512)
        (web_dir / "js" / "binjgb.wasm").write_bytes(b"\0asm-test")
        (web_dir / "index.html").write_text("<html><head></head><body></body></html>")
        (web_dir / "gbstudio.json").write_text(json.dumps({"rom": "rom/game.gbc", "project": {"name": name}}))
        write_web_manifest(web_dir)
    if card:
        complete_card(root)
    old = time.time() - 600
    for path in root.rglob("*"):
        os.utime(path, (old, old))
    for rom in root.glob("build/**/*.gb*"):
        os.utime(rom, (old + 300, old + 300))
    return root


C_DESCRIPTOR = {"name": "Dot Run", "author": "", "colorMode": "gbc-only", "saveKiB": 0}


def make_c_game(base: Path, name="Dot Run", built=True) -> Path:
    """A game written in C as ``project_create``'s template ``c`` makes it; ``built``, with the ROM and symbols its
    build writes (a C game has no web export)."""
    root = base / name.lower().replace(" ", "-")
    (root / "src").mkdir(parents=True)
    (root / "gbdk.json").write_text(json.dumps({**C_DESCRIPTOR, "name": name}))
    (root / "src" / "main.c").write_text("void main(void) {}\n")
    if built:
        (root / "build" / "game.gbc.debug").mkdir(parents=True)
        (root / "build" / "game.gbc").write_bytes(make_rom())
        (root / "build" / "game.gbc.debug" / "game.noi").write_text("DEF _x 0xC000\n")
    return root


def recorded_build(root: Path, **fields) -> dict:
    """``lastBuild`` as the broker writes it."""
    rom = root / "build" / "game.gbc"
    return {
        "t": rom.stat().st_mtime,
        "ok": True,
        "rom": str(rom),
        "sha256": hashlib.sha256(rom.read_bytes()).hexdigest(),
        "sources": freshness.source_digest(root),
        "error": None,
        **fields,
    }


def record_build(root: Path, **fields) -> dict:
    return hermes_host._registry().upsert(str(root), build=recorded_build(root, **fields))


def direct_receipt(root: Path) -> dict:
    descriptor = next(root.glob("*.gbsproj")).name
    rom_path = "build/game.gbc"
    return {
        "profile": direct_play.PROFILE,
        "cliSha256": direct_play.CLI_SHA256,
        "sourceRevision": direct_play.source_revision(root, descriptor),
        "descriptor": descriptor,
        "romPath": rom_path,
        "romSha256": hashlib.sha256((root / rom_path).read_bytes()).hexdigest(),
        "config": {
            "version": 1,
            "rom": "rom/bolt.gbc",
            "project": {"name": "Bolt & </title><script>", "author": 'A & "<tag>"'},
            "colorCorrection": "none",
            "customControls": {button: ["u"] if button == "a" else [] for button in direct_play.CONTROLS},
        },
        "background": "123456",
    }


def make_library_game(
    home: SimpleNamespace,
    name: str = "Game",
    *,
    built: bool = True,
    web: bool = True,
    card: bool = True,
    chat: str | None = None,
    recorded: bool = True,
    c: bool = False,
) -> tuple[str, Path]:
    """``chat`` binds the game to that conversation: a game's tools act on it only from its own conversation. ``c``
    makes a game written in C (``make_c_game``)."""
    for folder in (paths.library_dir(), paths.games_dir()):
        assert Path(folder).is_relative_to(home.base), f"call isolated_home(self) first, unpatched: {folder}"
    games = paths.games_dir(create=True)
    root = make_c_game(games, name, built=built) if c else make_project(games, name, web=web, built=built, card=card)
    entry = hermes_host._registry().upsert(str(root), build=recorded_build(root) if built and recorded else None)
    assert entry is not None and entry.get("id"), f"the library did not register {root}"
    if chat is not None:
        hermes_host._registry().bind(entry["id"], chat, hermes_host._profile_identity())
    return entry["id"], root


NINTENDO_LOGO = bytes.fromhex(
    "ceed6666cc0d000b03730083000c000d0008111f8889000edccc6ee6ddddd999bbbb67636e0eecccdddc999fbbb9333e"
)


def make_rom(size: int = 32 * 1024, *, colour: bool = True, kind: int = 0x1E, ram: int = 4, fill: int = 0) -> bytes:
    rom = bytearray([fill & 0xFF]) * size
    rom[0x104:0x134] = NINTENDO_LOGO
    rom[0x134:0x13D] = b"TESTGAME\0"
    rom[0x143] = 0x80 if colour else 0x00
    rom[0x147], rom[0x149] = kind, ram
    rom[0x148] = max(0, (size // (32 * 1024)).bit_length() - 1)
    checksum = 0
    for byte in rom[0x134:0x14D]:
        checksum = (checksum - byte - 1) & 0xFF
    rom[0x14D] = checksum
    rom[0x14E] = rom[0x14F] = 0
    total = sum(rom) & 0xFFFF
    rom[0x14E], rom[0x14F] = total >> 8, total & 0xFF
    return bytes(rom)


def git(cwd: Path, *args: str) -> str:
    import subprocess

    environment = {key: value for key, value in os.environ.items() if not key.startswith("GIT_")}
    environment.update(GIT_CONFIG_GLOBAL=os.devnull, GIT_CONFIG_NOSYSTEM="1")
    config = ["-c", "user.name=Test", "-c", "user.email=test@example.invalid", "-c", "init.defaultBranch=main"]
    config += ["-c", f"core.hooksPath={os.devnull}", "-c", "commit.gpgSign=false"]
    result = subprocess.run(
        ["git", *config, *args], cwd=cwd, env=environment, capture_output=True, text=True, check=True
    )
    return result.stdout.strip()


def make_game_folder(
    root: Path,
    *,
    source: bool = False,
    identifier: str = "ab" * 16,
    title: str = "Space Game",
    rom: bytes | None = None,
    c: bool = False,
) -> Path:
    """A game as its author published it; ``c``, a game written in C (its card's kind and format, and with ``source``
    its ``gbdk.json`` and ``src/``)."""
    rom = make_rom() if rom is None else rom
    (root / "build").mkdir(parents=True, exist_ok=True)
    (root / "build" / "game.gbc").write_bytes(rom)
    (root / "cover.png").write_bytes(COVER)
    card = {
        "version": 1,
        "id": identifier,
        "title": title,
        "tagline": "Fly a tiny ship through a meteor field.",
        "description": "Dodge meteors, grab fuel cells and reach the space station before your tank runs dry.",
        "genres": ["Arcade"],
        "cover": "cover.png",
        "gameVersion": "0.1.0",
        "rom": "build/game.gbc",
        "romSha256": hashlib.sha256(rom).hexdigest(),
        **({"kind": "gbdk", "format": 2} if c else {}),
    }
    (root / "game.json").write_text(json.dumps(card, indent=2))
    (root / "CHANGELOG.md").write_text("# Changelog\n")
    if source and c:
        (root / "src").mkdir(exist_ok=True)
        (root / "gbdk.json").write_text(json.dumps({**C_DESCRIPTOR, "name": title}))
        (root / "src" / "main.c").write_text("void main(void) {}\n")
    elif source:
        (root / "project").mkdir(exist_ok=True)
        (root / "space-game.gbsproj").write_text(json.dumps({"_resourceType": "project", "name": title}))
        (root / "project" / "scene.gbsres").write_text("{}")
    return root


def make_game_repo(base: Path, name: str = "space-game", **game) -> tuple[Path, str]:
    repo = base / name
    repo.mkdir(parents=True)
    git(repo, "init", "-q")
    make_game_folder(repo, **game)
    commit_all(repo, "First version")
    return repo, repo.resolve().as_uri()


def commit_all(repo: Path, message: str) -> str:
    git(repo, "add", "-A")
    git(repo, "commit", "-q", "-m", message)
    return git(repo, "rev-parse", "HEAD")


class _NoWorkers:
    """Nothing has the game open."""

    def hold(self, root):
        pass

    def release(self, root):
        pass

    def test_build(self, root):
        return {"built": False, "error": "no broker in this test"}


def make_installed_game(
    home: SimpleNamespace, *, source: bool = False, chat: str | None = None, allow_build: bool = False, **game
) -> tuple[str, Path]:
    """``chat`` binds it to that conversation; a game without its source gets the binding an earlier hermretro made
    (``bind_before``), since no chat may bind one now."""
    from backend.library.install import installs

    registry = hermes_host._registry()
    repo, link = make_game_repo(home.base / "repos" / secrets.token_hex(4), source=source, **game)
    found = installs.inspect(link, registry=registry, allow_local=True)
    done = installs.install(
        found["source"],
        found["commit"],
        workers=_NoWorkers(),
        registry=registry,
        games_dir=paths.games_dir(create=True),
        allow_local=True,
        allow_build=allow_build,
    )
    root = Path(done["root"])
    identifier = registry.game_for_root(str(root))["id"]
    if chat is not None and source:
        registry.bind(identifier, chat, hermes_host._profile_identity())
    elif chat is not None:
        bind_before(registry, identifier, chat)
    return identifier, root


def bind_before(registry, identifier: str, stored: str, profile: str | None = None) -> None:
    """A binding an earlier hermretro made, written straight into the library: a game installed without its source
    kept one that ``bindings.bind`` now refuses."""
    profile = profile or hermes_host._profile_identity()
    with registry._locked():
        data = registry.load()
        entry = data["games"][identifier]
        entry["session"] = {"storedId": stored, "profile": profile, "createdAt": 1.0, "aliases": []}
        entry["chat"] = {"conversationId": stored, "sessionId": stored, "profile": profile}
        registry._save(data)
