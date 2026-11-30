"""Accept direct player receipts only from the broker's ROM build and verify the files they name."""

from __future__ import annotations

import hashlib
import json
import os
import re
import stat
from pathlib import Path

from . import freshness, play, project

RECEIPT = "hermretro/direct-player"
PROFILE = "gb-studio-4.3.2"
CLI_SHA256 = "78961636939edb44b0539ae26badfa07055be38124dbf08e3b84ec5608a2e627"
SHA256 = re.compile(r"[0-9a-f]{64}")
WEB_ROM = re.compile(r"rom/[A-Za-z0-9 _-][A-Za-z0-9 _.()-]{0,199}\.gbc?")
CONTROLS = frozenset({"up", "down", "left", "right", "a", "b", "start", "select"})
MAX_SOURCE_ENTRIES = freshness.MAX_SOURCE_FILES * 2
MAX_SOURCE_BYTES = 256 * 1024 * 1024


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


def source_revision(root: Path, descriptor: str) -> str | None:
    """The engine's full native revision (web-build-artifacts.js), including hidden files and plugins.
    Reject links, special files and inaccessible or oversized trees before relying on the revision."""
    digest = hashlib.sha256(b"codex-gb-studio\0web-export\0v1\0")
    remaining = MAX_SOURCE_ENTRIES
    remaining_bytes = MAX_SOURCE_BYTES
    root = Path(os.path.realpath(root))

    def add(text: str) -> None:
        value = text.encode("utf-8")
        digest.update(len(value).to_bytes(4, "big"))
        digest.update(value)

    def file(path: Path) -> None:
        nonlocal remaining_bytes
        info = path.lstat()
        remaining_bytes -= info.st_size
        if remaining_bytes < 0:
            raise OSError("Source tree exceeds its byte limit")
        add(path.relative_to(root).as_posix())
        add(project.file_sha256(path, regular=info))

    def tree(path: Path) -> None:
        nonlocal remaining
        try:
            info = path.lstat()
        except FileNotFoundError:
            return
        if not stat.S_ISDIR(info.st_mode):
            raise OSError("Expected a real source directory")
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
                tree(child)
            else:
                file(child)
        after = path.lstat()
        if (info.st_dev, info.st_ino, info.st_ctime_ns, info.st_mtime_ns) != (
            after.st_dev,
            after.st_ino,
            after.st_ctime_ns,
            after.st_mtime_ns,
        ):
            raise OSError("The source directory changed while it was read")

    try:
        file(root / descriptor)
        tree(root / "project")
        tree(root / "assets")
        add("project-plugins")
        tree(root / "plugins")
    except (OSError, UnicodeError, RecursionError, ValueError):
        return None
    return digest.hexdigest()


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
