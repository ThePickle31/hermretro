"""Accept direct player receipts only from the broker's ROM build and verify the files they name."""

from __future__ import annotations

import hashlib
import json
import os
import re
import stat
from collections import OrderedDict
from dataclasses import dataclass
from pathlib import Path
from threading import Lock

from . import freshness, play, project

RECEIPT = "hermretro/direct-player"
PROFILE = "gb-studio-4.3.2"
CLI_SHA256 = "78961636939edb44b0539ae26badfa07055be38124dbf08e3b84ec5608a2e627"
SHA256 = re.compile(r"[0-9a-f]{64}")
WEB_ROM = re.compile(r"rom/[A-Za-z0-9 _-][A-Za-z0-9 _.()-]{0,199}\.gbc?")
CONTROLS = frozenset({"up", "down", "left", "right", "a", "b", "start", "select"})
MAX_SOURCE_ENTRIES = freshness.MAX_SOURCE_FILES * 2
MAX_SOURCE_BYTES = 256 * 1024 * 1024
MAX_SHELF_ENTRIES = 512
_EFFECTIVE_ACCESS = os.access in os.supports_effective_ids
_shelf_lock = Lock()
_shelf_cache: OrderedDict[Path, tuple[str, bytes, int]] = OrderedDict()


class _UnknownStamp(Exception):
    """The filesystem did not supply an inode or change time for the cache."""


def _sha(value) -> bool:
    return isinstance(value, str) and SHA256.fullmatch(value) is not None


def _text(value, limit: int) -> bool:
    return isinstance(value, str) and len(value) <= limit and not re.search(r"[\ud800-\udfff]", value)


def _valid_config(config) -> bool:
    if not isinstance(config, dict) or set(config) != {
        "version",
        "rom",
        "project",
        "colorCorrection",
        "customControls",
    }:
        return False
    metadata = config["project"]
    controls = config["customControls"]
    return (
        type(config["version"]) is int
        and config["version"] == 1
        and isinstance(config["rom"], str)
        and WEB_ROM.fullmatch(config["rom"]) is not None
        and isinstance(metadata, dict)
        and set(metadata) == {"name", "author"}
        and all(_text(value, 512) for value in metadata.values())
        and config["colorCorrection"] in ("default", "none")
        and isinstance(controls, dict)
        and set(controls) == CONTROLS
        and all(
            isinstance(keys, list) and len(keys) <= 32 and all(_text(key, 64) for key in keys)
            for keys in controls.values()
        )
    )


def _valid_receipt(receipt) -> bool:
    if not isinstance(receipt, dict) or set(receipt) != {
        "profile",
        "cliSha256",
        "sourceRevision",
        "descriptor",
        "romPath",
        "romSha256",
        "config",
        "background",
    }:
        return False
    background = receipt["background"]
    return (
        receipt["profile"] == PROFILE
        and receipt["cliSha256"] == CLI_SHA256
        and _sha(receipt["sourceRevision"])
        and _sha(receipt["romSha256"])
        and receipt["romPath"] in play.GAME_ROMS
        and isinstance(receipt["descriptor"], str)
        and receipt["descriptor"].endswith(".gbsproj")
        and Path(receipt["descriptor"]).name == receipt["descriptor"]
        and "\x00" not in receipt["descriptor"]
        and (
            background is None or (isinstance(background, str) and re.fullmatch(r"[\da-fA-F]{6}", background, re.ASCII))
        )
        and _valid_config(receipt["config"])
    )


def _identity(receipt: dict) -> str:
    return hashlib.sha256(json.dumps(receipt, sort_keys=True, separators=(",", ":")).encode()).hexdigest()


def _stamp(info: os.stat_result) -> tuple:
    if not info.st_ino or not info.st_ctime_ns:
        raise _UnknownStamp
    return (
        info.st_dev,
        info.st_ino,
        info.st_mode,
        info.st_uid,
        info.st_gid,
        info.st_size,
        info.st_mtime_ns,
        info.st_ctime_ns,
    )


def _readable(path: Path, info: os.stat_result) -> None:
    if _EFFECTIVE_ACCESS or (os.getuid() == os.geteuid() and os.getgid() == os.getegid()):
        if not os.access(path, os.R_OK, effective_ids=_EFFECTIVE_ACCESS):
            raise PermissionError("Source is not readable")
        return
    fd = os.open(path, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
    try:
        if _stamp(os.fstat(fd)) != _stamp(info):
            raise OSError("The file changed while checking access")
    finally:
        os.close(fd)


def _add(digest, text: str) -> None:
    value = text.encode("utf-8")
    digest.update(len(value).to_bytes(4, "big"))
    digest.update(value)


def _source_entries(root: Path, descriptor: str, directories=None):
    """The full engine source order. None separates plugins from the other trees."""
    remaining = MAX_SOURCE_ENTRIES
    remaining_bytes = MAX_SOURCE_BYTES

    def file(path: Path) -> tuple[Path, os.stat_result]:
        nonlocal remaining_bytes
        info = path.lstat()
        remaining_bytes -= info.st_size
        if remaining_bytes < 0:
            raise OSError("Source tree exceeds its byte limit")
        if not stat.S_ISREG(info.st_mode):
            raise OSError("Expected a regular source file")
        return path, info

    def tree(path: Path):
        nonlocal remaining
        try:
            info = path.lstat()
        except FileNotFoundError:
            if directories is not None:
                directories.append((path, None))
            return
        if not stat.S_ISDIR(info.st_mode):
            raise OSError("Expected a real source directory")
        if directories is not None:
            directories.append((path, info))
        with os.scandir(path) as entries:
            names = []
            for entry in entries:
                remaining -= 1
                if remaining < 0:
                    raise OSError("Source tree exceeds its entry limit")
                names.append((entry.name, entry.is_dir(follow_symlinks=False)))
        for name, is_directory in sorted(names, key=lambda entry: entry[0].encode("utf-8")):
            child = path / name
            if is_directory:
                yield from tree(child)
            else:
                yield file(child)
        after = path.lstat()
        if (info.st_dev, info.st_ino, info.st_ctime_ns, info.st_mtime_ns) != (
            after.st_dev,
            after.st_ino,
            after.st_ctime_ns,
            after.st_mtime_ns,
        ):
            raise OSError("The source directory changed while it was read")

    yield file(root / descriptor)
    yield from tree(root / "project")
    yield from tree(root / "assets")
    yield None
    yield from tree(root / "plugins")


def _source_revision(root: Path, entries, *, memo: bool = True) -> str | None:
    digest = hashlib.sha256(b"codex-gb-studio\0web-export\0v1\0")
    try:
        for entry in entries:
            if entry is None:
                _add(digest, "project-plugins")
            else:
                path, info = entry
                _add(digest, path.relative_to(root).as_posix())
                _add(digest, project.file_sha256(path, regular=info, memo=memo))
    except (OSError, UnicodeError, RecursionError, ValueError):
        return None
    return digest.hexdigest()


def source_revision(root: Path, descriptor: str) -> str | None:
    """The engine's full native revision (web-build-artifacts.js), including hidden files and plugins.
    Reject links, special files and inaccessible or oversized trees before relying on the revision."""
    base = Path(os.path.realpath(root))
    return _source_revision(base, _source_entries(base, descriptor))


def _bound_receipt(base: Path, build: dict, receipt) -> bool:
    return (
        _valid_receipt(receipt)
        and build.get("ok") is True
        and _sha(build.get("sources"))
        and build.get("rom") == str(base / receipt["romPath"])
        and build.get("sha256") == receipt["romSha256"]
        and not play.plays_in_shell(base)
    )


def accept(root: Path, build: dict, receipt) -> dict | None:
    """Bind a private engine receipt to the library's canonical build record at registration."""
    base = Path(os.path.realpath(root))
    if (
        _bound_receipt(base, build, receipt)
        and base / receipt["descriptor"] == project.project_file(base, max_entries=MAX_SOURCE_ENTRIES)
        and receipt["romPath"] == project.canonical_rom(base)
    ):
        return receipt
    return None


def current(
    root: Path, last_build: dict | None, *, pin: str | None = None, verify_sources: bool = False
) -> dict | None:
    """The validated last build's direct player identity. Verify the full source revision before opening it."""
    last = last_build if isinstance(last_build, dict) else {}
    accepted = last.get("directPlayer")
    base = Path(os.path.realpath(root))
    if not _bound_receipt(base, last, accepted):
        return None
    identity = _identity(accepted)
    if pin is not None and identity != pin:
        return None
    if verify_sources:
        descriptor = accepted["descriptor"]
        if project.project_file(base, max_entries=MAX_SOURCE_ENTRIES) != base / descriptor:
            return None
        if source_revision(base, descriptor) != accepted["sourceRevision"]:
            return None
    return {**accepted, "identity": identity, "builtAt": project.timestamp(last.get("t"))}


def read_rom(root: Path, direct: dict) -> bytes | None:
    """The same bounded byte buffer is hashed and served, even if the file is replaced concurrently."""
    try:
        data = play.read_rom(root, direct["romPath"])
    except OSError:
        return None
    return data if data is not None and hashlib.sha256(data).hexdigest() == direct["romSha256"] else None


def playable(root: Path, last_build: dict | None) -> dict | None:
    direct = current(root, last_build, verify_sources=True)
    if direct is None:
        return None
    data = read_rom(root, direct)
    return {**direct, "size": len(data)} if data is not None else None


def shelf_candidate(root: Path, last_build: dict) -> bool:
    """A receipt and a ROM file can offer Play. Its selection still verifies bytes and source revision."""
    direct = current(root, last_build)
    if direct is None:
        return False
    try:
        info = (root / direct["romPath"]).lstat()
    except OSError:
        return False
    return stat.S_ISREG(info.st_mode) and 0 < info.st_size <= play.MAX_ROM_BYTES


@dataclass
class _ShelfProbe:
    digest: bytes
    files: list[tuple[Path, os.stat_result] | None]
    paths: list[tuple[Path, os.stat_result | None]]


def _check_stamps(paths: list[tuple[Path, os.stat_result | None]]) -> bool:
    for path, observed in paths:
        try:
            info = path.lstat()
        except FileNotFoundError:
            if observed is None:
                continue
            return False
        if observed is None or _stamp(info) != _stamp(observed):
            return False
    return True


def _shelf_probe(base: Path, direct: dict) -> _ShelfProbe | None:
    descriptor = direct["descriptor"]
    build = base / "build"
    rom = base / direct["romPath"]
    try:
        root_info, build_info = base.lstat(), build.lstat()
        if not stat.S_ISDIR(root_info.st_mode) or not stat.S_ISDIR(build_info.st_mode):
            return None
        rom_info = rom.lstat()
        if not stat.S_ISREG(rom_info.st_mode) or rom_info.st_size > play.MAX_ROM_BYTES:
            return None
        paths = [(base, root_info), (build, build_info), (rom, rom_info)]
        if project.project_file(base, max_entries=MAX_SOURCE_ENTRIES) != base / descriptor:
            return None
        _readable(rom, rom_info)
        digest = hashlib.sha256()
        files = []
        for entry in _source_entries(base, descriptor, paths):
            files.append(entry)
            if entry is not None:
                path, info = entry
                _readable(path, info)
                _add(digest, os.fspath(path))
                _add(digest, repr(_stamp(info)))
        for path, info in paths:
            _add(digest, os.fspath(path))
            _add(digest, "absent" if info is None else repr(_stamp(info)))
        if not _check_stamps(paths[:3]):
            return None
    except (OSError, UnicodeError, RecursionError, ValueError):
        return None
    return _ShelfProbe(digest.digest(), files, paths)


def _verify_shelf_bytes(base: Path, direct: dict, sources) -> int | None:
    if _source_revision(base, sources, memo=False) != direct["sourceRevision"]:
        return None
    data = read_rom(base, direct)
    return len(data) if data is not None else None


def shelf_playable(root: Path, last_build: dict | None) -> dict | None:
    """Describe a Games shelf card after fresh metadata and access checks. No playback uses this cache."""
    direct = current(root, last_build)
    if direct is None:
        return None
    base = Path(os.path.realpath(root))
    identity = direct["identity"]
    try:
        probe = _shelf_probe(base, direct)
    except _UnknownStamp:
        descriptor = direct["descriptor"]
        if project.project_file(base, max_entries=MAX_SOURCE_ENTRIES) != base / descriptor:
            return None
        size = _verify_shelf_bytes(base, direct, _source_entries(base, descriptor))
        return {**direct, "size": size} if size is not None else None
    if probe is None:
        return None
    with _shelf_lock:
        cached = _shelf_cache.get(base)
        if cached is not None and cached[:2] == (identity, probe.digest):
            _shelf_cache.move_to_end(base)
            return {**direct, "size": cached[2]}

    size = _verify_shelf_bytes(base, direct, probe.files)
    if size is None:
        return None
    try:
        if not _check_stamps(probe.paths):
            return None
    except (OSError, _UnknownStamp):
        return None
    with _shelf_lock:
        _shelf_cache[base] = (identity, probe.digest, size)
        _shelf_cache.move_to_end(base)
        if len(_shelf_cache) > MAX_SHELF_ENTRIES:
            _shelf_cache.popitem(last=False)
    return {**direct, "size": size}
