from __future__ import annotations

import hashlib
import json
import math
import os
import stat
import threading
from collections.abc import Callable
from contextlib import contextmanager
from dataclasses import dataclass
from pathlib import Path

from . import shelf_reads

# Folders under a project that hold build output, recordings, tooling or the agent's own files (docs/ its plans,
# scratch/ its helper scripts), never game source.
NOT_SOURCE = frozenset(
    {"build", "captures", "save-states", "artifacts", "node_modules", "__pycache__", "docs", "scratch"}
)
# The files at the top of a game folder that describe the game rather than make it (backend/library/layout.py):
# what every publish holds besides the ROM.
GAME_FILES = ("game.json", "cover.png", "README.md", "CHANGELOG.md", "LICENSE", ".gitignore")
# What GB Studio leaves beside a file it saves (``writeFileWithBackup``: the old copy and the one being written).
SAVE_LEFTOVERS = (".bak", ".new")
# The folder Python leaves beside a script it imported (an art script's helper): never part of a game.
PYTHON_CACHE = "__pycache__"
ROM_STEM = "build/game"
# A game written in C: its project file, what the .gbsproj is to a GB Studio game.
C_PROJECT_FILE = "gbdk.json"
KINDS = ("gbstudio", "gbdk")
# Where a C game's rom_build result names the digest of the sources it compiled (``freshness.digest_from``).
BUILD_SOURCES = "hermretro/build-sources"

_MAX_WEB_CONFIG_BYTES = 64 * 1024
# Match the engine's manifest reader. Capture publication verifies the earlier reads by stamp.
_MAX_WEB_MANIFEST_BYTES = 128 * 1024 * 1024


_hash_cache: dict[tuple, str] = {}
_hash_lock = threading.Lock()


def game_id(root: str | os.PathLike) -> str:
    """Stable id of a project: the first 12 hex digits of SHA-1 over its canonical root."""
    return hashlib.sha1(os.path.realpath(str(root)).encode()).hexdigest()[:12]


def valid_id(value) -> bool:
    return isinstance(value, str) and len(value) == 12 and all(c in "0123456789abcdef" for c in value)


def identified_game(identifier: str, entry: dict) -> dict:
    """Use the registry key even when a stored record names a different id."""
    return {**entry, "id": identifier}


def _file_stamp(info: os.stat_result) -> tuple:
    return (info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns)


def file_sha256(path: Path, *, regular: os.stat_result | None = None, memo: bool = True) -> str:
    info = regular if regular is not None else path.stat()
    if regular and not stat.S_ISREG(info.st_mode):
        raise OSError("Expected a regular file")
    key = (str(path), *_file_stamp(info))
    if memo:
        with _hash_lock:
            known = _hash_cache.get(key)
        if known:
            return known
    digest = hashlib.sha256()
    flags = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK
    stream = os.fdopen(os.open(path, flags), "rb") if regular else path.open("rb")
    with stream:
        before = _file_stamp(os.fstat(stream.fileno()))
        if regular and _file_stamp(info) != before:
            raise OSError("The file changed before it was read")
        if regular is None:
            for block in iter(lambda: stream.read(1 << 20), b""):
                digest.update(block)
        else:
            left = info.st_size
            while left:
                block = stream.read(min(left, 1 << 20))
                if not block:
                    raise OSError("The file changed while it was read")
                digest.update(block)
                left -= len(block)
            if stream.read(1):
                raise OSError("The file changed while it was read")
        after = _file_stamp(os.fstat(stream.fileno()))
    if regular and (before != after or after != _file_stamp(path.lstat())):
        raise OSError("The file changed while it was read")
    value = digest.hexdigest()
    if memo and before == after:
        with _hash_lock:
            if len(_hash_cache) > 256:
                _hash_cache.clear()
            _hash_cache[(str(path), *before)] = value
    return value


def timestamp(value, default=0.0):
    try:
        return float(value) if type(value) in (int, float) and math.isfinite(value) else default
    except OverflowError:
        return default


def project_file(root: Path, *, max_entries: int | None = None) -> Path | None:
    first = None
    try:
        with os.scandir(root) as entries:
            for index, entry in enumerate(entries):
                if max_entries is not None and index >= max_entries:
                    return None
                if entry.name.endswith(".gbsproj") and (first is None or entry.name < first):
                    first = entry.name
    except OSError:
        return None
    return root / first if first is not None else None


def is_project_name(name: str) -> bool:
    """Whether a file named ``name`` is a project file of either kind: a ``.gbsproj`` or a ``gbdk.json``, in any
    letter case, as the engine compares them (``engine/src/project/project-descriptor.js``)."""
    lower = name.lower()
    return lower.endswith(".gbsproj") or lower == C_PROJECT_FILE


def project_files(root: Path) -> list[Path]:
    """A folder's project files by the engine's rule: its ``.gbsproj`` files, or with none its ``gbdk.json`` (files
    or links, by name)."""
    try:
        with os.scandir(root) as entries:
            names = [entry.name for entry in entries if is_project_name(entry.name) and _file_or_link(entry)]
    except OSError:
        return []
    studio = [name for name in names if name.lower().endswith(".gbsproj")]
    return [Path(root, name) for name in sorted(studio or names)]


def is_project_file(path: Path) -> bool:
    """Whether ``path`` is one of its folder's project files (``project_files``), its name's letter case aside: a
    ``gbdk.json`` beside a ``.gbsproj`` is not."""
    return path.name.lower() in {found.name.lower() for found in project_files(path.parent)}


def _file_or_link(entry: os.DirEntry) -> bool:
    try:
        return entry.is_file() or entry.is_symlink()
    except OSError:
        return False


def game_project_file(root: Path) -> Path | None:
    """The game's project file of either kind: its ``.gbsproj`` (``project_file``), else its top-level
    ``gbdk.json``."""
    found = project_file(Path(root))
    if found is not None:
        return found
    return next((path for path in project_files(Path(root)) if path.name.lower() == C_PROJECT_FILE), None)


def game_kind(root: Path) -> str | None:
    """``gbstudio`` or ``gbdk`` by the game's project file (``game_project_file``); for a game with neither, the
    kind its ``game.json`` records; None when that says nothing either."""
    found = game_project_file(Path(root))
    if found is not None:
        return "gbdk" if found.name.lower() == C_PROJECT_FILE else "gbstudio"
    recorded = _json(Path(root) / "game.json").get("kind")
    return recorded if recorded in KINDS else None


def project_kind(root: Path) -> str:
    """``game_kind``, and ``gbdk`` for a folder it knows nothing of."""
    return game_kind(root) or "gbdk"


def recorded_kind(root: Path) -> str:
    """``game_kind``, and ``gbstudio`` for a game that says none: one from before games recorded their kind."""
    return game_kind(root) or "gbstudio"


def written_in_c(root: Path) -> bool:
    return game_kind(root) == "gbdk"


def game_build(root: Path, arguments: dict) -> bool:
    """Whether a ``rom_build`` with ``arguments`` builds the game at ``root``, not a standalone C experiment
    (``sourcePath``) inside a game of either kind."""
    return not ("sourcePath" in arguments and game_project_file(Path(root)))


def built_rom_sha256(structured: dict) -> str | None:
    """The SHA-256 of the ROM a ``rom_build`` made, from its structured result."""
    built = structured.get("rom") if isinstance(structured.get("rom"), dict) else {}
    sha = structured.get("romSha256") or structured.get("sha256") or built.get("sha256")
    return sha if isinstance(sha, str) else None


def build_cli(structured: dict) -> str | None:
    """The GB Studio CLI a ``rom_build`` ran, from its structured result (its first argument), or None."""
    args = structured.get("args")
    if structured.get("builder") != "gb-studio-cli" or not isinstance(args, list) or not args:
        return None
    return args[0] if isinstance(args[0], str) else None


def _json(path: Path, *, required: bool = False) -> dict:
    try:
        info = _file_info(path)
        if info is None:
            if required:
                raise FileNotFoundError(f"{path.name} is missing.")
            return {}
        text = path.read_text(encoding="utf-8") if required else shelf_reads.read_text(path, info)
        value = json.loads(text)
        if not isinstance(value, dict):
            raise ValueError("Expected a JSON object.")
        return value
    except (ValueError, RecursionError) as error:
        if required:
            raise OSError(f"Could not read {path.name}: {error}") from error
    except OSError:
        if required:
            raise
    return {}


def project_title(root: Path, fallback: str | None = None) -> str:
    project = game_project_file(root)
    if project:
        name = _json(project).get("name")
        if isinstance(name, str) and name.strip():
            return name.strip()[:200]
    exported = _json(web_dir(root) / "gbstudio.json").get("project")
    name = exported.get("name") if isinstance(exported, dict) else None
    if isinstance(name, str) and name.strip():
        return name.strip()[:200]
    return fallback if isinstance(fallback, str) and fallback else root.name


def web_dir(root: Path) -> Path:
    return root / "build" / "web"


def has_web_export(root: Path) -> bool:
    web = web_dir(root)
    return _file_info(web / "index.html") is not None and _file_info(web / "js" / "binjgb.wasm") is not None


def _file_info(path: Path) -> os.stat_result | None:
    try:
        info = path.stat()
    except (FileNotFoundError, NotADirectoryError, UnicodeEncodeError):
        return None
    return info if stat.S_ISREG(info.st_mode) else None


def project_exists(root: Path) -> bool:
    """Confirm absence with stat, leaving permission and other I/O failures for the caller."""
    try:
        return stat.S_ISDIR(root.stat().st_mode)
    except (FileNotFoundError, NotADirectoryError):
        return False


def _web_rom_path(web: Path, rel) -> Path | None:
    if (
        isinstance(rel, str)
        and "\x00" not in rel
        and not rel.startswith("/")
        and ".." not in rel.split("/")
        and rel.lower().endswith((".gb", ".gbc"))
    ):
        path = web / rel
        try:
            if _file_info(path) is not None and path.resolve().is_relative_to(web.resolve()):
                return path
        except RuntimeError as error:  # a symlink loop on Python 3.11 and 3.12
            raise OSError("Could not resolve the web build's ROM.") from error
    return None


def web_rom(root: Path, *, required: bool = False) -> Path | None:
    """The ROM inside the web export, from its ``gbstudio.json`` (path-checked)."""
    web = web_dir(root)
    try:
        rel = _json(web / "gbstudio.json", required=required).get("rom")
        path = _web_rom_path(web, rel)
        if path is not None:
            return path
    except OSError:
        if required:
            raise
    if required:
        raise OSError("The web build names no readable ROM inside it.")
    return None


def _web_record(read, name: str, limit: int) -> dict:
    try:
        text = read(name, limit)
        if text is None:
            return {}
        value = json.loads(text)
    except (ValueError, RecursionError) as error:
        raise OSError(f"Could not read {name}") from error
    if not isinstance(value, dict):
        raise OSError(f"Expected a JSON object in {name}")
    return value


@dataclass(frozen=True)
class _WebExportMetadata:
    relative_rom: str | None
    source_revision: str | None
    verify: Callable[[], None]


@contextmanager
def web_export_metadata(root: Path, *, previous: _WebExportMetadata | None = None):
    """The legacy ROM and metadata snapshot, verified again after computing build identity."""
    web = web_dir(root)
    if previous is not None:
        previous.verify()
        yield _web_rom_path(web, previous.relative_rom), previous
        previous.verify()
        return
    with shelf_reads.stable_records(web) as (read, verify):
        config = _web_record(read, "gbstudio.json", _MAX_WEB_CONFIG_BYTES)
        rom = _web_rom_path(web, config.get("rom"))
        record = _web_record(read, ".codex-web-build.json", _MAX_WEB_MANIFEST_BYTES) if rom else {}
        revision = record.get("sourceRevision")
        yield (
            rom,
            _WebExportMetadata(
                rom.relative_to(web).as_posix() if rom else None,
                revision if isinstance(revision, str) and 0 < len(revision) <= 1024 else None,
                verify,
            ),
        )


def canonical_rom(root: Path) -> str:
    """The game's one ROM, relative to its project: every build of the project writes it (the broker sets
    ``chromatic_rom_build``'s ``outputPath``). ``build/game.gb`` for a monochrome project (``colorMode`` ``mono``),
    else ``build/game.gbc``."""
    return ROM_STEM + (".gb" if project_settings(root).get("colorMode") == "mono" else ".gbc")


def project_settings(root: Path) -> dict:
    """The project's GB Studio settings: ``project/settings.gbsres``, else the ``settings`` an older single-file
    ``.gbsproj`` holds ({} when neither can be read)."""
    settings = _json(Path(root) / "project" / "settings.gbsres")
    if settings:
        return settings
    descriptor = project_file(Path(root))
    legacy = _json(descriptor).get("settings") if descriptor else None
    return legacy if isinstance(legacy, dict) else {}


def _build_roms(root: Path) -> list[tuple[Path, float]]:
    """The ROMs directly in ``build/``, newest first."""
    try:
        files = list((Path(root) / "build").iterdir())
    except OSError:
        return []
    roms = []
    for path in files:
        if path.suffix.lower() not in (".gb", ".gbc"):
            continue
        try:
            info = _file_info(path)
        except OSError:
            continue
        if info is not None:
            roms.append((path, info.st_mtime))
    return sorted(roms, key=lambda item: item[1], reverse=True)


def _game_rom(root: Path) -> tuple[Path, float] | None:
    """The game's ROM and its file time: ``build/game.gbc`` or ``build/game.gb`` (the newer, when a colour mode
    change left both; ``canonical_rom`` names the one the next build writes). None when it has not been built."""
    own = {ROM_STEM.rsplit("/", 1)[1] + suffix for suffix in (".gb", ".gbc")}
    return next(((path, moment) for path, moment in _build_roms(root) if path.name in own), None)


def _legacy_rom(root: Path) -> tuple[Path, float] | None:
    """The newest ROM in ``build/`` of a game last built before every build wrote the game's ROM."""
    roms = _build_roms(root)
    return roms[0] if roms else None


def _rom_info(path: Path | None) -> tuple[dict | None, float | None]:
    if path is None or (info := _file_info(path)) is None:
        return None, None
    try:
        sha256 = file_sha256(path)
    except (FileNotFoundError, NotADirectoryError):
        return None, None
    return {"path": str(path), "sha256": sha256, "size": info.st_size, "builtAt": int(info.st_mtime)}, info.st_mtime


def _recorded_rom(last: dict) -> tuple[dict | None, float | None]:
    recorded = last.get("rom")
    if last.get("ok") is True and isinstance(recorded, str) and "\x00" not in recorded:
        path = Path(recorded)
        if path.is_absolute():
            try:
                return _rom_info(path)
            except OSError:
                pass
    return None, None


def _native_rom_info(root: Path, find=_game_rom) -> tuple[dict | None, float | None]:
    found = find(root)
    try:
        return _rom_info(found[0]) if found else (None, None)
    except OSError:
        return None, None


def build_artifacts(root: Path, last: dict, *, require_web_rom: bool = False) -> tuple[dict, float | None]:
    """The game's ROM and the web export's. The ROM is the game's own (``_game_rom``); a game last built before
    every build wrote it falls back to the ROM its last recorded build made, its newest ROM in ``build/``, then the
    web export's."""
    exported = has_web_export(root)
    required = exported and require_web_rom
    try:
        web_rom_info, web_time = _rom_info(web_rom(root, required=required))
    except OSError:
        if required:
            raise
        web_rom_info, web_time = None, None
    if required and web_rom_info is None:
        raise OSError("The web build's ROM is unavailable.")
    rom, built = _native_rom_info(root)
    if rom is None:
        rom, built = _recorded_rom(last)
    if rom is None:
        rom, built = _native_rom_info(root, _legacy_rom)
    if rom is None:
        rom, built = web_rom_info, web_time
    web = {"sha256": web_rom_info["sha256"], "builtAt": web_rom_info["builtAt"]} if exported and web_rom_info else None
    return {"rom": rom, "webExport": exported, "web": web}, built
