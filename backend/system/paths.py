"""Locations. Hermes is consulted only through hermes_home.py."""

from __future__ import annotations

import json
import os
import re
import stat
import threading
from pathlib import Path

from . import hermes_home

PLUGIN_ID = "hermretro"
PROTOCOL = 2

PLUGIN_ROOT = Path(__file__).resolve().parents[2]
# backend/: every Python file in it is part of the code fingerprint (a change retires a running broker).
BACKEND_ROOT = Path(__file__).resolve().parents[1]


# `version: X.Y.Z`, optionally quoted, optionally followed by a comment.
VERSION_LINE = r"^version:[ \t]*[\"']?([0-9]+\.[0-9]+\.[0-9]+)[\"']?[ \t]*(?:#.*)?\r?$"


def _manifest_version(manifest: Path) -> str:
    """Read with a pattern rather than a YAML library: the broker runs on the standard library alone."""
    match = re.search(VERSION_LINE, manifest.read_text(encoding="utf-8"), re.MULTILINE)
    if not match:
        raise RuntimeError(f"{manifest} has no x.y.z version line")
    return match.group(1)


PLUGIN_VERSION = _manifest_version(PLUGIN_ROOT / "plugin.yaml")
ENGINE_ROOT = PLUGIN_ROOT / "engine"


# The engine reads its device art from here too.
SKINS_DIR = PLUGIN_ROOT / "player" / "skins"
# The pictures the page asks for (the page_art RPC) rather than carrying in its bundle.
ART_DIR = PLUGIN_ROOT / "art"
# The record of the engine, not part of it: the manifest and the prepared copy leave it out.
ENGINE_PINS = ENGINE_ROOT / "contract"
PINNED_TOOLS = ENGINE_PINS / "tools.json"
ENGINE_MANIFEST = ENGINE_PINS / "manifest.json"

# Unix socket paths are capped at 104 bytes on macOS (108 on Linux); stay clear of both.
SOCKET_PATH_LIMIT = 100


def _hermes_root() -> Path:
    """The home that holds every profile, even when this process runs in a profile. The fallback (tests, CI, tools
    run outside Hermes) covers the plain cases only; the broker never relies on it: the client hands it
    ``HERMRETRO_HOME``."""
    asked = hermes_home.asked()
    if asked is not None:
        return asked
    configured = os.environ.get("HERMES_HOME", "").strip()
    if not configured:
        return Path.home() / ".hermes"
    home = Path(configured).expanduser()
    return home.parents[1] if home.parent.name == "profiles" else home


def hermretro_home() -> Path:
    """Shared by every profile; removing or updating the plugin leaves it in place. The client passes
    ``HERMRETRO_HOME`` on to the broker, whose environment is minimal."""
    override = os.environ.get("HERMRETRO_HOME", "").strip()
    # Absolute, so the gateway and the broker (which runs from the plugin folder) agree on a relative value.
    return Path(override).expanduser().absolute() if override else _hermes_root() / PLUGIN_ID


def bench_lock(home: Path | None = None) -> Path:
    """Held by every ``python tools/dev bench run`` for as long as it goes (tools/dev/bench.py), in the ``home``
    the gateway's ``status`` names; the studio generates no picture meanwhile
    (backend/hermes/image_generation.py)."""
    return (home or hermretro_home()) / "bench-run.lock"


def deps_root() -> Path:
    """Downloaded per user, under the hermretro home, so plugin updates and removal never touch it."""
    override = globals().get("DEPS_ROOT")
    if override is not None:
        return Path(override)
    return Path(os.environ.get("HERMRETRO_DEPS_ROOT") or hermretro_home() / ".cache").resolve()


def engine_identity() -> str:
    """As the files say now, so an edited engine is a new identity. ENGINE_IDENTITY is the one this process loaded."""
    return _identity(_read_manifest())


def _read_manifest():
    try:
        return json.loads(ENGINE_MANIFEST.read_text())
    except (OSError, ValueError):
        return None


def _identity(manifest) -> str:
    """The start of the manifest's digest of every engine file. "unknown" fails the manifest check too, so nothing is
    prepared or started."""
    try:
        return manifest["aggregate_sha256"][:12]
    except (KeyError, TypeError):
        return "unknown"


# Named by the engine it was made from, and never changed once made (backend/setup/provision.py): two plugin copies
# (an installed one and a dev checkout) share this folder, and a running worker keeps reading the copy it started in.
ENGINE_IDENTITY = _identity(_read_manifest())


def prepared_engine() -> Path:
    """Bundled engine + ModRetro's CLI for this computer, computed lazily so import order cannot freeze it."""
    override = globals().get("PREPARED_ENGINE")
    if override is not None:
        return Path(override)
    return deps_root() / f"engine-{ENGINE_IDENTITY}"


def device_cli_receipt() -> Path:
    override = globals().get("DEVICE_CLI_RECEIPT")
    if override is not None:
        return Path(override)
    return deps_root() / f"device-cli-{ENGINE_IDENTITY}.json"


def __getattr__(name: str):
    if name == "DEPS_ROOT":
        return deps_root()
    if name == "PREPARED_ENGINE":
        return prepared_engine()
    if name == "DEVICE_CLI_RECEIPT":
        return device_cli_receipt()
    raise AttributeError(f"module {__name__!r} has no attribute {name!r}")


# ModRetro's proprietary CLI, packed for all platforms. A distributable build of the plugin leaves
# these two out; setup then fetches the CLI for one platform from ModRetro (see provision.py).
VENDOR_ARCHIVES = ("third-party/chromatic-cli/executables-v2.br", "third-party/chromatic-cli/notices.br")
# The engine's Linux device capture builds: LGPL from a patched source that is not public, so this plugin does not
# ship them, and Linux device capture says it is unavailable.
CAPTURE_FFMPEG = ("native/capture/linux/x64/ffmpeg", "native/capture/linux/arm64/ffmpeg")


def write_json_atomic(path: Path, data, indent: int = 2) -> None:
    """A reader in another process sees the old file or the new one, never half of it. The folder must exist."""
    path = Path(path)
    temporary = path.with_name(f".{path.name}.{os.getpid()}.{threading.get_ident()}.tmp")
    try:
        temporary.write_text(json.dumps(data, indent=indent) + "\n", encoding="utf-8")
        os.replace(temporary, path)
    finally:
        temporary.unlink(missing_ok=True)


def default_runtime_dir() -> Path:
    """Without creating it. Never ``TMPDIR``: processes see different values of it and would elect two brokers."""
    override = os.environ.get("HERMRETRO_RUNTIME_DIR")
    if override:
        return Path(override)
    folder = hermretro_home() / "run"
    if len(os.fsencode(folder / "broker.sock")) <= SOCKET_PATH_LIMIT:
        return folder
    return Path("/tmp") / f"hermretro-{os.getuid()}"


def runtime_dir() -> Path:
    """Refuses a folder that is a link or another user's: the short fallback lives in the shared ``/tmp``."""
    base = default_runtime_dir()
    base.mkdir(mode=0o700, parents=True, exist_ok=True)
    info = base.lstat()
    if stat.S_ISLNK(info.st_mode) or info.st_uid != os.getuid():
        raise PermissionError(
            f"{base} is a link or belongs to another user (uid {info.st_uid}), so hermretro "
            "will not use it; set HERMRETRO_RUNTIME_DIR to a private folder of your own"
        )
    os.chmod(base, 0o700)
    return base


def library_dir() -> Path:
    override = os.environ.get("HERMRETRO_LIBRARY_DIR")
    return Path(override) if override else hermretro_home() / "library"


def library_dir_for(state_dir: Path) -> Path:
    """The broker's own state directory for any broker but the real one (tests, acceptance runs), so scratch
    projects never reach the user's shelf."""
    try:
        same = Path(state_dir).resolve() == default_runtime_dir().resolve()
    except OSError:
        same = False
    return library_dir() if same else Path(state_dir)


def device_dir() -> Path:
    return hermretro_home() / "device"


def device_dir_for(state_dir: Path) -> Path:
    """As ``library_dir_for``."""
    return device_dir() if library_dir_for(state_dir) == library_dir() else Path(state_dir) / "device"


def games_dir(create: bool = False) -> Path:
    """Created on demand: the engine only creates a project under an existing parent."""
    override = os.environ.get("HERMRETRO_GAMES_DIR")
    folder = Path(override).expanduser() if override else hermretro_home() / "games"
    if create:
        folder.mkdir(parents=True, exist_ok=True)
    return folder


def benchmark_dir() -> Path:
    return hermretro_home() / "benchmark"


def in_benchmark(path) -> bool:
    """Decided by the folders' identity, not by spelling, so another case on a volume that ignores it, or a link into
    the folder, is still inside."""
    try:
        home = os.stat(benchmark_dir())
    except (OSError, ValueError):
        return False
    real = Path(os.path.realpath(path))
    for folder in (real, *real.parents):
        try:
            info = os.stat(folder)
        except (OSError, ValueError):
            continue
        if (info.st_dev, info.st_ino) == (home.st_dev, home.st_ino):
            return True
    return False


def benchmark_run_records(game) -> Path | None:
    """``records/`` beside the run's ``game/``; None for any other folder."""
    real = Path(os.path.realpath(game))
    try:
        batches = real.parents[2]
        run = real.name == "game" and batches.name == "batch" and os.path.samefile(batches.parent, benchmark_dir())
    except (IndexError, OSError, ValueError):
        return None
    records = real.parent / "records"
    # A link in its place would send the records somewhere else: then the game has none.
    return records if run and not records.is_symlink() else None


def install_review_dir() -> Path:
    """The private, temporary payloads kept after a game link is inspected."""
    return hermretro_home() / "install-reviews"


def setup_root() -> Path:
    override = os.environ.get("GB_STUDIO_SETUP_ROOT")
    return Path(override) if override else deps_root() / "toolchain"
