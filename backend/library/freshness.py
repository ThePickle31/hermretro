from __future__ import annotations

import hashlib
import os
from collections import OrderedDict
from pathlib import Path
from threading import Lock

from ..system.host import ignores_case
from . import c_sources
from .project import (
    GAME_FILES,
    NOT_SOURCE,
    _game_rom,
    _legacy_rom,
    _json,
    file_sha256,
    game_kind,
    has_web_export,
    project_file,
    project_settings,
    timestamp,
    web_dir,
    web_rom,
)
from .shelf_reads import stamp

# How many source files source_files lists before it stops (sources_newer_than then calls the ROM current). Its own
# bound, not the snapshot cap (backend/history/snapshots.py MAX_FILES, which skips the copy): the two only happen to
# share a number.
MAX_SOURCE_FILES = 20000
# File times of a build and the web export made right after it can differ by a little.
FRESH_SLACK_SECONDS = 2.0
# The record the engine writes into each web export it makes (engine/src/build/web-build.js).
WEB_MANIFEST = ".codex-web-build.json"
# How many C games' source digests c_source_digest keeps for the Games shelf.
MAX_CACHED_DIGESTS = 512
_c_lock = Lock()
_c_digests: OrderedDict[Path, tuple[bytes, str]] = OrderedDict()


def web_export_time(root: Path) -> float | None:
    if not has_web_export(root):
        return None
    target = web_rom(root) or (web_dir(root) / "index.html")
    try:
        return target.stat().st_mtime
    except OSError:
        return None


def engine_made_export(root: Path) -> bool:
    """Whether ``build/web`` is the engine's own export, unchanged: its ``.codex-web-build.json`` lists the
    ROM and ``index.html`` it wrote, with their hashes, and both files still match. A copy assembled or edited
    by hand has no such record, or one whose hashes no longer match."""
    web = web_dir(root)
    manifest = _json(web / WEB_MANIFEST)
    files = manifest.get("files")
    rom = web_rom(root)
    if not isinstance(files, list) or rom is None or manifest.get("indexPath") != "index.html":
        return False
    if manifest.get("romPath") != rom.relative_to(web).as_posix():
        return False
    hashes = {
        item["path"]: item.get("sha256")
        for item in files
        if isinstance(item, dict) and isinstance(item.get("path"), str)
    }
    for relative in ("index.html", manifest["romPath"]):
        try:
            # The bytes as they are now, never a cached digest: a swapped file can keep its size and time.
            current = hashlib.sha256((web / relative).read_bytes()).hexdigest()
        except OSError:
            return False
        if current != hashes.get(relative):
            return False
    return True


def _plays_rom(root: Path, rom: Path, web_export: dict | None = None, sources: str | None = None) -> bool:
    """Whether the web export's ROM is byte for byte ``rom``: the engine writes the ROM the last build made into
    every export of the same sources. A project with batteryless saves on always counts:
    GB Studio compiles its web copy without them, so the bytes differ on purpose."""
    if project_settings(root).get("batterylessEnabled") is True:
        return True
    played = web_rom(root)
    try:
        if played is None:
            return False
        sha256 = file_sha256(played)
        if sha256 == file_sha256(rom):
            return True
        export = web_export if isinstance(web_export, dict) else {}
        recorded = export.get("sources")
        return (
            sha256 == export.get("compilerRomSha256")
            and isinstance(recorded, str)
            and (sources or source_digest(root)) == recorded
        )
    except OSError:
        return False


def plays_game_rom(root: Path, web_export: dict | None = None) -> bool:
    """Whether the playable copy plays the game's ROM byte for byte (true before the game has its own ROM, and for
    a batteryless project)."""
    game = _game_rom(Path(root))
    return game is None or _plays_rom(Path(root), game[0], web_export)


# What a GB Studio web export is made from (the engine's own source fingerprint covers the same).
EXPORT_SOURCES = ("project", "assets", "plugins")
# A folder of loose C sources' notes, anywhere in it: never compiled.
NOTES_SUFFIX = ".md"


def source_files(root: Path) -> list[Path] | None:
    root = Path(root)
    if game_kind(root) == "gbdk":
        return c_build_files(root)
    descriptor = project_file(root)
    files = [descriptor] if descriptor is not None else []
    tops = [root / folder for folder in EXPORT_SOURCES] if descriptor is not None else [root]
    folds = descriptor is None and ignores_case(root)
    for top in tops:
        for directory, folders, names in os.walk(top):
            folders[:] = sorted(
                name
                for name in folders
                if not name.startswith(".")
                and not (descriptor is None and (name.lower() if folds else name) in NOT_SOURCE)
            )
            for name in sorted(names):
                if name.startswith(".") or (
                    descriptor is None
                    and (name.lower().endswith(NOTES_SUFFIX) or (directory == os.fspath(root) and name in GAME_FILES))
                ):
                    continue
                files.append(Path(directory, name))
                if len(files) > MAX_SOURCE_FILES:
                    return None
    return files


def c_build_files(root: Path) -> list[Path] | None:
    """What a C game's build reads (``c_sources.entries``); None where its build is refused."""
    try:
        return [Path(root, relative) for relative, _path, _info in c_sources.entries(root)]
    except (OSError, c_sources.Refused, RecursionError, UnicodeError):
        return None


def source_digest(root: Path) -> str | None:
    """A digest of what a build of the game reads (``source_files``), by path and content: a deleted or renamed file
    changes it too; the card, the plans and the README do not. None past ``MAX_SOURCE_FILES``, and for a C game where
    its build is refused (``c_source_digest``)."""
    root = Path(root)
    if game_kind(root) == "gbdk":
        return c_source_digest(root)
    files = source_files(root)
    return None if files is None else digest_of(root, files)


def c_source_digest(root: Path, *, cached: bool = False) -> str | None:
    """``source_digest`` of a C game, read as its build reads it (``c_sources``): None where that build is refused.
    ``cached``, for the Games shelf: the digest last made of the same files is taken while every one keeps its stamp,
    so a listing hashes a game's sources again only after they change."""
    base = Path(os.path.realpath(root))
    try:
        found = c_sources.entries(base)
        stamps = hashlib.sha256(repr([(relative, stamp(info)) for relative, _path, info in found]).encode()).digest()
        known = cached and all(info.st_ino and info.st_ctime_ns for _relative, _path, info in found)
        with _c_lock:
            kept = _c_digests.get(base) if known else None
        if kept is not None and kept[0] == stamps:
            return kept[1]
        value = digest_from([(relative, c_sources.sha256(path, info)) for relative, path, info in found])
    except (OSError, c_sources.Refused, RecursionError, UnicodeError):
        return None
    with _c_lock:
        _c_digests[base] = (stamps, value)
        _c_digests.move_to_end(base)
        if len(_c_digests) > MAX_CACHED_DIGESTS:
            _c_digests.popitem(last=False)
    return value


def digest_of(root: Path, files: list[Path]) -> str:
    """A link, or a file gone meanwhile, does not count."""
    root, hashes = Path(root), []
    for path in files:
        try:
            if path.is_symlink() or not path.is_file():
                continue
            hashes.append((path.relative_to(root).as_posix(), file_sha256(path)))
        except OSError:
            continue
    return digest_from(hashes)


def digest_from(hashes: list[tuple[str, str]]) -> str:
    """``source_digest`` of ``(path in the game, SHA-256)`` pairs in ``source_files`` order, from bytes a caller already
    read (a publish's copy: ``publish_copy.snapshot``)."""
    digest = hashlib.sha256(b"hermretro\0export-sources\0v1\0")
    for relative, sha256 in hashes:
        digest.update(relative.encode() + b"\0" + sha256.encode() + b"\0")
    return digest.hexdigest()


# What to do about a stale playable copy, by why it is stale.
_REBUILD = (
    "Run chromatic_rom_build for this project (with the 'Keep the playable copy current' setting on it also "
    "makes the playable copy; with it off, call chromatic_web_preview after it), then call "
    "chromatic_present_game again."
)
_MISMATCH = (
    "Run chromatic_rom_build for this project (with the 'Keep the playable copy current' setting off, call "
    "chromatic_web_preview after it), then call chromatic_present_game again. If it still says the copy plays "
    "another build, tell the user the playable copy could not be made from this build; do not build again."
)
_REMAKE = (
    "Call chromatic_web_preview to make the playable copy from the current build, then call chromatic_present_game "
    "again. If chromatic_web_preview fails, tell the user what it said instead of building again."
)


def export_freshness(
    root: Path, last_build: dict | None = None, last_web_export: dict | None = None, sources: str | None = None
) -> tuple[bool, str | None, str | None]:
    """Whether the web copy shows the latest build: ``(fresh, why, next step)``. Fresh means it exists, the engine
    made it (``engine_made_export``), it is not older than the last ROM build, and no game source changed after it.
    When the library recorded the build, its time counts (the native ROM file otherwise), and the copy's time is
    the later of its files and the last successful web export the broker recorded (the engine reuses an unchanged
    export without rewriting it). A failed build after the copy also counts as stale: the user would be shown an
    older game than the one being worked on. ``sources`` is the current ``source_digest`` when the caller has it."""
    last = last_build if isinstance(last_build, dict) else None
    recorded = timestamp(last.get("t")) if last else 0.0
    game_rom = _game_rom(root)
    newest = game_rom or _legacy_rom(root)  # a game last built before it had its own ROM
    rom_time = newest[1] if newest else None
    # When hermretro's own successful build is the newest ROM, only its playable copy is missing: building the
    # same thing again would loop, so the copy is made from it. A newer ROM nobody recorded needs a real build.
    remake = bool(last and last.get("ok")) and recorded + FRESH_SLACK_SECONDS >= (rom_time or 0.0)
    recover = _REMAKE if remake else _REBUILD
    exported = web_export_time(root)
    if exported is None:
        return False, "This game has no playable web copy yet.", recover
    if not engine_made_export(root):
        return (
            False,
            "The playable copy in build/web was not made by hermretro's build, or was changed after it, so it may "
            "not be this game as its sources stand.",
            "Never make, copy or edit files in build/ yourself. " + recover,
        )
    if game_rom is not None and not _plays_rom(root, game_rom[0], last_web_export, sources):
        return (
            False,
            f"The playable copy does not play this game's ROM ({game_rom[0].relative_to(root).as_posix()}), so it is "
            "another build.",
            _MISMATCH,
        )
    if isinstance(last_web_export, dict):
        exported = max(exported, timestamp(last_web_export.get("t")))
    built = None if last else rom_time  # a recorded build's time counts, else the newest ROM file's
    if last and last.get("ok") is False and recorded > exported + FRESH_SLACK_SECONDS:
        return (
            False,
            "The last chromatic_rom_build of this game failed, so the playable copy is an older build.",
            "Fix what the build reported first. " + _REBUILD,
        )
    latest = max([moment for moment in (built, recorded if last and last.get("ok") else None) if moment] or [0.0])
    if latest > exported + FRESH_SLACK_SECONDS:
        return False, "The playable web copy is older than the last ROM build.", recover
    recorded_sources = last_web_export.get("sources") if isinstance(last_web_export, dict) else None
    if isinstance(recorded_sources, str):
        changed = (sources or source_digest(root)) != recorded_sources
    else:  # an export recorded before the library kept its sources' digest
        changed = sources_newer_than(root, exported)
    if changed:
        return False, "Game files changed after the playable copy was made, so it is not the current game.", _REBUILD
    return True, None, None


def intact_export(root: Path) -> bool:
    return has_web_export(root) and engine_made_export(root)


def sources_newer_than(root: Path, moment: float) -> bool:
    """False past ``MAX_SOURCE_FILES``."""
    for path in source_files(Path(root)) or []:
        try:
            if path.stat().st_mtime > moment + 1.0:
                return True
        except OSError:
            continue
    return False
