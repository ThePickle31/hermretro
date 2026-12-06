#!/usr/bin/env python3
"""Drive an independently installed PyBoy emulator over newline-delimited JSON.

The worker deliberately has no project-local Python dependency: PyBoy remains an
optional, separately installed LGPL runtime. Protocol records are the only bytes
written to stdout; diagnostics and Python logging belong on stderr.
"""

from __future__ import annotations

import argparse
import base64
from collections import deque
from datetime import datetime, UTC
import hashlib
import importlib.metadata
import importlib.resources
import io
import json
import logging
import os
import queue
import random
import re
import signal
import stat
import sys
import threading
import time
import uuid
from pathlib import Path
from typing import Any, NamedTuple
from collections.abc import Callable


MAX_FRAMES = 3_600
MAX_TIMELINE_ACTIONS = 128
MAX_TIMELINE_CHECKPOINTS = 64
MAX_STEP_SAMPLES = 8
MAX_STEP_INPUTS = 64
MAX_INSPECTION_BYTES = 2048
MAX_WATCH_PROBES = 24
MAX_WATCH_STOPS = 8
MAX_WATCH_TERMS = 4
MAX_WATCH_EVENTS = 32
MAX_REACH_PROBES = 32
MAX_REACH_AVOIDS = 6
MAX_REACH_FRAMES = 36_000
MAX_REACH_INPUTS = 1_024
MAX_REACH_BUDGET_MS = 120_000
ACTOR_TOUCH_BYTES = 14
ACTOR_ACTIVE = 0x20
ACTOR_CONTACT_SUBPIXELS = 32
MAX_OAM_OBJECTS = 40
# The four APU channels: name, NR52 status bit, envelope or output-level register (offset from NR10 at 0xFF10).
APU_CHANNELS = (("pulse1", 0, 0x02), ("pulse2", 1, 0x07), ("wave", 2, 0x0C), ("noise", 3, 0x11))
PROTOCOL_VERSION = 1
GB_HZ = 4_194_304
FRAME_DOTS = 70_224
MAX_RECORDING_BYTES = 512 * 1024 * 1024
MAX_RECORDING_FRAMES = 216_000
MAX_RECORDING_WALL_MS = 3_600_000
MAX_RECENT_FRAMES = 64
MAX_CLIP_FRAMES = 600
MAX_MONTAGE_SECONDS = 60
MAX_BRANCH_ID_LENGTH = 100
MAX_CHECKPOINT_LABEL_LENGTH = 160
MAX_OUTCOME_REASON_LENGTH = 2000
MAX_STATE_BYTES = 16 * 1024 * 1024
MAX_RECORDING_EVENTS = 250_000
MAX_SAFE_INTEGER = 9_007_199_254_740_991
MAX_RECORDING_EVENT_BYTES = 32 * 1024 * 1024
MAX_REVIEW_ACTIONS = 4_096
MAX_REVIEW_IMAGES = 8
MAX_REVIEW_METADATA_BYTES = 2 * 1024 * 1024
MAX_REVIEW_FRAME_RECORDS = MAX_FRAMES + MAX_REVIEW_ACTIONS + 1
RECORDING_RESERVE_BYTES = 16 * 1024
MAX_SIBLING_RECORDINGS = 64
MAX_SIBLING_RESERVED_BYTES = 1024 * 1024 * 1024
MAX_RECORDING_BRANCHES = 64
# Each played frame is kept as the first 16 hex digits of its RGBA SHA-256 (8 bytes), so a replay can compare
# every frame, not only the retained images. A 36,000-frame attempt keeps 576 KB of them.
FRAME_HASH_CHARS = 16
FRAME_HASHES = re.compile("(?:[0-9a-f]{16})*")
UNKNOWN_FRAME_HASH = "-" * FRAME_HASH_CHARS
SAVE_SIGNATURE_SYMBOL = re.compile(rb"^DEF _save_signature (0x[0-9A-Fa-f]+)\r?$", re.MULTILINE)
GLOBAL_CHECKSUM = slice(0x14E, 0x150)
DEFAULT_RECORDING_LIMITS = {
    "sampleEveryFrames": 4,
    "recentFrameCount": 12,
    "maxBytes": 64 * 1024 * 1024,
    "maxFrames": 36_000,
    "maxWallTimeMs": 900_000,
}
BUTTONS = frozenset({"a", "b", "up", "down", "left", "right", "start", "select"})
MEMORY_REGIONS = {
    "vram": (0x8000, 0x2000),
    "wram": (0xC000, 0x2000),
    "oam": (0xFE00, 0xA0),
    "hram": (0xFF80, 0x7F),
}


def encoded(value: Any) -> bytes:
    return json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=True).encode("utf8")


def digest(value: bytes) -> str:
    return hashlib.sha256(value).hexdigest()


def bounded_recording_metadata(path: Path, maximum: int) -> bytes:
    # Keep reads bounded even if a file grows after the caller's stat check.
    flags = os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_NONBLOCK", 0)
    with os.fdopen(os.open(path, flags), "rb") as source:
        if not stat.S_ISREG(os.fstat(source.fileno()).st_mode):
            raise ValueError("Recording metadata must be a regular file")
        data = source.read(maximum + 1)
    if len(data) > maximum:
        raise ValueError("Recording metadata exceeds its byte limit")
    return data


# A persistent worker must identify the implementation it actually loaded, not
# replacement source bytes that happen to appear at the same path later.
WORKER_SHA256 = digest(Path(__file__).read_bytes())


def rgba_digest(image: Any) -> str:
    """The SHA-256 of a frame's RGBA pixels: a retained image's rgbaSha256, and each frame's compact hash."""
    return digest(image.convert("RGBA").tobytes())


def recorded_frame_hashes(value: object, frames: int) -> str | None:
    """A recording's compact hashes of `frames` played frames, or None when it kept none (an older recording)."""
    if value is None:
        return None
    if not isinstance(value, str) or len(value) != frames * FRAME_HASH_CHARS or not FRAME_HASHES.fullmatch(value):
        raise ValueError("Recording contains invalid per-frame hashes")
    return value


def recorded_action_hashes(value: object, action: dict[str, Any]) -> str | None:
    """The compact hashes of the frames one normalized action played: none for a button change."""
    if action["type"] == "set_buttons":
        if value is not None:
            raise ValueError("A recorded button change plays no frames to hash")
        return ""
    return recorded_frame_hashes(value, action["frames"])


def host_clock_rtc(rom: bytes) -> bool:
    """Whether the cartridge has a real-time clock, which PyBoy reads from the host's clock."""
    return len(rom) > 0x147 and rom[0x147] in {0x0F, 0x10}


def unstamped_rom_digest(rom: bytes, symbols: bytes) -> str | None:
    """The ROM's SHA-256 without what GB Studio stamps into every build, or None when the symbols place no signature.

    GB Studio's 4-byte `save_signature` hashes the loaded project, whose resources carry their load time, so two
    builds of an unchanged project differ there and in the header's global checksum, and nowhere else. `symbols` are
    the linker symbols the build captured with this ROM (`EmulatorWorker.build_symbols`); the signature's place is
    part of the digest: two ROMs agree only with the signature in the same bank-0 place and every other byte equal."""
    found = SAVE_SIGNATURE_SYMBOL.findall(symbols)
    address = int(found[0], 16) if len(found) == 1 else 0
    if not GLOBAL_CHECKSUM.stop <= address <= 0x4000 - 4 or len(rom) < 0x4000:
        return None
    unstamped = bytearray(rom)
    unstamped[address:address + 4] = bytes(4)
    unstamped[GLOBAL_CHECKSUM] = bytes(2)
    return digest(b"save_signature@%d\n" % address + bytes(unstamped))


def utf16_length(text: str) -> int:
    """The length JavaScript gives text, in UTF-16 code units, as the service measures it: a character past U+FFFF
    counts two."""
    return sum(2 if ord(character) > 0xFFFF else 1 for character in text)


def utf16_prefix(text: str, limit: int) -> str:
    """The longest start of text at most limit UTF-16 code units long, never splitting a character."""
    units = 0
    for index, character in enumerate(text):
        units += 2 if ord(character) > 0xFFFF else 1
        if units > limit:
            return text[:index]
    return text


def bounded_integer(value: object, name: str, minimum: int, maximum: int) -> int:
    if isinstance(value, bool) or not isinstance(value, int) or not minimum <= value <= maximum:
        raise ValueError(f"{name} must be an integer between {minimum} and {maximum}")
    return value


def sha256_string(value: object, name: str) -> str:
    if not isinstance(value, str) or len(value) != 64 or any(character not in "0123456789abcdef" for character in value):
        raise ValueError(f"{name} must be a lowercase SHA-256 digest")
    return value


def recording_branch_id(value: object) -> str:
    if (not isinstance(value, str) or not 11 <= len(value) <= MAX_BRANCH_ID_LENGTH or not value.startswith("branch-")
            or not value[7:].isascii() or not value[7:].isdigit()):
        raise ValueError("An exact recording branchId is required")
    return value


def cross_build_restore(value: object, prefix_length: int) -> dict[str, Any]:
    """A branch's first restore from a checkpoint of another build: the action it followed and that build's ROM."""
    if (not isinstance(value, dict) or set(value) != {"actionIndex", "romSha256"} or not isinstance(value["romSha256"], str)
            or len(value["romSha256"]) != 64 or any(character not in "0123456789abcdef" for character in value["romSha256"])):
        raise ValueError("A recording branch's cross-build restore is invalid")
    bounded_integer(value["actionIndex"], "cross-build restore action index", 0, prefix_length)
    return dict(value)


def recording_prefix_pin(value: object) -> dict[str, Any]:
    if not isinstance(value, dict) or set(value) != {"eventCount", "eventDigest", "byteLength", "sha256"}:
        raise ValueError("A recording prefix pin requires eventCount, eventDigest, byteLength, and sha256")
    return {
        "eventCount": bounded_integer(value.get("eventCount"), "prefix event count", 1, MAX_RECORDING_EVENTS),
        "eventDigest": sha256_string(value.get("eventDigest"), "prefix event digest"),
        "byteLength": bounded_integer(value.get("byteLength"), "prefix byte length", 1, MAX_RECORDING_BYTES),
        "sha256": sha256_string(value.get("sha256"), "prefix SHA-256"),
    }


def review_options(value: dict[str, Any]) -> dict[str, Any]:
    allowed = {"recordingPath", "sessionId", "branchId", "fromActionIndex", "toActionIndex",
               "fromFrame", "toFrame", "prefixPin", "maxImages"}
    if set(value) - allowed:
        raise ValueError("Unknown recording review options")
    session_id = value.get("sessionId")
    if not isinstance(session_id, str) or len(session_id) != 32 or any(character not in "0123456789abcdef" for character in session_id):
        raise ValueError("Recording review requires an exact sessionId")
    branch_id = recording_branch_id(value.get("branchId"))
    start = bounded_integer(value.get("fromActionIndex"), "fromActionIndex", 0, MAX_SAFE_INTEGER)
    end = bounded_integer(value.get("toActionIndex"), "toActionIndex", 0, MAX_SAFE_INTEGER)
    if not start <= end <= start + MAX_REVIEW_ACTIONS:
        raise ValueError(f"Review requires an ordered interval of at most {MAX_REVIEW_ACTIONS} normalized actions; narrow the interval")
    result = {"sessionId": session_id, "branchId": branch_id, "fromActionIndex": start, "toActionIndex": end,
              "maxImages": bounded_integer(value.get("maxImages", 4), "review image limit", 1, MAX_REVIEW_IMAGES)}
    if ("fromFrame" in value) != ("toFrame" in value):
        raise ValueError("Review frame bounds must be supplied together")
    if "fromFrame" in value:
        start_frame = bounded_integer(value["fromFrame"], "fromFrame", 0, MAX_RECORDING_FRAMES)
        end_frame = bounded_integer(value["toFrame"], "toFrame", 0, MAX_RECORDING_FRAMES)
        if not start_frame <= end_frame <= start_frame + MAX_FRAMES:
            raise ValueError(f"Review requires an ordered interval of at most {MAX_FRAMES} native frames; narrow the interval")
        result.update(fromFrame=start_frame, toFrame=end_frame)
    if "prefixPin" in value:
        result["prefixPin"] = recording_prefix_pin(value["prefixPin"])
    return result


def recording_limits(value: object) -> dict[str, int]:
    if not isinstance(value, dict):
        raise ValueError("The recording option must be an object or false")
    unknown = set(value) - (set(DEFAULT_RECORDING_LIMITS) | {"outputPath"})
    if unknown:
        raise ValueError(f"Unknown recording options: {', '.join(sorted(unknown))}")
    bounds = {
        "sampleEveryFrames": (1, MAX_FRAMES),
        "recentFrameCount": (1, MAX_RECENT_FRAMES),
        "maxBytes": (64 * 1024, MAX_RECORDING_BYTES),
        "maxFrames": (1, MAX_RECORDING_FRAMES),
        "maxWallTimeMs": (1, MAX_RECORDING_WALL_MS),
    }
    return {
        key: bounded_integer(value.get(key, default), key, *bounds[key])
        for key, default in DEFAULT_RECORDING_LIMITS.items()
    }


class RecordingLimitError(RuntimeError):
    pass


class SessionCancelled(RuntimeError):
    pass


class ReachOutOfTime(Exception):
    pass


class RequestValidationError(ValueError):
    """A rejected request has not changed the emulator or its recording."""


class NativeFrameAccountingError(RuntimeError):
    """Only the prefix before an unauthenticated native tick is known."""

    def __init__(self, message: str, *, start_frame: int, confirmed_frame: int,
                 sampled_buttons: set[str]) -> None:
        super().__init__(message)
        self.start_frame = start_frame
        self.confirmed_frame = confirmed_frame
        self.sampled_buttons = sorted(sampled_buttons)
        self.requested_frames: int | None = None


def native_accounting_error(error: BaseException) -> NativeFrameAccountingError | None:
    seen: set[int] = set()
    cause: BaseException | None = error
    while cause is not None and id(cause) not in seen:
        if isinstance(cause, NativeFrameAccountingError):
            return cause
        seen.add(id(cause))
        cause = cause.__cause__ if cause.__cause__ is not None else cause.__context__
    return None


def directory_bytes(root: Path) -> int:
    """Count only regular files; recording directories must never contain links."""
    total = 0
    count = 0
    for directory, subdirectories, files in os.walk(root, followlinks=False):
        for name in subdirectories + files:
            path = Path(directory) / name
            if path.is_symlink():
                raise ValueError("Recording files and directories must not be symbolic links")
        for name in files:
            path = Path(directory) / name
            if not path.is_file():
                raise ValueError("Recording artifacts must be regular files")
            total += path.stat().st_size
            count += 1
            if total > MAX_RECORDING_BYTES or count > MAX_RECORDING_EVENTS:
                raise RecordingLimitError("Recording storage exceeds the supported limit")
    return total


def _archive_identity(value: Any) -> tuple[Any, ...]:
    return tuple(getattr(value, key) for key in ("st_dev", "st_ino", "st_mode", "st_uid", "st_gid", "st_nlink", "st_size", "st_mtime_ns", "st_ctime_ns"))


def _archive_owned(value: Any) -> None:
    if not hasattr(os, "getuid") or value.st_uid != os.getuid() or value.st_mode & 0o7022 or stat.S_ISLNK(value.st_mode):
        raise ValueError("Recording archive requires owned paths without special or writable-by-others permission bits")


def _archive_bytes(path: Path, maximum: int) -> bytes:
    before = path.lstat()
    _archive_owned(before)
    if not stat.S_ISREG(before.st_mode) or before.st_nlink != 1 or before.st_size > maximum:
        raise ValueError("Invalid archive metadata file")
    descriptor = os.open(path, os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_NONBLOCK", 0))
    try:
        if _archive_identity(before) != _archive_identity(os.fstat(descriptor)):
            raise ValueError("Archive metadata identity changed")
        chunks = []
        size = 0
        while True:
            chunk = os.read(descriptor, min(65536, before.st_size + 1 - size))
            if not chunk:
                break
            size += len(chunk)
            if size > before.st_size:
                raise ValueError("Archive metadata grew")
            chunks.append(chunk)
        if size != before.st_size or _archive_identity(before) != _archive_identity(os.fstat(descriptor)) or _archive_identity(before) != _archive_identity(path.lstat()):
            raise ValueError("Archive metadata changed")
        return b"".join(chunks)
    finally:
        os.close(descriptor)


def recording_archive_inventory(root: Path, resolve_path: Any) -> dict[str, Any]:
    if resolve_path(str(root), existing=True) != root or root.resolve(strict=True) != root:
        raise ValueError("Archive root is redirected")
    rows = []
    total = 0
    count = 0
    def visit(path: Path) -> None:
        nonlocal total, count
        before = path.lstat()
        _archive_owned(before)
        count += 1
        if count > 20000:
            raise ValueError("Recording member limit exceeded")
        name = "" if path == root else path.relative_to(root).as_posix()
        if stat.S_ISDIR(before.st_mode):
            rows.append([name, "directory", stat.S_IMODE(before.st_mode)])
            for child in sorted(os.listdir(path), key=lambda value: value.encode("utf-8")):
                visit(path / child)
        else:
            if not stat.S_ISREG(before.st_mode) or before.st_nlink != 1:
                raise ValueError("Recording contains a linked or non-regular member")
            total += before.st_size
            if total > MAX_RECORDING_BYTES:
                raise ValueError("Recording archive byte limit exceeded")
            descriptor = os.open(path, os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_NONBLOCK", 0))
            try:
                if _archive_identity(before) != _archive_identity(os.fstat(descriptor)):
                    raise ValueError("Recording member identity changed")
                hashed = hashlib.sha256()
                size = 0
                while True:
                    chunk = os.read(descriptor, 65536)
                    if not chunk:
                        break
                    size += len(chunk)
                    if size > before.st_size:
                        raise ValueError("Recording member grew")
                    hashed.update(chunk)
                if size != before.st_size or _archive_identity(before) != _archive_identity(os.fstat(descriptor)):
                    raise ValueError("Recording member changed")
                rows.append([name, "file", stat.S_IMODE(before.st_mode), size, hashed.hexdigest()])
            finally:
                os.close(descriptor)
        if _archive_identity(before) != _archive_identity(path.lstat()):
            raise ValueError("Recording changed during inventory")
    visit(root)
    for marker in (".gitignore", ".npmignore"):
        if _archive_bytes(root / marker, 2) != b"*\n":
            raise ValueError("Recording package-protection marker differs")
    return {"digest": digest(json.dumps(rows, ensure_ascii=False, separators=(",", ":")).encode("utf-8")), "bytes": total, "entries": count}


def recording_archive_origin(root: Path, resolve_path: Any) -> Path | None:
    container = root.parent
    archive_root = container.parent
    if root.name != "recording" or archive_root.name != "recording-archives" or archive_root.parent.name != "artifacts":
        return None
    try:
        if str(uuid.UUID(container.name)) != container.name:
            raise ValueError("Invalid archive container identity")
    except (ValueError, AttributeError):
        raise ValueError("Invalid archive container identity") from None
    mapping_path = container / "mapping.json"
    if resolve_path(str(mapping_path), existing=True) != mapping_path or mapping_path.resolve(strict=True) != mapping_path:
        raise ValueError("Archive mapping is redirected")
    raw = _archive_bytes(mapping_path, 4096)
    value = json.loads(raw)
    if not isinstance(value, dict) or set(value) != {"schemaVersion", "originalPath", "archivePath", "sessionId", "manifestSha256", "inventory"} or type(value["schemaVersion"]) is not int or value["schemaVersion"] != 1 or value["archivePath"] != str(root) or not isinstance(value["originalPath"], str):
        raise ValueError("Invalid archive mapping")
    if not isinstance(value["sessionId"], str) or len(value["sessionId"]) != 32 or any(c not in "0123456789abcdef" for c in value["sessionId"]):
        raise ValueError("Invalid archive session identity")
    sha256_string(value["manifestSha256"], "archive manifest")
    original = Path(value["originalPath"])
    if not original.is_absolute() or original.is_relative_to(archive_root) or archive_root.is_relative_to(original) or resolve_path(str(original), existing=True) != original or original.resolve(strict=True) != original:
        raise ValueError("Invalid original recording reference")
    before = original.lstat()
    _archive_owned(before)
    if not stat.S_ISDIR(before.st_mode) or stat.S_IMODE(before.st_mode) != 0o700 or sorted(os.listdir(original)) != [".gitignore", ".npmignore", ".recording-archive.json"]:
        raise ValueError("Archive reference directory differs")
    for marker in (".gitignore", ".npmignore"):
        if _archive_bytes(original / marker, 2) != b"*\n":
            raise ValueError("Archive reference marker differs")
    pointer = original / ".recording-archive.json"
    if stat.S_IMODE(mapping_path.lstat().st_mode) != 0o600 or stat.S_IMODE(pointer.lstat().st_mode) != 0o600 or _archive_bytes(pointer, 4096) != raw:
        raise ValueError("Archive mapping copies differ")
    if recording_archive_inventory(root, resolve_path) != value["inventory"]:
        raise ValueError("Archived recording bytes or modes changed")
    manifest = _archive_bytes(root / "recording.json", 1024 * 1024)
    if digest(manifest) != value["manifestSha256"] or json.loads(manifest).get("sessionId") != value["sessionId"]:
        raise ValueError("Archived recording provenance changed")
    if _archive_identity(before) != _archive_identity(original.lstat()) or _archive_bytes(mapping_path, 4096) != raw or _archive_bytes(pointer, 4096) != raw:
        raise ValueError("Archive mapping changed during reading")
    return original


def artifact_usage(root: Path, resolve_path: Any) -> int:
    total = directory_bytes(root)
    original_root = recording_archive_origin(root, resolve_path)
    ledger = root / "derived.jsonl"
    if ledger.exists():
        if ledger.stat().st_size > 1024 * 1024:
            raise RecordingLimitError("The derived-artifact ledger exceeds its limit")
        for line in bounded_recording_metadata(ledger, 1024 * 1024).splitlines():
            row = json.loads(line)
            path = resolve_path(row.get("path"), existing=False)
            size = bounded_integer(row.get("bytes"), "derived artifact size", 0, MAX_RECORDING_BYTES)
            if not path.is_relative_to(root) and not (original_root is not None and path.is_relative_to(original_root)):
                # Retain reservations even if callers remove an external derived artifact.
                total += size
    return total


def check_recording_quota(parent: Path, max_bytes: int) -> None:
    """Bound the retained attempts in one folder, without silently deleting someone else's evidence."""
    if not parent.is_dir():
        return
    reservations = 0
    siblings = 0
    for entry in parent.iterdir():
        manifest = entry / "recording.json"
        if entry.is_dir() and not entry.is_symlink() and manifest.is_file() and not manifest.is_symlink():
            try:
                body = json.loads(manifest.read_bytes())
                if body.get("kind") == "gb-studio-playtest":
                    siblings += 1
                    reservations += bounded_integer(body.get("limits", {}).get("maxBytes"), "recording reservation", 64 * 1024, MAX_RECORDING_BYTES)
            except (ValueError, OSError, TypeError):
                raise RecordingLimitError("A neighboring recording has invalid quota metadata")
    if siblings >= MAX_SIBLING_RECORDINGS or reservations + max_bytes > MAX_SIBLING_RESERVED_BYTES:
        raise RecordingLimitError("Retained recording quota reached; explicitly archive or remove an old recording")


class Recording:
    """A small append-only journal. No ROM, source, or user save is copied here."""

    def __init__(
        self, root: Path, *, limits: dict[str, int], rom: dict[str, Any],
        runtime: dict[str, Any], initial_frames: int, resolve_path: Any,
    ) -> None:
        self.root = root
        self.limits = limits
        self.resolve_path = resolve_path
        self.session_id = uuid.uuid4().hex
        self.branch_id = "branch-0001"
        self.status = "recording"
        self.failure: str | None = None
        self.outcome: str | None = None
        self.reason: str | None = None
        self.total_frames = 0
        self.frame = 0
        self.sequence = 0
        self.event_digest = "0" * 64
        self.event_bytes = 0
        self.event_hasher = hashlib.sha256()
        self.committed_frame = 0
        self.committed_branch_id = self.branch_id
        self.committed_action_index = 0
        self.bytes_used = 0
        self.pending_frames = 0
        self.pending_start = 0
        self.pending_source = "manual"
        self.pending_hashes: list[str] = []
        self.boot_hashes: list[str] = []
        self.replay_of: dict[str, Any] | None = None
        self.initial_frames = 0
        self.boot_finished = False
        self.rom = rom
        self.runtime = runtime
        self.branches: dict[str, dict[str, Any]] = {
            self.branch_id: {"actions": [], "evidence": [], "frame": 0, "bootHashes": None, "frameHashes": [],
                             "startingCondition": {"type": "clean-boot", "initialFrames": initial_frames, "cgb": rom["cgb"]}}
        }
        self.checkpoints: dict[str, dict[str, Any]] = {}
        self.recent: deque[dict[str, Any]] = deque(maxlen=limits["recentFrameCount"])
        self.root.parent.mkdir(parents=True, exist_ok=True)
        check_recording_quota(self.root.parent, limits["maxBytes"])
        self.root.mkdir(mode=0o700, exist_ok=False)
        (self.root / "frames").mkdir(mode=0o700)
        (self.root / "checkpoints").mkdir(mode=0o700)
        # A caller may choose a recording beneath an otherwise packaged source
        # directory. Local evidence must never become git/npm content by accident.
        self.write_new(self.root / ".gitignore", b"*\n")
        self.write_new(self.root / ".npmignore", b"*\n")
        self.header = {
            "schemaVersion": 1, "kind": "gb-studio-playtest", "sessionId": self.session_id,
            "createdAt": datetime.now(UTC).isoformat(), "rom": rom, "runtime": runtime,
            "startingCondition": self.branches[self.branch_id]["startingCondition"], "limits": limits,
        }
        self._write_manifest("recording")
        self.append("header", **{key: value for key, value in self.header.items() if key != "kind"})

    def check_budget(self, additional: int, *, emergency: bool = False) -> None:
        ceiling = self.limits["maxBytes"] - (0 if emergency else RECORDING_RESERVE_BYTES)
        if self.bytes_used + additional > ceiling:
            raise RecordingLimitError("Recording byte limit reached; the attempt was retained")
        if self.sequence >= MAX_RECORDING_EVENTS - (0 if emergency else 4):
            raise RecordingLimitError("Recording event limit reached; the attempt was retained")

    def write_new(self, path: Path, data: bytes, *, emergency: bool = False) -> None:
        self.check_budget(len(data), emergency=emergency)
        canonical = self.resolve_path(str(path), existing=False)
        if canonical != path or not canonical.is_relative_to(self.root):
            raise ValueError("Recording writes must remain inside their original directory")
        path.parent.mkdir(parents=True, exist_ok=True)
        with path.open("xb") as output:
            output.write(data)
        self.bytes_used += len(data)

    def append(self, kind: str, *, emergency: bool = False, **body: Any) -> dict[str, Any]:
        if self.status != "recording" and kind != "finish":
            raise RuntimeError("The recording is finalized and immutable")
        row = {"sequence": self.sequence + 1, "previousDigest": self.event_digest,
               "kind": kind, "branchId": self.branch_id, "frame": self.frame, **body}
        row["digest"] = digest(encoded(row))
        data = encoded(row) + b"\n"
        self.check_budget(len(data), emergency=emergency)
        event_path = self.root / "events.jsonl"
        if self.resolve_path(str(event_path), existing=False) != event_path or event_path.is_symlink():
            raise ValueError("The recording event path changed")
        with event_path.open("ab") as output:
            if os.fstat(output.fileno()).st_size != self.event_bytes:
                raise ValueError("The recording event prefix changed before append")
            if output.write(data) != len(data):
                raise OSError("The recording event could not be appended completely")
            output.flush()
            if os.fstat(output.fileno()).st_size != self.event_bytes + len(data):
                raise ValueError("The recording event prefix changed during append")
        self.bytes_used += len(data)
        self.sequence += 1
        self.event_digest = row["digest"]
        # Advance this cursor only after the actual append has completed. It is
        # deliberately not a hash of reserialized events or a manifest snapshot.
        self.event_bytes += len(data)
        self.event_hasher.update(data)
        self.committed_frame = row["frame"]
        self.committed_branch_id = row["branchId"]
        if kind == "action":
            self.committed_action_index = row["actionIndex"]
        elif kind == "branch":
            self.committed_action_index = len(row["prefixActions"])
        return row

    def committed_cursor(self) -> dict[str, Any] | None:
        branch = self.branches.get(self.branch_id)
        if (self.status != "recording" or not self.boot_finished or self.pending_frames
                or branch is None or self.sequence == 0 or self.committed_frame != self.frame
                or self.committed_branch_id != self.branch_id
                or self.committed_action_index != len(branch["actions"])):
            return None
        return {"recordingPath": str(self.root), "sessionId": self.session_id, "branchId": self.branch_id,
                "frame": self.frame, "actionIndex": self.committed_action_index,
                "prefixPin": {"eventCount": self.sequence, "eventDigest": self.event_digest,
                              "byteLength": self.event_bytes, "sha256": self.event_hasher.hexdigest()}}

    def _write_manifest(self, status: str) -> None:
        path = self.root / "recording.json"
        previous_size = path.stat().st_size if path.exists() else 0
        body = {**self.header, **self.snapshot(), "status": status}
        # bytesUsed includes the manifest itself, including the digits of that count.
        for _ in range(4):
            data = encoded(body) + b"\n"
            body["bytesUsed"] = self.bytes_used - previous_size + len(data)
        data = encoded(body) + b"\n"
        self.check_budget(max(0, len(data) - previous_size), emergency=True)
        temporary = self.root / f".recording-{uuid.uuid4().hex}.tmp"
        if self.resolve_path(str(path), existing=False) != path or path.is_symlink():
            raise ValueError("The recording manifest path changed")
        try:
            with temporary.open("xb") as output:
                output.write(data)
            temporary.replace(path)
        finally:
            temporary.unlink(missing_ok=True)
        self.bytes_used += len(data) - previous_size

    def snapshot(self) -> dict[str, Any]:
        result = {
            "recordingPath": str(self.root), "sessionId": self.session_id, "status": self.status,
            "branchId": self.branch_id, "frame": self.frame, "totalFrames": self.total_frames,
            "bytesUsed": self.bytes_used, "limits": self.limits, "eventCount": self.sequence,
            "eventDigest": self.event_digest,
            "branches": [{"branchId": name, "frame": branch["frame"],
                          **({"parentBranchId": branch["parentBranchId"]} if "parentBranchId" in branch else {}),
                          **({"sourceSessionId": branch["sourceSessionId"]} if "sourceSessionId" in branch else {}),
                          **({"checkpointId": branch["checkpointId"]} if "checkpointId" in branch else {})}
                         for name, branch in self.branches.items()],
        }
        if self.failure is not None:
            result["failure"] = self.failure
        if self.outcome is not None:
            result["outcome"] = self.outcome
        if self.reason is not None:
            result["reason"] = self.reason
        return result

    def action(self, action: dict[str, Any], *, start_frame: int | None = None, source: str = "manual",
               emergency: bool = False, frame_hashes: str | None = None) -> None:
        branch = self.branches[self.branch_id]
        index = len(branch["actions"]) + 1
        self.append("action", action=action, actionIndex=index, source=source, emergency=emergency,
                    **({"startFrame": start_frame} if start_frame is not None else {}),
                    **({"frameHashes": frame_hashes} if frame_hashes is not None else {}))
        branch["actions"].append(action)
        branch["frameHashes"].append("" if action["type"] == "set_buttons" else frame_hashes)
        branch["frame"] = self.frame

    def flush_steps(self, *, emergency: bool = False) -> None:
        if self.pending_frames:
            frames, start, source = self.pending_frames, self.pending_start, self.pending_source
            self.action({"type": "step", "frames": frames}, start_frame=start, source=source, emergency=emergency,
                        frame_hashes="".join(self.pending_hashes))
            self.pending_frames = 0
            self.pending_hashes.clear()

    def advanced(self, frame: int, *, source: str, initial: bool, pixels: str) -> None:
        """Account one played frame, keeping the compact hash of its RGBA pixels (`pixels`, their SHA-256)."""
        if not initial and self.pending_frames and (source != self.pending_source or self.pending_frames >= MAX_FRAMES):
            self.flush_steps()
        self.total_frames += 1
        self.frame = frame
        self.branches[self.branch_id]["frame"] = frame
        if initial:
            self.initial_frames = frame
            self.boot_hashes.append(pixels[:FRAME_HASH_CHARS])
            return
        if not self.pending_frames:
            self.pending_start = frame - 1
            self.pending_source = source
        self.pending_frames += 1
        self.pending_hashes.append(pixels[:FRAME_HASH_CHARS])

    def record_frame(self, image: Any, *, reason: str, emergency: bool = False) -> dict[str, Any]:
        self.flush_steps(emergency=emergency)
        branch = self.branches[self.branch_id]
        image = image.convert("RGBA")
        raw_hash = digest(image.tobytes())
        index = len(branch["actions"])
        if branch["evidence"]:
            previous = branch["evidence"][-1]
            if previous["frame"] == self.frame and previous["actionIndex"] == index and previous["rgbaSha256"] == raw_hash:
                return previous
        buffer = io.BytesIO()
        image.save(buffer, format="PNG")
        data = buffer.getvalue()
        image_hash = digest(data)
        file = f"frames/{image_hash}.png"
        output = self.root / file
        if emergency:
            # Keep room for a complete failure/footer even if the last image is
            # unusually incompressible. Missing evidence is then reported, never fabricated.
            footer_reserve = len(encoded(self.header)) + len(encoded(self.snapshot())) + 4096
            self.check_budget((0 if output.exists() else len(data)) + footer_reserve + 1024, emergency=True)
        if output.exists():
            if output.is_symlink() or digest(output.read_bytes()) != image_hash:
                raise RuntimeError("A retained recording frame changed")
        else:
            self.write_new(output, data, emergency=emergency)
        row = self.append("frame", file=file, sha256=image_hash, rgbaSha256=raw_hash,
                          width=image.width, height=image.height, actionIndex=index, reason=reason, emergency=emergency)
        evidence = {key: row[key] for key in ("sequence", "branchId", "frame", "sha256", "rgbaSha256", "width", "height", "actionIndex")}
        evidence["path"] = str(output)
        branch["evidence"].append(evidence)
        self.recent.append(evidence)
        return evidence

    def boot_complete(self) -> None:
        if self.boot_finished:
            return
        condition = {"type": "clean-boot", "initialFrames": self.initial_frames, "cgb": self.rom["cgb"]}
        hashes = "".join(self.boot_hashes)
        complete = len(hashes) == self.initial_frames * FRAME_HASH_CHARS
        self.branches[self.branch_id]["startingCondition"] = condition
        self.branches[self.branch_id]["bootHashes"] = hashes if complete else None
        self.append("boot_complete", startingCondition=condition, **({"frameHashes": hashes} if complete else {}))
        self.boot_finished = True

    def replayed(self, provenance: dict[str, Any]) -> None:
        """Keep which attempt, branch, ROM and action boundary this attempt replayed."""
        self.append("replay", **provenance)
        self.replay_of = provenance

    def failure_event(self, message: str, *, method: str = "runtime") -> None:
        if self.status == "recording":
            self.append("failure", message=message[:2000], method=method[:100], emergency=True)

    def finish(self, status: str, *, failure: str | None = None,
               outcome: str | None = None, reason: str | None = None) -> None:
        if self.status != "recording":
            return
        self.flush_steps(emergency=True)
        self.failure = failure[:2000] if failure is not None else None
        self.outcome = outcome
        self.reason = reason
        self.append("finish", status=status, totalFrames=self.total_frames,
                    **({"failure": self.failure} if self.failure is not None else {}),
                    **({"outcome": outcome} if outcome is not None else {}),
                    **({"reason": reason} if reason is not None else {}), emergency=True)
        self.status = status
        self._write_manifest(status)


def normalized_recorded_action(value: object) -> dict[str, Any]:
    if not isinstance(value, dict):
        raise ValueError("Recording contains an invalid normalized action")
    if value.get("type") == "step" and set(value) == {"type", "frames"}:
        return {"type": "step", "frames": bounded_integer(value["frames"], "recorded step", 1, MAX_FRAMES)}
    if value.get("type") == "set_buttons" and set(value) == {"type", "buttons"}:
        return {"type": "set_buttons", "buttons": recorded_buttons(value["buttons"])}
    raise ValueError("Recording contains an unsupported normalized action")


def recorded_buttons(value: object) -> list[str]:
    if (not isinstance(value, list) or len(value) > len(BUTTONS)
            or any(not isinstance(button, str) or button not in BUTTONS for button in value)
            or len(set(value)) != len(value)):
        raise ValueError("Recording contains an invalid controller button set")
    return list(value)


class RecordingReviewSelection:
    """Select bounded metadata from read_recording's authenticated event stream.

    This does not read or write a journal, invoke the emulator, or infer physical
    delivery from a normalized action. In particular, a branch's copied prefix
    does not contain the source journal's controller-delivery records.
    """

    def __init__(self, options: dict[str, Any]) -> None:
        self.options = options
        self.session_id = options["sessionId"]
        self.branch_id = options["branchId"]
        self.start = options["fromActionIndex"]
        self.end = options["toActionIndex"]
        self.inputs: list[dict[str, Any]] = []
        self.frames: list[dict[str, Any]] = []
        self.physical_events: list[dict[str, Any]] = []
        self.uncertainties: list[dict[str, Any]] = []
        self.prior_failure: dict[str, Any] | None = None
        self.metadata_bytes = 0
        self.found_branch = False
        self.boot_complete = False
        self.action_count = 0
        self.action_frame = 0
        self.boundaries: dict[int, int] = {}
        self.action_frames: dict[int, int] = {}
        self.normalized_buttons: list[str] = []
        self.initial_buttons: list[str] = []
        self.matched_controllers: set[int] = set()
        self.last_action: dict[str, Any] | None = None
        self.prefix_state: dict[str, Any] | None = None

    def retain(self, destination: list[dict[str, Any]], value: dict[str, Any]) -> None:
        self.metadata_bytes += len(encoded(value)) + 1
        if self.metadata_bytes > MAX_REVIEW_METADATA_BYTES:
            raise ValueError("Review metadata exceeds 2 MiB; narrow the interval")
        destination.append(value)

    def event_identity(self, row: dict[str, Any], event_digest: str) -> dict[str, Any]:
        return {"sessionId": self.session_id, "branchId": self.branch_id,
                "sequence": row["sequence"], "digest": event_digest}

    def begin_branch(self, condition: dict[str, Any], *, imported: bool) -> None:
        if condition.get("type") != "clean-boot":
            raise ValueError("Review requires a supported recorded starting condition")
        self.found_branch = True
        self.boot_complete = imported
        self.action_count = 0
        self.action_frame = bounded_integer(condition.get("initialFrames"), "recorded boot frames", 0, MAX_FRAMES)
        self.boundaries[0] = self.action_frame

    def action(self, action: object, index: int, *, origin: dict[str, Any], source: str,
               frame: int | None = None, start_frame: int | None = None) -> None:
        normalized = normalized_recorded_action(action)
        if index != self.action_count + 1:
            raise ValueError("Review controller action indices are inconsistent")
        start = self.action_frame
        end = start + (normalized["frames"] if normalized["type"] == "step" else 0)
        if end > MAX_RECORDING_FRAMES or (frame is not None and frame != end) or (start_frame is not None and start_frame != start):
            raise ValueError("Review controller action frames are inconsistent")
        self.action_count = index
        self.action_frame = end
        if normalized["type"] == "set_buttons":
            self.normalized_buttons = list(normalized["buttons"])
        if index == self.start:
            self.initial_buttons = list(self.normalized_buttons)
        if index in {self.start, self.end}:
            self.boundaries[index] = end
        if self.start <= index <= self.end:
            self.action_frames[index] = end
        if self.start < index <= self.end:
            self.retain(self.inputs, {"actionIndex": index, "startFrame": start, "frame": end,
                                      "action": normalized, "source": source, "origin": origin})

    def frame(self, item: dict[str, Any], *, origin: dict[str, Any]) -> None:
        index = bounded_integer(item.get("actionIndex"), "recorded frame action index", 0, self.action_count)
        frame = bounded_integer(item.get("frame"), "recorded evidence frame", 0, MAX_RECORDING_FRAMES)
        if not self.start <= index <= self.end:
            return
        if (index > 0 and self.action_frames.get(index) != frame) or (index == 0 and frame > self.boundaries[0]):
            raise ValueError("Recorded review image differs from its normalized action boundary")
        if "fromFrame" in self.options and not self.options["fromFrame"] <= frame <= self.options["toFrame"]:
            return
        if item.get("width") != 160 or item.get("height") != 144:
            raise ValueError("Recorded review images must have native 160x144 dimensions")
        locator = (f"event-{origin['event']['sequence']}" if origin["kind"] == "direct"
                   else f"import-{origin['importEvent']['sequence']}-prefix-{origin['prefixOrdinal']}")
        if len(self.frames) >= MAX_REVIEW_FRAME_RECORDS:
            raise ValueError("Review retained-image metadata exceeds its limit; narrow the interval")
        # Only at most maxImages of these records enter the response metadata.
        # A 3,600-tick step can legitimately create 3,600 normalized actions and
        # frame records; candidate metadata must not count as 3,600 returned PNGs.
        self.frames.append({"sessionId": self.session_id, "branchId": self.branch_id,
                                 "evidenceId": f"{self.session_id}/{self.branch_id}/{locator}",
                                 "sequence": bounded_integer(item.get("sequence"), "recorded frame sequence", 1, MAX_RECORDING_EVENTS),
                                 "frame": frame, "actionIndex": index, "path": item["path"],
                                 "sha256": sha256_string(item.get("sha256"), "recorded PNG SHA-256"),
                                 "rgbaSha256": sha256_string(item.get("rgbaSha256"), "recorded RGBA SHA-256"),
                            "width": 160, "height": 144, "origin": origin})

    def accept(self, row: dict[str, Any], event_digest: str, branches: dict[str, dict[str, Any]]) -> None:
        kind = row["kind"]
        if kind == "header" and row.get("sessionId") != self.session_id:
            raise ValueError("The requested recording sessionId differs from its authenticated header")
        if row.get("branchId") != self.branch_id:
            return
        identity = self.event_identity(row, event_digest)
        if kind == "header":
            self.begin_branch(row["startingCondition"], imported=False)
        elif kind == "boot_complete":
            self.boot_complete = True
            self.action_frame = bounded_integer(row["frame"], "recorded boot frame", 0, MAX_FRAMES)
            self.boundaries[0] = self.action_frame
        elif kind == "branch":
            self.begin_branch(row["startingCondition"], imported=True)
            prefix = row.get("prefixActions")
            if not isinstance(prefix, list):
                raise ValueError("The imported action prefix must be an array")
            source_session = row.get("sourceSessionId")
            source_branch = recording_branch_id(row.get("parentBranchId"))
            if (not isinstance(source_session, str) or len(source_session) != 32
                    or any(character not in "0123456789abcdef" for character in source_session)):
                raise ValueError("The imported recording prefix identity is invalid")
            for ordinal, action in enumerate(prefix, 1):
                self.action(action, ordinal, source="imported-prefix",
                            origin={"kind": "imported-prefix", "importEvent": identity, "prefixOrdinal": ordinal,
                                    "sourceSessionId": source_session, "sourceBranchId": source_branch})
            if self.action_frame != row["frame"]:
                raise ValueError("The imported action prefix does not reach its recorded branch frame")
            for ordinal, item in enumerate(branches[self.branch_id]["evidence"], 1):
                source_branch_id = recording_branch_id(item.get("sourceBranchId", source_branch))
                self.frame(item, origin={"kind": "imported-prefix", "importEvent": identity, "prefixOrdinal": ordinal,
                                         "sourceSessionId": source_session, "sourceBranchId": source_branch_id,
                                         "copiedSequence": item["sequence"]})
        elif kind == "action":
            source = row.get("source", "manual")
            if source not in {"manual", "clock"}:
                raise ValueError("The recorded action has an unsupported input source")
            self.action(row["action"], row["actionIndex"], source=source,
                        origin={"kind": "direct", "event": identity}, frame=row["frame"],
                        start_frame=row.get("startFrame"))
            self.last_action = {"sequence": row["sequence"], "actionIndex": row["actionIndex"],
                                "frame": row["frame"], "action": row["action"]}
        elif kind == "frame":
            self.frame(branches[self.branch_id]["evidence"][-1], origin={"kind": "direct", "event": identity})
        elif kind == "controller":
            releases = recorded_buttons(row.get("releases"))
            presses = recorded_buttons(row.get("presses"))
            active = recorded_buttons(row.get("activeButtons"))
            bounded_integer(row.get("appliesBeforeFrame"), "controller delivery frame", 1, MAX_RECORDING_FRAMES + 1)
            if set(releases) & set(presses) or row.get("appliesBeforeFrame") != row["frame"] + 1:
                raise ValueError("Recorded controller-delivery metadata is inconsistent")
            previous = self.last_action
            associated = (previous is not None and previous["sequence"] == row["sequence"] - 1
                          and previous["frame"] == row["frame"]
                          and previous["action"] == {"type": "set_buttons", "buttons": active})
            action_index = previous["actionIndex"] if associated else None
            if ((action_index is not None and self.start < action_index <= self.end)
                    or (action_index is None and self.start <= self.action_count <= self.end)):
                self.retain(self.physical_events, {"event": identity, "actionIndex": action_index,
                                                  "atActionIndex": self.action_count, "frame": row["frame"],
                                                  "appliesBeforeFrame": row["appliesBeforeFrame"],
                                                  "releases": releases, "presses": presses, "activeButtons": active})
                if action_index is not None:
                    self.matched_controllers.add(action_index)
                else:
                    self.retain(self.uncertainties, {"kind": "unassociated-controller-event", "event": identity,
                                                     "actionIndex": self.action_count, "frame": row["frame"]})
        elif kind == "failure":
            # A partially delivered set_buttons can fail before either journal
            # record is appended. Its unknown edges must not be reconstructed
            # from a later normalized action (or exposed as a raw error log).
            boundary = {"kind": "failure-boundary", "event": identity,
                        "actionIndex": self.action_count, "frame": row["frame"]}
            if self.action_count < self.start:
                self.prior_failure = boundary
            elif self.action_count <= self.end:
                self.retain(self.uncertainties, boundary)

    def freeze(self, branches: dict[str, dict[str, Any]]) -> None:
        branch = branches.get(self.branch_id)
        if branch is None or not self.found_branch:
            raise ValueError("The requested recording branch does not exist in the committed prefix")
        if self.end > self.action_count:
            raise ValueError("The requested action interval exceeds the committed recording prefix")
        if not self.boot_complete and self.action_count == 0:
            self.boundaries[0] = branch["frame"]
        start_frame = self.boundaries[self.start]
        end_frame = self.boundaries[self.end]
        if not start_frame <= end_frame <= start_frame + MAX_FRAMES:
            raise ValueError(f"Review spans more than {MAX_FRAMES} native frames; narrow the interval")
        if "fromFrame" in self.options and (self.options["fromFrame"] != start_frame or self.options["toFrame"] != end_frame):
            raise ValueError("Review frame bounds differ from the normalized action boundaries")
        self.prefix_state = {"fromFrame": start_frame, "toFrame": end_frame,
                             "branchActionCount": self.action_count, "branchFrame": branch["frame"]}


def read_recording(root: Path, resolve_path: Any, *, prefix_pin: dict[str, Any] | None = None,
                   review: RecordingReviewSelection | None = None, check_cancel: Any = None) -> dict[str, Any]:
    if prefix_pin is not None:
        prefix_pin = recording_prefix_pin(prefix_pin)
    manifest_path = root / "recording.json"
    if root.is_symlink() or manifest_path.is_symlink() or not manifest_path.is_file():
        raise ValueError("The recording directory has no valid recording.json")
    if manifest_path.stat().st_size > 1024 * 1024:
        raise ValueError("Recording manifest is too large")
    manifest_bytes = bounded_recording_metadata(manifest_path, 1024 * 1024)
    manifest = json.loads(manifest_bytes)
    if manifest.get("schemaVersion") != 1 or manifest.get("kind") != "gb-studio-playtest":
        raise ValueError("Unsupported playtest recording format")
    if manifest.get("status") not in {"recording", "stopped", "cancelled", "failed", "interrupted"}:
        raise ValueError("Unsupported playtest recording status")
    limits = recording_limits(manifest.get("limits"))
    event_path = root / "events.jsonl"
    if event_path.is_symlink() or not event_path.is_file() or event_path.stat().st_size > limits["maxBytes"]:
        raise ValueError("The recording event log is missing or exceeds its limit")
    observed_event_bytes = event_path.stat().st_size
    if prefix_pin is not None and prefix_pin["byteLength"] > observed_event_bytes:
        raise ValueError("The requested recording prefix is not present")
    branches: dict[str, dict[str, Any]] = {}
    checkpoints: dict[str, dict[str, Any]] = {}
    current = "branch-0001"
    previous = "0" * 64
    sequence = 0
    status = "interrupted"
    truncated_tail = False
    boot_finished = False
    final: dict[str, Any] = {}
    replay_of: dict[str, Any] | None = None
    total_frames = 0
    event_hasher = hashlib.sha256()
    event_bytes = 0
    selected_prefix: dict[str, Any] | None = None
    with event_path.open("rb") as events:
        while True:
            if check_cancel is not None:
                check_cancel()
            line = events.readline(MAX_RECORDING_EVENT_BYTES + 1)
            if not line:
                break
            if not line.endswith(b"\n") and manifest.get("status") == "recording" and len(line) <= MAX_RECORDING_EVENT_BYTES:
                truncated_tail = True
                break
            if len(line) > MAX_RECORDING_EVENT_BYTES or not line.endswith(b"\n"):
                raise ValueError("The recording has an incomplete or oversized event")
            row = json.loads(line)
            if not isinstance(row, dict):
                raise ValueError("A recording event must be an object")
            claimed = row.pop("digest", None)
            bounded_integer(row.get("sequence"), "recording event sequence", 1, MAX_RECORDING_EVENTS)
            bounded_integer(row.get("frame"), "recording event frame", 0, MAX_RECORDING_FRAMES)
            recording_branch_id(row.get("branchId"))
            if row.get("sequence") != sequence + 1 or row.get("previousDigest") != previous or digest(encoded(row)) != claimed:
                raise ValueError("Recording event integrity check failed")
            sequence += 1
            if sequence > MAX_RECORDING_EVENTS:
                raise ValueError("The recording event count exceeds its limit")
            previous = claimed
            event_hasher.update(line)
            event_bytes += len(line)
            if event_bytes > limits["maxBytes"]:
                raise RecordingLimitError("The recording event log exceeds its byte limit")
            if final:
                raise ValueError("The recording contains events after its final footer")
            kind = row.get("kind")
            if kind == "header":
                if sequence != 1 or row.get("sessionId") != manifest.get("sessionId"):
                    raise ValueError("Recording header identity differs")
                if any(row.get(key) != manifest.get(key) for key in ("rom", "runtime", "limits", "startingCondition")):
                    raise ValueError("Recording manifest differs from its authenticated header")
                branches[current] = {"actions": [], "evidence": [], "frame": 0, "bootHashes": None, "frameHashes": [],
                                     "startingCondition": row["startingCondition"]}
            elif kind == "boot_complete":
                branches[current]["startingCondition"] = row["startingCondition"]
                branches[current]["bootHashes"] = recorded_frame_hashes(
                    row.get("frameHashes"), bounded_integer(row["startingCondition"].get("initialFrames"), "recorded boot frames", 0, MAX_FRAMES))
                branches[current]["frame"] = row["frame"]
                total_frames = max(total_frames, row["frame"])
                boot_finished = True
            elif kind == "branch":
                current = row["branchId"]
                if current in branches:
                    raise ValueError("Recording branch identity is duplicated")
                evidence = []
                for item in row["prefixEvidence"]:
                    copy = dict(item)
                    path = resolve_path(str(root / copy.pop("file")), existing=True)
                    if not path.is_relative_to(root):
                        raise ValueError("Imported recorded frames must remain inside their recording")
                    copy["path"] = str(path)
                    evidence.append(copy)
                prefix_actions = [normalized_recorded_action(action) for action in row["prefixActions"]]
                prefix_hashes = row.get("prefixFrameHashes", [None] * len(prefix_actions))
                if not isinstance(prefix_hashes, list) or len(prefix_hashes) != len(prefix_actions):
                    raise ValueError("Recording branch per-frame hashes differ from its action prefix")
                boot_frames = bounded_integer(row["startingCondition"].get("initialFrames"), "recorded boot frames", 0, MAX_FRAMES)
                branches[current] = {"actions": prefix_actions, "evidence": evidence,
                                     "bootHashes": recorded_frame_hashes(row.get("bootHashes"), boot_frames),
                                     "frameHashes": [recorded_action_hashes(hashes, action)
                                                     for hashes, action in zip(prefix_hashes, prefix_actions, strict=False)],
                                     "frame": row["frame"], "parentBranchId": row["parentBranchId"],
                                     "sourceSessionId": row["sourceSessionId"],
                                     "checkpointId": row["checkpointId"], "startingCondition": row["startingCondition"],
                                     **({"crossBuildRestore": cross_build_restore(row["crossBuildRestore"], len(prefix_actions))}
                                        if "crossBuildRestore" in row else {})}
            elif kind == "action":
                branch = branches[row["branchId"]]
                bounded_integer(row.get("actionIndex"), "recording action index", 1, MAX_SAFE_INTEGER)
                if "startFrame" in row:
                    bounded_integer(row["startFrame"], "recording action start frame", 0, MAX_RECORDING_FRAMES)
                if row.get("actionIndex") != len(branch["actions"]) + 1:
                    raise ValueError("Recording controller action index differs")
                action = normalized_recorded_action(row["action"])
                if action.get("type") == "step":
                    total_frames += bounded_integer(action.get("frames"), "recorded step", 1, MAX_FRAMES)
                branch["actions"].append(action)
                branch["frameHashes"].append(recorded_action_hashes(row.get("frameHashes"), action))
                branch["frame"] = row["frame"]
            elif kind == "frame":
                branch = branches[row["branchId"]]
                bounded_integer(row.get("actionIndex"), "recorded frame action index", 0, MAX_SAFE_INTEGER)
                if row.get("actionIndex") != len(branch["actions"]):
                    raise ValueError("Recorded frame has an inconsistent controller action index")
                path = resolve_path(str(root / row["file"]), existing=True)
                if not path.is_relative_to(root):
                    raise ValueError("Recorded frames must remain inside their recording")
                evidence = {key: row[key] for key in ("sequence", "branchId", "frame", "sha256", "rgbaSha256", "width", "height", "actionIndex")}
                evidence["path"] = str(path)
                branch["evidence"].append(evidence)
                branch["frame"] = row["frame"]
                if not boot_finished:
                    # A hard interruption during boot can retain a valid shorter
                    # clean-boot prefix, even before boot_complete was written.
                    total_frames = max(total_frames, row["frame"])
                    branch["startingCondition"] = {**branch["startingCondition"], "initialFrames": row["frame"]}
            elif kind == "finish":
                status = row["status"]
                total_frames = row["totalFrames"]
                final = row
            elif kind == "checkpoint_saved":
                if row.get("checkpointId") in checkpoints:
                    raise ValueError("Checkpoint identity is duplicated in the recording")
                checkpoints[row["checkpointId"]] = row
            elif kind == "replay":
                replay_of = {key: row[key] for key in ("source", "toActionIndex", "replayedActions", "status")}
            elif kind not in {"controller", "pause", "resume", "failure", "capture", "outcome"}:
                raise ValueError("Unsupported recording event kind")
            if review is not None and (prefix_pin is None or sequence <= prefix_pin["eventCount"]):
                review.accept(row, claimed, branches)
            if prefix_pin is not None and sequence == prefix_pin["eventCount"]:
                selected_prefix = {"eventCount": sequence, "eventDigest": previous,
                                   "byteLength": event_bytes, "sha256": event_hasher.hexdigest()}
                if selected_prefix != prefix_pin:
                    raise ValueError("The requested recording prefix failed its byte and event-chain integrity check")
                if review is not None:
                    review.freeze(branches)
                if manifest.get("status") == "recording":
                    # A structural pin names these exact committed bytes, not
                    # the latest journal length. A finalized source is different:
                    # its complete tail must still pass the existing reader.
                    break
    if not branches:
        raise ValueError("Recording header is missing")
    if truncated_tail:
        status = "interrupted"
    if manifest.get("status") != "recording" and (
        manifest.get("eventDigest") != previous or manifest.get("eventCount") != sequence
        or manifest.get("status") != status
    ):
        raise ValueError("Finalized recording integrity check failed")
    if prefix_pin is not None and selected_prefix is None:
        raise ValueError("The requested recording prefix is not present")
    complete_prefix = {"eventCount": sequence, "eventDigest": previous,
                       "byteLength": event_bytes, "sha256": event_hasher.hexdigest()}
    if prefix_pin is None and review is not None:
        review.freeze(branches)
    if manifest_path.is_symlink() or bounded_recording_metadata(manifest_path, 1024 * 1024) != manifest_bytes:
        raise ValueError("The recording manifest changed while it was being read")
    result = {**manifest, "recordingPath": str(root), "status": status,
              "branchId": current, "frame": branches[current]["frame"], "totalFrames": total_frames,
              "eventCount": sequence, "eventDigest": previous, "branchesById": branches,
              "checkpointsById": checkpoints,
              "truncatedTail": truncated_tail,
              "prefixPin": selected_prefix or complete_prefix,
              "sourcePins": {"manifest": {"byteLength": len(manifest_bytes), "sha256": digest(manifest_bytes)},
                             "events": complete_prefix, "observedEventLogBytes": observed_event_bytes,
                             "finalized": manifest.get("status") != "recording",
                             "tailValidation": "finalized-complete" if manifest.get("status") != "recording" else "committed-prefix",
                             "manifestStatus": manifest.get("status")},
              "bytesUsed": artifact_usage(root, resolve_path)}
    if result["bytesUsed"] > limits["maxBytes"]:
        raise RecordingLimitError("The retained recording exceeds its byte limit")
    for key in ("failure", "outcome", "reason"):
        if key in final:
            result[key] = final[key]
    if replay_of is not None:
        result["replayOf"] = replay_of
    failures = root / "worker-failures.jsonl"
    if failures.exists() and status == "interrupted":
        if failures.is_symlink() or failures.stat().st_size > RECORDING_RESERVE_BYTES:
            raise ValueError("Worker failure record exceeds its limit")
        rows = bounded_recording_metadata(failures, RECORDING_RESERVE_BYTES).splitlines()
        if rows:
            result["failure"] = json.loads(rows[-1]).get("message", "The emulator worker was interrupted")
    result["branches"] = [{"branchId": name, "frame": branch["frame"],
                           **({"parentBranchId": branch["parentBranchId"]} if "parentBranchId" in branch else {}),
                           **({"sourceSessionId": branch["sourceSessionId"]} if "sourceSessionId" in branch else {}),
                           **({"checkpointId": branch["checkpointId"]} if "checkpointId" in branch else {})}
                          for name, branch in branches.items()]
    return result


def wram_bytes(memory: Any, address: int, length: int, cgb: bool) -> bytes:
    return bytes(int(memory[(1 if at >= 0xD000 else 0, at) if cgb else at]) for at in range(address, address + length))


def probe_value(memory: Any, probe: dict[str, Any], cgb: bool) -> int:
    return int.from_bytes(wram_bytes(memory, probe["address"], probe["length"], cgb), "little", signed=probe["signed"])


def actor_box(slot: bytes) -> tuple[int, ...]:
    x, y = int.from_bytes(slot[1:3], "little"), int.from_bytes(slot[3:5], "little")
    left, right, top, bottom = (int.from_bytes(slot[at:at + 2], "little", signed=True) for at in (6, 8, 10, 12))
    return (x + left) & 0xFFFF, (x + right) & 0xFFFF, (y + top) & 0xFFFF, (y + bottom) & 0xFFFF


def change_buttons(emulator: Any, held: set[str], buttons: set[str]) -> tuple[list[str], list[str]]:
    releases = sorted(held - buttons)
    presses = sorted(buttons - held)
    for button in releases:
        emulator.button_release(button)
        held.discard(button)
    for button in presses:
        emulator.button_press(button)
        held.add(button)
    return releases, presses


class StepWatch:
    OPERATIONS = {
        "eq": lambda value, number: value == number,
        "ne": lambda value, number: value != number,
        "lt": lambda value, number: value < number,
        "gt": lambda value, number: value > number,
    }

    def __init__(self, value: object, *, cgb: bool) -> None:
        if (not isinstance(value, dict) or "probes" not in value
                or set(value) - {"probes", "stops", "logs", "keepStopFrame"}
                or value.get("keepStopFrame", True) is not True):
            raise RequestValidationError("A play step's watch has probes, and stops or logs")
        probes = value["probes"]
        if not isinstance(probes, list) or not 1 <= len(probes) <= MAX_WATCH_PROBES:
            raise RequestValidationError(f"A play step watches 1 to {MAX_WATCH_PROBES} probes")
        self.probes = [self.probe(item, index) for index, item in enumerate(probes)]
        stops = value.get("stops", [])
        if not isinstance(stops, list) or len(stops) > MAX_WATCH_STOPS:
            raise RequestValidationError(f"A play step has at most {MAX_WATCH_STOPS} stops")
        self.stops = [self.stop(item, index) for index, item in enumerate(stops)]
        logs = value.get("logs", [])
        if (not isinstance(logs, list) or len(set(logs)) != len(logs)
                or any(isinstance(index, bool) or not isinstance(index, int) or not 0 <= index < len(self.probes)
                       for index in logs)):
            raise RequestValidationError("A play step logs distinct probes by their index")
        self.logs = logs
        self.keep_stop_frame = "keepStopFrame" in value
        self.cgb = cgb
        self.values: list[int] = []
        self.holding: list[bool | None] = []
        self.events: list[dict[str, int]] = []
        self.truncated = False
        self.stopped: dict[str, int] | None = None

    @staticmethod
    def probe(item: object, index: int) -> dict[str, Any]:
        if not isinstance(item, dict) or set(item) != {"address", "length", "signed"}:
            raise RequestValidationError(f"Watch probe {index} requires address, length and signed")
        try:
            length = bounded_integer(item["length"], f"watch probe {index} length", 1, 3)
            address = bounded_integer(item["address"], f"watch probe {index} address", 0xC000, 0xE000 - length)
        except ValueError as error:
            raise RequestValidationError(str(error)) from error
        if not isinstance(item["signed"], bool):
            raise RequestValidationError(f"Watch probe {index} signed must be true or false")
        return {"address": address, "length": length, "signed": item["signed"]}

    def stop(self, item: object, index: int) -> dict[str, Any]:
        if (not isinstance(item, dict) or "terms" not in item or set(item) - {"terms", "unless", "level"}
                or item.get("level", True) is not True):
            raise RequestValidationError(f"Watch stop {index} has terms, and may have unless terms and level")
        return {key: item[key] if key == "level" else self.terms(item[key], index) for key in item}

    def terms(self, value: object, index: int) -> list[dict[str, Any]]:
        if not isinstance(value, list) or not 1 <= len(value) <= MAX_WATCH_TERMS:
            raise RequestValidationError(f"Watch stop {index} requires 1 to {MAX_WATCH_TERMS} terms in each list")
        fields = {"changed": {"probe", "op"}, "same": {"probe", "op", "other"}, "touches": {"op", "actor", "player"}}
        for term in value:
            op = term.get("op") if isinstance(term, dict) else None
            if (not isinstance(term, dict) or (op not in fields and op not in self.OPERATIONS)
                    or set(term) != fields.get(op, {"probe", "op", "value"})
                    or any(not self.probe_index(term[key]) for key in ("probe", "other") if key in term)
                    or any(not self.actor_slot(term[key]) for key in ("actor", "player") if key in term)
                    or ("value" in term and (isinstance(term["value"], bool) or not isinstance(term["value"], int)))):
                raise RequestValidationError(
                    f"Watch stop {index} has a term that is not a probe compared or changed, or actors touching")
        return value

    def probe_index(self, value: object) -> bool:
        return not isinstance(value, bool) and isinstance(value, int) and 0 <= value < len(self.probes)

    @staticmethod
    def actor_slot(value: object) -> bool:
        return not isinstance(value, bool) and isinstance(value, int) and 0xC000 <= value <= 0xE000 - ACTOR_TOUCH_BYTES

    def read(self, memory: Any) -> list[int]:
        return [probe_value(memory, probe, self.cgb) for probe in self.probes]

    def touches(self, memory: Any, term: dict[str, Any]) -> bool:
        actor = wram_bytes(memory, term["actor"], ACTOR_TOUCH_BYTES, self.cgb)
        if not actor[0] & ACTOR_ACTIVE:
            return False
        left, right, top, bottom = actor_box(actor)
        player_left, player_right, player_top, player_bottom = actor_box(
            wram_bytes(memory, term["player"], ACTOR_TOUCH_BYTES, self.cgb))
        gaps = (max(left - player_right, player_left - right), max(top - player_bottom, player_top - bottom))
        return min(gaps) <= 0 and max(gaps) <= ACTOR_CONTACT_SUBPIXELS

    def holds(self, terms: list[dict[str, Any]], values: list[int], before: list[int], memory: Any) -> bool:
        return all(
            values[term["probe"]] != before[term["probe"]] if term["op"] == "changed"
            else values[term["probe"]] == values[term["other"]] if term["op"] == "same"
            else self.touches(memory, term) if term["op"] == "touches"
            else self.OPERATIONS[term["op"]](values[term["probe"]], term["value"])
            for term in terms
        )

    def stop_holds(self, stop: dict[str, Any], values: list[int], before: list[int], held: bool | None,
                   memory: Any) -> bool | None:
        if "unless" in stop and self.holds(stop["unless"], values, before, memory):
            return held
        return self.holds(stop["terms"], values, before, memory)

    def start(self, memory: Any) -> None:
        self.values = self.read(memory)
        self.holding = [self.stop_holds(stop, self.values, self.values, None, memory) for stop in self.stops]

    def frame(self, memory: Any, frame: int, input_index: int) -> bool:
        values = self.read(memory)
        changes = [{"frame": frame, "probe": index, "value": values[index]}
                   for index in self.logs if values[index] != self.values[index]]
        holding = [self.stop_holds(stop, values, self.values, held, memory)
                   for stop, held in zip(self.stops, self.holding, strict=True)]
        for index, (stop, now, before) in enumerate(zip(self.stops, holding, self.holding, strict=True)):
            if now and (before is False or "level" in stop):
                self.stopped = {"stop": index, "frame": frame, "inputIndex": input_index}
                break
        self.log(changes)
        self.values, self.holding = values, holding
        return self.stopped is not None

    def log(self, changes: list[dict[str, int]]) -> None:
        if self.keep_stop_frame and self.stopped is not None:
            kept = self.events[:MAX_WATCH_EVENTS - len(changes)]
            self.truncated = self.truncated or len(kept) < len(self.events)
            self.events = kept
        room = MAX_WATCH_EVENTS - len(self.events)
        self.truncated = self.truncated or len(changes) > room
        self.events.extend(changes[:room])

    def fired(self, memory: Any) -> int | None:
        self.stopped = None
        return self.stopped["stop"] if self.frame(memory, 0, 0) else None

    def saved(self) -> tuple[list[int], list[bool | None]]:
        return list(self.values), list(self.holding)

    def resume(self, saved: tuple[list[int], list[bool | None]]) -> None:
        self.values, self.holding = list(saved[0]), list(saved[1])

    def result(self) -> dict[str, Any]:
        return {
            **({"stopped": self.stopped} if self.stopped is not None else {}),
            "events": self.events,
            **({"eventsTruncated": True} if self.truncated else {}),
        }


class Move(NamedTuple):
    segments: tuple[tuple[frozenset[str], int], ...]
    ride: frozenset[str] | None = None


def held_for(frames: int, *buttons: str) -> tuple[frozenset[str], int]:
    return frozenset(buttons), frames


def reach_walks(directions: Any, lengths: tuple[int, ...]) -> tuple[Move, ...]:
    return tuple(Move((held_for(frames, *direction),)) for direction in directions for frames in lengths)


def reach_jumps() -> tuple[Move, ...]:
    running = tuple(Move((held_for(frames, "a", "right"),), frozenset({"right"})) for frames in (4, 8, 14, 20, 26))
    standing = tuple(
        Move((held_for(frames, "a", *side),), frozenset(side)) for side in ((), ("left",)) for frames in (8, 20))
    dash = Move((held_for(4, "b", "right"), held_for(20, "a", "b", "right")), frozenset({"b", "right"}))
    return (*running, *standing, dash)


REACH_STRAIGHT = (("up",), ("down",), ("left",), ("right",))
REACH_DIAGONAL = (("up", "left"), ("up", "right"), ("down", "left"), ("down", "right"))
REACH_WAITS = (Move((held_for(12),)), Move((held_for(40),)))
REACH_TAP_A = Move((held_for(4, "a"), held_for(8)))
REACH_TAP_B = Move((held_for(4, "b"), held_for(8)))
REACH_TAP_START = Move((held_for(4, "start"), held_for(8)))
REACH_DROP = Move((held_for(4, "a", "down"),), frozenset())
REACH_MOVES = {
    "platform": (*reach_walks((("right",),), (8, 24)), *reach_walks((("left",),), (12,)), *reach_jumps(),
                 *REACH_WAITS, REACH_TAP_A, REACH_DROP),
    "topdown": (*reach_walks(REACH_STRAIGHT, (8, 24)), *REACH_WAITS, REACH_TAP_A, REACH_TAP_B, REACH_TAP_START),
    "adventure": (*reach_walks(REACH_STRAIGHT, (8, 24)), *reach_walks(REACH_DIAGONAL, (16,)), *REACH_WAITS,
                  REACH_TAP_A, REACH_TAP_B, REACH_TAP_START),
    "shooter": (*reach_walks((("a", *direction) for direction in ((), *REACH_STRAIGHT, *REACH_DIAGONAL)), (8, 20)),
                *REACH_WAITS, REACH_TAP_B),
    "boot": (*REACH_WAITS, REACH_TAP_A, REACH_TAP_START),
}
REACH_STEP_FIELDS = frozenset({"watch", "avoids", "search"})
REACH_FIELDS = REACH_STEP_FIELDS | {"romSha256", "frame", "budgetMs", "margins"}
REACH_CLOCK_CARTRIDGE = "This cartridge reads the computer's clock, so a route found on a copy would not replay"
REACH_STATE_BYTES = 48 * 1024 * 1024
REACH_REACTION_FRAMES = 2
REACH_RIDE_FRAMES = 90
REACH_CHECKPOINT_FRAMES = 60
REACH_CHECKPOINT_TRIES = 6
REACH_RANDOM_SHARE = 0.4
REACH_STALL_SHARE = 0.25
REACH_BEAM = 8
REACH_CELL_PIXELS = 8
REACH_FAILURE_PIXELS = 16
REACH_FAILURE_CLUSTERS = 3
REACH_MARGIN_TRIALS = 32
REACH_MARGIN_DELAY = 4
REACH_MARGIN_GRACE = 60
REACH_MARGIN_STATE_FRAMES = 600


def reach_request(params: object) -> dict[str, Any]:
    reach_step(params, REACH_FIELDS)
    try:
        sha256_string(params["romSha256"], "romSha256")
        bounded_integer(params["frame"], "frame", 0, MAX_SAFE_INTEGER)
        bounded_integer(params["budgetMs"], "budgetMs", 1, MAX_REACH_BUDGET_MS)
    except ValueError as error:
        raise RequestValidationError(str(error)) from error
    return params


def reach_step(params: object, fields: frozenset[str]) -> dict[str, Any]:
    if not isinstance(params, dict) or fields - set(params) or set(params) - fields - {"survives"}:
        raise RequestValidationError(f"A reach plan names its {', '.join(sorted(fields))}")
    try:
        bounded_integer(params["avoids"], "avoids", 0, MAX_REACH_AVOIDS)
        bounded_integer(params.get("survives", 1), "survives", 1, MAX_REACH_FRAMES)
    except ValueError as error:
        raise RequestValidationError(str(error)) from error
    watch = StepWatch(params["watch"], cgb=False)
    goals = 0 if "survives" in params else 1
    if len(watch.stops) != params["avoids"] + goals or not all("level" in stop for stop in watch.stops):
        raise RequestValidationError("A reach watches its avoids, then its goal, as level stops")
    search = params["search"]
    probes = search.get("probes") if isinstance(search, dict) else None
    if (not isinstance(probes, list) or len(probes) > MAX_REACH_PROBES
            or any(entry.get("moves") not in REACH_MOVES for entry in search.get("moves", []))):
        raise RequestValidationError(f"A reach's search reads at most {MAX_REACH_PROBES} probes and names known moves")
    for index, item in enumerate(probes):
        StepWatch.probe(item, index)
    return params


def reach_refused(code: str, message: str) -> dict[str, Any]:
    return {"outcome": "refused", "code": code, "message": message}


class Segment:
    __slots__ = ("before", "buttons", "frames", "total", "inputs")

    def __init__(self, before: Segment | None, buttons: frozenset[str], frames: int) -> None:
        self.before, self.buttons, self.frames = before, buttons, frames
        self.total = route_frames(before) + frames
        self.inputs = (0 if before is None else before.inputs) + (0 if before and before.buttons == buttons else 1)


def route_frames(route: Segment | None) -> int:
    return 0 if route is None else route.total


def extended(route: Segment | None, played: list[tuple[frozenset[str], int]]) -> Segment | None:
    for buttons, frames in played:
        route = Segment(route, buttons, frames)
    return route


def route_inputs(route: Segment | None) -> list[tuple[frozenset[str], int]]:
    inputs: list[tuple[frozenset[str], int]] = []
    while route is not None:
        if inputs and inputs[-1][0] == route.buttons:
            inputs[-1] = (route.buttons, inputs[-1][1] + route.frames)
        else:
            inputs.append((route.buttons, route.frames))
        route = route.before
    return inputs[::-1]


class StatePool:
    def __init__(self, emulator: Any, capacity: int = REACH_STATE_BYTES) -> None:
        self.emulator = emulator
        self.capacity = capacity
        self.states: dict[int, tuple[bytes, Any]] = {}
        self.used = 0
        self.issued = 0

    def save(self, kept: Any) -> int | None:
        buffer = io.BytesIO()
        self.emulator.save_state(buffer)
        data = buffer.getvalue()
        if self.used + len(data) > self.capacity:
            return None
        self.issued += 1
        self.states[self.issued] = (data, kept)
        self.used += len(data)
        return self.issued

    def load(self, handle: int) -> Any:
        data, kept = self.states[handle]
        self.emulator.load_state(io.BytesIO(data))
        return kept

    def release(self, handle: int) -> None:
        self.used -= len(self.states.pop(handle)[0])

    def keep_only(self, handle: int) -> None:
        for other in [other for other in self.states if other != handle]:
            self.release(other)


class ReachReads:
    def __init__(self, memory: Any, search: dict[str, Any], cgb: bool) -> None:
        self.memory, self.cgb = memory, cgb
        self.probes = search["probes"]
        self.scene = search["scene"]
        self.player = search.get("player")
        self.platform = search.get("platform")
        self.scripts = search.get("scripts")
        self.toward = search.get("toward")
        self.moves = {entry["scene"]: REACH_MOVES[entry["moves"]] for entry in search["moves"]}

    def values(self) -> list[int]:
        return [probe_value(self.memory, probe, self.cgb) for probe in self.probes]

    def landed(self) -> bool:
        return self.values()[self.platform["probe"]] in self.platform["landed"]

    def moves_for(self, values: list[int]) -> tuple[Move, ...]:
        return self.moves.get(values[self.scene], REACH_MOVES["boot"])

    def pixels(self, values: list[int]) -> tuple[int, int] | None:
        if self.player is None:
            return None
        unit = self.player["unit"]
        return values[self.player["x"]] // unit, values[self.player["y"]] // unit

    def cell(self, values: list[int]) -> tuple[Any, ...]:
        position = self.pixels(values) or ()
        platform = (values[self.platform["probe"]],) if self.platform else ()
        return values[self.scene], *(coordinate // REACH_CELL_PIXELS for coordinate in position), *platform

    def scripts_fingerprint(self) -> int:
        if self.scripts is None:
            return 0
        return hash(wram_bytes(self.memory, self.scripts["address"], self.scripts["length"], self.cgb))

    def aim(self, values: list[int]) -> int | None:
        position = self.pixels(values)
        if self.toward is None or position is None:
            return None
        x, y = position
        if "direction" in self.toward:
            return {"right": x, "left": -x, "down": y, "up": -y}[self.toward["direction"]]
        return -(abs(x - self.toward["x"]) + abs(y - self.toward["y"]))


class ReachProgress:
    def __init__(self, reads: ReachReads) -> None:
        self.reads = reads
        self.visits: dict[tuple[Any, ...], int] = {}
        self.failures: dict[tuple[Any, ...], int] = {}
        self.tight = 0
        self.best: tuple[tuple[int, ...], list[int], int] | None = None

    def mark(self, values: list[int], frames: int) -> int:
        cell = self.reads.cell(values)
        visits = self.visits.get(cell, 0)
        self.visits[cell] = visits + 1
        aim = self.reads.aim(values)
        progress = (frames,) if aim is None else (aim, frames)
        if self.best is None or progress > self.best[0]:
            self.best = (progress, values, frames)
        return visits

    def note_failure(self, values: list[int], stop: int) -> None:
        x = y = None
        position = self.reads.pixels(values)
        if position is not None:
            x, y = (coordinate // REACH_FAILURE_PIXELS * REACH_FAILURE_PIXELS for coordinate in position)
        where = (values[self.reads.scene], x, y, stop)
        self.failures[where] = self.failures.get(where, 0) + 1

    def busiest_failures(self) -> list[dict[str, Any]]:
        clusters = sorted(self.failures.items(), key=lambda item: item[1], reverse=True)[:REACH_FAILURE_CLUSTERS]
        return [{"scene": scene, "x": x, "y": y, "stop": stop, "count": count}
                for (scene, x, y, stop), count in clusters]

    def best_found(self) -> dict[str, Any]:
        _, values, frames = self.best
        best: dict[str, Any] = {"scene": values[self.reads.scene], "frame": frames}
        position = self.reads.pixels(values)
        if position is not None:
            best["player"] = {"x": position[0], "y": position[1]}
        return best


Played = list[tuple[frozenset[str], int]]


def wall_clock(_emulated: int) -> float:
    return time.monotonic()


class Scratch:
    def __init__(self, emulator: Any, watch: StepWatch, held: set[str], cancel_event: threading.Event,
                 reads: ReachReads, progress: ReachProgress, avoids: int, deadline: float,
                 clock: Callable[[int], float] = wall_clock) -> None:
        self.emulator, self.memory, self.watch = emulator, emulator.memory, watch
        self.held = frozenset(held)
        self.cancel_event, self.deadline, self.clock = cancel_event, deadline, clock
        self.reads, self.progress, self.avoids = reads, progress, avoids
        self.pool = StatePool(emulator)
        self.emulated = 0
        self.safe: list[int] = []

    def now(self) -> float:
        return self.clock(self.emulated)

    def tick(self) -> int | None:
        if self.cancel_event.is_set():
            raise SessionCancelled("The emulator operation was cancelled")
        if self.now() >= self.deadline:
            raise ReachOutOfTime
        self.emulator.tick(1, False, False)
        self.emulated += 1
        return self.watch.fired(self.memory)

    def press(self, buttons: frozenset[str]) -> None:
        if buttons != self.held:
            held = set(self.held)
            change_buttons(self.emulator, held, set(buttons))
            self.held = frozenset(held)

    def save(self) -> int | None:
        return self.pool.save((self.held, self.watch.saved()))

    def load(self, handle: int) -> None:
        self.held, watched = self.pool.load(handle)
        self.watch.resume(watched)

    def play(self, move: Move, room: int | None, delay: int = 0) -> tuple[str, Played]:
        rides = move.ride is not None and self.reads.platform is not None
        holds = [*([(self.held, delay)] if delay else []), *move.segments,
                 *([(move.ride, REACH_RIDE_FRAMES)] if rides else [])]
        played: Played = []
        used = 0
        for index, (buttons, frames) in enumerate(holds):
            landing = rides and index == len(holds) - 1
            count, outcome = self.hold(buttons, frames, None if room is None else room - used, landing)
            if count:
                played.append((buttons, count))
            used += count
            if outcome is not None:
                return outcome, played
        return "clear", played

    def hold(self, buttons: frozenset[str], frames: int, room: int | None, landing: bool) -> tuple[int, str | None]:
        self.press(buttons)
        for count in range(frames):
            if room is not None and count >= room:
                return count, "room"
            self.safe = self.reads.values()
            stop = self.tick()
            if stop is not None:
                return count + 1, self.stopped_by(stop)
            if landing and count >= 1 and self.reads.landed():
                return count + 1, None
        return frames, None

    def stopped_by(self, stop: int) -> str:
        if stop >= self.avoids:
            return "goal"
        self.progress.note_failure(self.reads.values(), stop)
        return "avoid"

    def replay(self, played: Played) -> int | None:
        for buttons, frames in played:
            self.press(buttons)
            for _ in range(frames):
                stop = self.tick()
                if stop is not None:
                    return stop
        return None


class Checkpoint:
    def __init__(self, state: int, route: Segment | None) -> None:
        self.state, self.route = state, route
        self.failures = 0


class RandomPlay:
    def __init__(self, search: ReachSearch, root: int) -> None:
        self.search, self.scratch = search, search.scratch
        self.stack = [Checkpoint(root, None)]
        self.route: Segment | None = None
        self.since: list[tuple[Move, Played]] = []
        self.until = search.started + REACH_RANDOM_SHARE * search.budget
        self.stall = REACH_STALL_SHARE * search.budget
        self.progress, self.gained = self.measure(), self.scratch.now()

    def run(self) -> Segment | None:
        while self.going():
            move = self.search.rng.choice(self.search.reads.moves_for(self.search.reads.values()))
            outcome, played = self.scratch.play(move, self.search.room(self.route))
            ahead = extended(self.route, played)
            if self.search.reached(outcome, ahead):
                if self.search.reacts(self.stack[-1], [*self.since, (move, played)], True):
                    return ahead
                self.search.progress.tight += 1
            elif outcome == "clear" and ahead.inputs <= MAX_REACH_INPUTS:
                kept = self.advance(move, played, ahead)
                if kept is None:
                    return None
                if kept:
                    continue
            else:
                self.search.cut_short(outcome, ahead)
            if not self.rewind():
                return None
        return None

    def going(self) -> bool:
        now = self.scratch.now()
        return now < self.until and now - self.gained < self.stall

    def measure(self) -> tuple[int, ...]:
        if self.search.survives is not None:
            return (route_frames(self.route),)
        aim = self.search.reads.aim(self.search.reads.values())
        return (len(self.search.progress.visits),) if aim is None else (aim,)

    def advance(self, move: Move, played: Played, ahead: Segment) -> bool | None:
        self.route = ahead
        self.since.append((move, played))
        self.search.progress.mark(self.search.reads.values(), ahead.total)
        progress = self.measure()
        if progress > self.progress:
            self.progress, self.gained = progress, self.scratch.now()
        if ahead.total - route_frames(self.stack[-1].route) < REACH_CHECKPOINT_FRAMES:
            return True
        return self.checkpoint()

    def checkpoint(self) -> bool | None:
        handle = self.scratch.save()
        if handle is None:
            self.thin()
            handle = self.scratch.save()
        if handle is None:
            return None
        if not self.search.reacts(self.stack[-1], self.since, False):
            self.scratch.pool.release(handle)
            return False
        self.scratch.load(handle)
        self.stack.append(Checkpoint(handle, self.route))
        self.since = []
        return True

    def thin(self) -> None:
        for dropped in self.stack[-2:0:-2]:
            self.scratch.pool.release(dropped.state)
        self.stack[1:] = self.stack[-1:0:-2][::-1]

    def rewind(self) -> bool:
        self.stack[-1].failures += 1
        while self.stack[-1].failures >= REACH_CHECKPOINT_TRIES:
            if len(self.stack) == 1:
                return False
            self.scratch.pool.release(self.stack.pop().state)
            self.stack[-1].failures += 1
        self.scratch.load(self.stack[-1].state)
        self.route, self.since = self.stack[-1].route, []
        return True


class ReachNode(NamedTuple):
    route: Segment | None
    state: int | None
    values: list[int]
    score: tuple[int, ...]
    parent: ReachNode | None = None
    move: Move | None = None


class Generation:
    def __init__(self) -> None:
        self.children: list[ReachNode] = []
        self.avoided = self.repeated = self.limited = 0

    def reason(self) -> str:
        if self.repeated:
            return "noNewStates"
        return "routeLimit" if self.limited else "everyBranchAvoided"


class BeamSearch:
    def __init__(self, search: ReachSearch, root: int) -> None:
        self.search, self.scratch, self.root = search, search.scratch, root
        values = search.reads.values()
        self.frontier = [ReachNode(None, root, values, ())]
        self.seen = {search.key(values): 0}

    def run(self) -> tuple[Segment | None, str | None]:
        while True:
            generation = Generation()
            for parent in self.frontier:
                for move in self.search.reads.moves_for(parent.values):
                    route = self.expand(parent, move, generation)
                    if route is not None:
                        return route, None
            survivors, reason = self.survivors(generation)
            for node in self.frontier:
                if node.state != self.root:
                    self.scratch.pool.release(node.state)
            if reason is not None:
                return None, reason
            self.frontier = survivors

    def expand(self, parent: ReachNode, move: Move, generation: Generation) -> Segment | None:
        self.scratch.load(parent.state)
        outcome, played = self.scratch.play(move, self.search.room(parent.route))
        route = extended(parent.route, played)
        if self.search.reached(outcome, route):
            if self.search.reacts(parent, [(move, played)], True):
                return route
            generation.avoided += 1
            self.search.progress.tight += 1
            return None
        self.search.cut_short(outcome, route)
        if outcome == "avoid":
            generation.avoided += 1
        elif outcome == "room" or route.inputs > MAX_REACH_INPUTS:
            generation.limited += 1
        else:
            self.consider(parent, move, route, generation)
        return None

    def consider(self, parent: ReachNode, move: Move, route: Segment, generation: Generation) -> None:
        values = self.search.reads.values()
        key = self.search.key(values)
        if self.seen.get(key, MAX_REACH_FRAMES + 1) <= route.total:
            generation.repeated += 1
            return
        self.seen[key] = route.total
        visits = self.search.progress.mark(values, route.total)
        generation.children.append(ReachNode(route, None, values, self.search.score(values, route, visits), parent,
                                             move))

    def survivors(self, generation: Generation) -> tuple[list[ReachNode], str | None]:
        chosen: list[ReachNode] = []
        for child in sorted(generation.children, key=lambda node: node.score, reverse=True):
            if len(chosen) == REACH_BEAM:
                break
            if not self.search.reacts(child.parent, [(child.move, [])], False):
                generation.avoided += 1
                continue
            self.scratch.load(child.parent.state)
            self.scratch.play(child.move, self.search.room(child.parent.route))
            state = self.scratch.save()
            if state is None:
                return chosen, "stateLimit"
            chosen.append(child._replace(state=state))
        return chosen, None if chosen else generation.reason()


class InputStart(NamedTuple):
    frame: int
    scene: int
    state: int | None


class RouteMargins:
    def __init__(self, search: ReachSearch, inputs: Played) -> None:
        self.search, self.scratch, self.inputs = search, search.scratch, inputs
        self.starts: list[InputStart] = []
        self.trials: list[bool] = []
        self.windows: list[tuple[int, int, int]] = []

    def input_starts(self, root: int) -> list[InputStart]:
        self.scratch.pool.keep_only(root)
        self.scratch.load(root)
        starts = [InputStart(0, self.search.reads.values()[self.search.reads.scene], root)]
        saved, frame = 0, 0
        for buttons, frames in self.inputs[:-1]:
            self.scratch.replay([(buttons, frames)])
            frame += frames
            state = self.scratch.save() if frame - saved >= REACH_MARGIN_STATE_FRAMES else None
            saved = frame if state is not None else saved
            starts.append(InputStart(frame, self.search.reads.values()[self.search.reads.scene], state))
        return starts

    def measure(self, root: int) -> dict[str, Any]:
        complete = self.measured(root)
        margins: dict[str, Any] = {"trials": len(self.trials), "complete": complete,
                                   "failures": self.search.progress.busiest_failures()}
        if self.trials:
            margins["survivalRate"] = sum(self.trials) / len(self.trials)
        if self.windows:
            margins["narrowestWindow"] = dict(zip(("frames", "frame", "scene"), min(self.windows), strict=True))
        return margins

    def measured(self, root: int) -> bool:
        try:
            self.starts = self.input_starts(root)
            for _ in range(REACH_MARGIN_TRIALS):
                self.trials.append(self.holds_up([self.search.rng.randint(0, min(REACH_MARGIN_DELAY, frames - 1))
                                                  for _, frames in self.inputs]))
            for index, start in enumerate(self.starts):
                window = self.window(index)
                if window is not None:
                    self.windows.append((window, start.frame, start.scene))
        except ReachOutOfTime:
            return False
        return True

    def window(self, index: int) -> int | None:
        for delay in range(1, REACH_MARGIN_DELAY + 1):
            if delay >= self.inputs[index][1]:
                return None
            if not self.holds_up([delay if at == index else 0 for at in range(len(self.inputs))]):
                return delay - 1
        return REACH_MARGIN_DELAY

    def holds_up(self, delays: list[int]) -> bool:
        segments = self.delayed(self.resume_before(delays), delays)
        grace = 0 if self.search.survives is not None else REACH_MARGIN_GRACE
        stop = self.scratch.replay([*segments, (segments[-1][0], grace)])
        return self.search.survives is not None if stop is None else stop >= self.search.avoids

    def resume_before(self, delays: list[int]) -> int:
        first = next((index for index, delay in enumerate(delays) if delay), len(delays) - 1)
        start = max(index for index, start in enumerate(self.starts) if index <= first and start.state is not None)
        self.scratch.load(self.starts[start].state)
        return start

    def delayed(self, start: int, delays: list[int]) -> Played:
        segments: Played = []
        for (buttons, frames), delay in zip(self.inputs[start:], delays[start:], strict=True):
            if delay and segments:
                segments[-1] = (segments[-1][0], segments[-1][1] + delay)
            elif delay:
                segments.append((self.scratch.held, delay))
            segments.append((buttons, frames - delay))
        return segments


class ReachSearch:
    def __init__(self, emulator: Any, plan: dict[str, Any], watch: StepWatch, held: set[str],
                 cancel_event: threading.Event, *, limit: int, deadline: float,
                 clock: Callable[[int], float] = wall_clock) -> None:
        self.plan = plan
        self.avoids, self.survives, self.limit = plan["avoids"], plan.get("survives"), limit
        self.reads = ReachReads(emulator.memory, plan["search"], watch.cgb)
        self.progress = ReachProgress(self.reads)
        self.scratch = Scratch(emulator, watch, held, cancel_event, self.reads, self.progress, self.avoids, deadline,
                               clock)
        self.started = self.scratch.now()
        self.budget = deadline - self.started
        self.wall_start = time.monotonic()
        self.rng = random.Random(plan["frame"])

    def run(self) -> dict[str, Any]:
        root = self.scratch.save()
        if root is None:
            raise RuntimeError("The scratch copy's state does not fit the reach's memory")
        self.progress.mark(self.reads.values(), 0)
        route, reason = self.find_route(root)
        if route is None:
            return {"outcome": "notFound", "reason": reason, "best": self.progress.best_found(),
                    "tightRoutes": self.progress.tight, **self.effort()}
        return self.found(route, root)

    def find_route(self, root: int) -> tuple[Segment | None, str | None]:
        try:
            route = RandomPlay(self, root).run()
            if route is not None:
                return route, None
            self.scratch.load(root)
            return BeamSearch(self, root).run()
        except ReachOutOfTime:
            return None, "budget"

    def room(self, route: Segment | None) -> int:
        return (self.survives or self.limit) - route_frames(route)

    def reached(self, outcome: str, route: Segment) -> bool:
        if outcome == "avoid" or route.inputs > MAX_REACH_INPUTS:
            return False
        return outcome == "goal" or (self.survives is not None and route.total >= self.survives)

    def reacts(self, origin: Checkpoint | ReachNode, moves: list[tuple[Move, Played]], ends: bool) -> bool:
        for index, (move, _) in enumerate(moves):
            self.scratch.load(origin.state)
            before = [segment for _, played in moves[:index] for segment in played]
            self.scratch.replay(before)
            frames = route_frames(origin.route) + sum(count for _, count in before)
            room = None if self.survives is None else self.survives - frames
            last = ends and index == len(moves) - 1
            outcome, played = self.scratch.play(move, room, REACH_REACTION_FRAMES)
            if last and outcome == "clear" and room is not None:
                outcome = self.scratch.hold(self.scratch.held, room - sum(count for _, count in played), None, False)[1]
            if outcome == "avoid" or (last and room is None and outcome != "goal"):
                return False
        return True

    def cut_short(self, outcome: str, route: Segment) -> None:
        if outcome == "avoid":
            self.progress.mark(self.scratch.safe, route.total - 1)
        elif outcome == "room":
            self.progress.mark(self.reads.values(), route.total)

    def key(self, values: list[int]) -> tuple[Any, ...]:
        return self.reads.cell(values), tuple(self.scratch.watch.values), self.reads.scripts_fingerprint()

    def score(self, values: list[int], route: Segment, visits: int) -> tuple[int, ...]:
        aim = self.reads.aim(values)
        heading = -visits if aim is None else aim
        return (route.total, heading) if self.survives is not None else (heading, -route.total)

    def effort(self) -> dict[str, Any]:
        return {"searchMs": round((time.monotonic() - self.wall_start) * 1000), "emulatedFrames": self.scratch.emulated}

    def found(self, route: Segment, root: int) -> dict[str, Any]:
        inputs = route_inputs(route)
        answer = {"outcome": "found", "inputs": [{"buttons": sorted(buttons), "frames": frames}
                                                 for buttons, frames in inputs], "frames": route.total}
        if self.plan["margins"]:
            answer["margins"] = RouteMargins(self, inputs).measure(root)
        return {**answer, **self.effort()}


MAX_GOAL_CHECKS = 100
MAX_GOAL_STEPS = 8
MAX_GOAL_STEP_FRAMES = 1_440_000
GOAL_RUN_MS = 600_000
MAX_SMOKE_TILES = 48
SCENE_SETTLE_FRAMES = 60
SCENE_SHOT_FRAMES = 120
SMOKE_BOOT_FRAMES = 120
MAX_SMOKE_STARTS = 12
SMOKE_START_FRAMES = 8_000
SMOKE_SOAK_MS = 25_000
MAX_SMOKE_FINDINGS = 8
FROZEN_FRAMES = 120
LOCKED_FRAMES = 1_200
BAD_SCENE_FRAMES = 30
BAD_SCENE_ARMED_FRAME = 600
MAP_SLACK_PIXELS = 16
MAP_WRAP_PIXELS = 2048
TILE_KINDS = ("finding", "scene", "death", "pickup", "transition")
GOAL_STEP_FIELDS = REACH_STEP_FIELDS | {"budgetFrames"}
SMOKE_FIELDS = {"romPath", "romSha256", "scenes", "tiles", "checks"}
SCENE_FIELDS = ({"scene"}, {"scene", "width", "height"})
TILE_FIELDS = {"probes", "scene", "pickups", "deaths"}
SOAK_LIVE = ("actors", "actorsLength", "contexts", "firstContext", "executingContext", "lockState", "joyPressed",
             "frameJoy", "lastJoy", "windowX", "windowTargetX", "windowY", "windowTargetY", "textDrawn")
SOAK_RULES = {"opcodes": {"overlayWait", "choice", "inputWait"}, "uiWait": {"window", "text"}}
SOAK_RULE_NUMBERS = ("menuCancelB", "dpad", "contextBytes", "contextSlots")


class GoalTimeLimit(Exception):
    pass


def smoke_request(params: object) -> dict[str, Any]:
    if not isinstance(params, dict) or set(params) - {"soak"} != SMOKE_FIELDS:
        raise RequestValidationError(f"A smoke run names its {', '.join(sorted(SMOKE_FIELDS))}, and may soak")
    scenes, checks = params["scenes"], params["checks"]
    if (not isinstance(scenes, list) or not isinstance(checks, list) or len(checks) > MAX_GOAL_CHECKS
            or any(not isinstance(entry, dict) or set(entry) - {"moves"} not in SCENE_FIELDS
                   or entry.get("moves", "boot") not in REACH_MOVES for entry in scenes)
            or any(not isinstance(check, dict) or set(check) != {"id", "steps"} or not isinstance(check["id"], str)
                   or not isinstance(check["steps"], list) or not 1 <= len(check["steps"]) <= MAX_GOAL_STEPS
                   for check in checks)):
        raise RequestValidationError(f"A smoke run has scenes and up to {MAX_GOAL_CHECKS} checks of 1 to "
                                     f"{MAX_GOAL_STEPS} steps")
    try:
        sha256_string(params["romSha256"], "romSha256")
        for entry in scenes:
            bounded_integer(entry["scene"], "scene", 0, 0xFFFFFF)
            for axis in ("width", "height"):
                bounded_integer(entry.get(axis, 0), f"scene {axis}", 0, 0xFFFF)
        for step in (step for check in checks for step in check["steps"]):
            reach_step(goal_step(step, scenes), GOAL_STEP_FIELDS)
            bounded_integer(step["budgetFrames"], "budgetFrames", 1, MAX_GOAL_STEP_FRAMES)
    except ValueError as error:
        raise RequestValidationError(str(error)) from error
    return params


def goal_step(step: object, scenes: list[dict[str, Any]]) -> dict[str, Any]:
    if not isinstance(step, dict) or not isinstance(step.get("search"), dict):
        raise RequestValidationError("A goal step is a reach plan")
    return {**step, "search": {**step["search"], "moves": [entry for entry in scenes if "moves" in entry]}}


class TileReads:
    def __init__(self, value: object, cgb: bool) -> None:
        if (not isinstance(value, dict) or TILE_FIELDS - set(value) or set(value) - TILE_FIELDS - {"loading", "fade"}
                or not isinstance(value["pickups"], list) or not isinstance(value["deaths"], list)):
            raise RequestValidationError("A smoke run's tiles read probes, the scene, pickups and deaths")
        self.watch = StepWatch({"probes": value["probes"]}, cgb=cgb)
        self.scene, self.fade, self.pickups = value["scene"], value.get("fade"), value["pickups"]
        indices = [self.scene, *self.pickups, *([] if self.fade is None else [self.fade])]
        if not all(self.watch.probe_index(index) for index in indices):
            raise RequestValidationError("A smoke run's tiles name probes by their index")
        self.loading = self.watch.terms(value["loading"], 0) if "loading" in value else None
        self.deaths = [self.watch.terms([term], index)[0] for index, term in enumerate(value["deaths"])]
        if not all("probe" in term for term in self.deaths):
            raise RequestValidationError("A smoke run's deaths compare a variable")


class TileSet:
    def __init__(self, scenes: set[int]) -> None:
        self.authored, self.shot, self.seen, self.visited = scenes, set(), set(), set()
        self.tiles: dict[str, list[dict[str, Any]]] = {kind: [] for kind in TILE_KINDS}
        self.cut = dict.fromkeys(TILE_KINDS, 0)

    def add(self, image: Any, tile: dict[str, Any]) -> None:
        names = ("frame", "kind", "scene", "from", "probe", "value", "invariant")
        shown = (rgba_digest(image), *(tile.get(name) for name in names))
        if shown in self.seen:
            return
        self.seen.add(shown)
        lower = TILE_KINDS[TILE_KINDS.index(tile["kind"]) + 1:]
        if sum(map(len, self.tiles.values())) >= MAX_SMOKE_TILES and not any(self.tiles[kind] for kind in lower):
            self.cut[tile["kind"]] += 1
            return
        sample = png_sample(image)
        self.tiles[tile["kind"]].append({**tile, "sha256": sample["sha256"], "pngBase64": sample["pngBase64"]})
        if sum(map(len, self.tiles.values())) > MAX_SMOKE_TILES:
            lowest = next(kind for kind in reversed(TILE_KINDS) if self.tiles[kind])
            self.tiles[lowest].pop()
            self.cut[lowest] += 1

    def result(self) -> dict[str, Any]:
        return {"tiles": [tile for kind in TILE_KINDS for tile in self.tiles[kind]], "cut": self.cut}


class TileWatch:
    def __init__(self, emulator: Any, reads: TileReads, tiles: TileSet, origin: dict[str, Any], frame: int,
                 starts: list[dict[str, Any]] | None = None) -> None:
        self.emulator, self.memory, self.reads, self.tiles = emulator, emulator.memory, reads, tiles
        self.origin, self.starts = origin, starts
        self.values = reads.watch.read(self.memory)
        scene = self.values[reads.scene]
        self.entered = (scene, frame) if scene in tiles.authored - tiles.shot else None
        self.loaded: int | None = None
        self.ready = False
        tiles.visited.add(scene)

    def frame(self, step: int | None, frame: int) -> None:
        reads, before = self.reads, self.values
        values = self.values = reads.watch.read(self.memory)
        scene, left = values[reads.scene], before[reads.scene]
        self.tiles.visited.add(scene)
        events = []
        if scene != left:
            self.entered = (scene, frame) if scene in self.tiles.authored - self.tiles.shot else None
            self.loaded = None
            if scene in self.tiles.authored:
                self.keep({**self.origin, "step": step, "scene": scene, "frame": frame}, False)
            if {scene, left} <= self.tiles.authored:
                events.append({"kind": "transition", "from": left})
        if self.settled(values, before, frame):
            events.insert(0, {"kind": "scene"})
        events += [{"kind": "death", "probe": term["probe"], "value": values[term["probe"]]} for term in reads.deaths
                   if values[term["probe"]] != before[term["probe"]]
                   and reads.watch.holds([term], values, before, self.memory)]
        events += [{"kind": "pickup", "probe": probe, "value": values[probe]} for probe in reads.pickups
                   if values[probe] > before[probe]]
        self.shoot(events, step, frame, scene)

    def settle(self, step: int, end: int, guard: Callable[[], None]) -> None:
        scene = self.values[self.reads.scene]
        for frame in range(end + 1, end + SCENE_SHOT_FRAMES + 1):
            if self.entered is None:
                return
            guard()
            self.emulator.tick(1, True, False)
            before, self.values = self.values, self.reads.watch.read(self.memory)
            if self.values[self.reads.scene] != scene:
                return
            if self.settled(self.values, before, frame):
                self.shoot([{"kind": "scene"}], step, frame, scene)

    def shoot(self, events: list[dict[str, Any]], step: int | None, frame: int, scene: int) -> None:
        where = {**self.origin, **({} if step is None else {"step": step})}
        if events and events[0]["kind"] == "scene":
            self.tiles.shot.add(scene)
            self.entered = None
            self.keep({**where, "scene": scene, "frame": frame}, self.ready)
        for event in events:
            self.tiles.add(self.emulator.screen.image, {**event, **where, "frame": frame, "scene": scene})

    def keep(self, start: dict[str, Any], settled: bool) -> None:
        if self.starts is None:
            return
        kept = next((index for index, item in enumerate(self.starts) if item["scene"] == start["scene"]), None)
        if kept is None and len(self.starts) < MAX_SMOKE_STARTS:
            self.starts.append({})
        elif kept is None or self.starts[kept]["settled"] or not settled:
            return
        self.starts[-1 if kept is None else kept] = {**start, "settled": settled, "state": saved_state(self.emulator)}

    def settled(self, values: list[int], before: list[int], frame: int) -> bool:
        if self.entered is None:
            return False
        reads = self.reads
        self.ready = False
        if reads.loading is not None and reads.watch.holds(reads.loading, values, before, self.memory):
            self.loaded = None
            return frame - self.entered[1] >= SCENE_SHOT_FRAMES
        self.loaded = frame if self.loaded is None else self.loaded
        self.ready = values[reads.fade] == 0 if reads.fade is not None else frame - self.loaded >= SCENE_SETTLE_FRAMES
        return frame - self.entered[1] >= SCENE_SHOT_FRAMES or self.ready


class StartState(NamedTuple):
    data: bytes
    held: frozenset[str]


def saved_state(emulator: Any) -> bytes:
    buffer = io.BytesIO()
    emulator.save_state(buffer)
    return buffer.getvalue()


class GoalRun:
    def __init__(self, emulator: Any, request: dict[str, Any], reads: TileReads, cancel_event: threading.Event) -> None:
        self.emulator, self.memory, self.cancel_event = emulator, emulator.memory, cancel_event
        self.scenes, self.reads, self.cgb = request["scenes"], reads, reads.watch.cgb
        self.tiles = TileSet({entry["scene"] for entry in self.scenes})
        self.deadline = time.monotonic() + GOAL_RUN_MS / 1000
        for _ in range(SMOKE_BOOT_FRAMES):
            emulator.tick(1, False, False)
        self.power_on = StartState(saved_state(emulator), frozenset())
        scene = reads.watch.read(self.memory)[reads.scene]
        self.starts = None if "soak" not in request else [
            {"scene": scene, "frame": SMOKE_BOOT_FRAMES, "settled": True, "state": self.power_on.data}]

    def load(self, start: StartState) -> None:
        self.emulator.load_state(io.BytesIO(start.data))

    def guard(self) -> None:
        if self.cancel_event.is_set():
            raise SessionCancelled("The emulator operation was cancelled")
        if time.monotonic() >= self.deadline:
            raise GoalTimeLimit

    def frames(self, emulated: int) -> float:
        self.guard()
        return emulated

    def check(self, check: dict[str, Any]) -> dict[str, Any]:
        try:
            return {"id": check["id"], "steps": self.steps(check)}
        except SessionCancelled:
            raise
        except Exception as error:
            return {"id": check["id"], "problem": "failed", "error": utf16_prefix(str(error), 500)}

    def steps(self, check: dict[str, Any]) -> list[dict[str, Any]]:
        start, frame, answers, played = self.power_on, SMOKE_BOOT_FRAMES, [], 0
        self.load(start)
        tiles = TileWatch(self.emulator, self.reads, self.tiles, {"check": check["id"]}, frame, self.starts)
        try:
            for number, step in enumerate(check["steps"], 1):
                self.guard()
                plan = {**goal_step(step, self.scenes), "frame": frame, "margins": True}
                answer = self.search(plan, start)
                answers.append({**{key: value for key, value in answer.items() if key != "inputs"}, "start": frame})
                if answer["outcome"] != "found":
                    break
                frame, played = frame + answer["frames"], number
                if answer["frames"]:
                    start = self.follow(plan, start, answer["inputs"], tiles, number)
            if played:
                self.load(start)
                tiles.settle(played, frame, self.guard)
        except GoalTimeLimit:
            if len(answers) < len(check["steps"]):
                answers.append({"outcome": "interrupted", "start": frame})
        return answers

    def search(self, plan: dict[str, Any], start: StartState) -> dict[str, Any]:
        self.load(start)
        watch = StepWatch({**plan["watch"], "logs": []}, cgb=self.cgb)
        watch.start(self.memory)
        if any(watch.holding[:plan["avoids"]]):
            return {"outcome": "avoidAtStart"}
        if "survives" not in plan and watch.holding[-1]:
            return {"outcome": "found", "inputs": [], "frames": 0}
        return ReachSearch(self.emulator, plan, watch, set(start.held), self.cancel_event, limit=MAX_REACH_FRAMES,
                           deadline=plan["budgetFrames"], clock=self.frames).run()

    def follow(self, plan: dict[str, Any], start: StartState, inputs: list[dict[str, Any]], tiles: TileWatch,
               number: int) -> StartState:
        self.load(start)
        watch = StepWatch({**plan["watch"], "logs": []}, cgb=self.cgb)
        watch.start(self.memory)
        held, frame, stop = set(start.held), plan["frame"], None
        for item in inputs:
            change_buttons(self.emulator, held, set(item["buttons"]))
            for _ in range(item["frames"]):
                self.guard()
                self.emulator.tick(1, True, False)
                frame += 1
                stop = watch.fired(self.memory)
                tiles.frame(number, frame)
                if stop is not None and stop < plan["avoids"]:
                    raise RuntimeError("The route met an avoid when played again")
        if (stop is None) != ("survives" in plan):
            raise RuntimeError("The route did not end on its goal when played again")
        return StartState(saved_state(self.emulator), frozenset(held))


class SoakReads:
    def __init__(self, value: object, scenes: list[dict[str, Any]], rom: bytes, cgb: bool) -> None:
        if not isinstance(value, dict) or set(value) - {"gameTime"} != {"live", "rules"}:
            raise RequestValidationError("A soak reads the live state by its rules, and may read the game time")
        live, rules = value["live"], value["rules"]
        try:
            self.live = {key: bounded_integer(live[key], key, 0xC000, 0xDFFF) for key in SOAK_LIVE}
            self.game_time = None if "gameTime" not in value else bounded_integer(
                value["gameTime"], "gameTime", 0xC000, 0xDFFF)
            self.opcodes, self.ui_wait = ({name: bounded_integer(rules[group][name], name, 0, 0xFF)
                                           for name in names} for group, names in SOAK_RULES.items())
            self.menu_cancel_b, self.dpad, self.context_bytes, self.context_slots = (
                bounded_integer(rules[name], name, 1, 0xFF) for name in SOAK_RULE_NUMBERS)
            self.wait_buttons = [(bounded_integer(flag, "flag", 1, 0xFF), bounded_integer(mask, "mask", 1, 0xFF))
                                 for flag, mask in rules["uiWaitButtons"]]
        except (KeyError, TypeError, ValueError) as error:
            raise RequestValidationError(f"A soak's live reads are incomplete: {error}") from error
        self.rom, self.cgb = rom, cgb
        self.scenes = {entry["scene"] for entry in scenes}
        self.sizes = {entry["scene"]: (entry["width"], entry["height"]) for entry in scenes if "width" in entry}
        self.moves = {entry["scene"]: REACH_MOVES[entry["moves"]] for entry in scenes if "moves" in entry}

    def read(self, memory: Any, address: int, length: int = 1) -> int:
        return int.from_bytes(wram_bytes(memory, address, length, self.cgb), "little")

    def player(self, memory: Any) -> tuple[int, int]:
        actors = self.live["actors"]
        return self.read(memory, actors + 1, 2) // 32, self.read(memory, actors + 3, 2) // 32

    def at(self, context: tuple[int, int, int, bool], delta: int) -> int | None:
        _pointer, pc, bank, _waitable = context
        address = pc + delta
        offset = address if address < 0x4000 else bank * 0x4000 + address - 0x4000
        return self.rom[offset] if address < 0x8000 and 0 <= offset < len(self.rom) else None

    def contexts(self, memory: Any) -> list[tuple[int, int, int, bool]]:
        size, slots, base = self.context_bytes, self.context_slots, self.live["contexts"]
        data, found = wram_bytes(memory, base, size * slots, self.cgb), []
        pointer = self.read(memory, self.live["firstContext"], 2)
        while pointer and len(found) < slots:
            index, rest = divmod(pointer - base, size)
            if rest or not 0 <= index < slots:
                break
            at = index * size
            found.append((pointer, int.from_bytes(data[at:at + 2], "little"), data[at + 2], data[at + 16] != 0))
            pointer = int.from_bytes(data[at + 3:at + 5], "little")
        return found

    def waits(self, memory: Any, locked: bool) -> list[tuple[str, int, bool]]:
        contexts, executing = self.contexts(memory), self.read(memory, self.live["executingContext"], 2)
        active = next((context for context in contexts if context[0] == executing and not context[3]), None)
        if active is not None:
            if self.at(active, -5) == self.opcodes["choice"] and (self.at(active, -4) or 0) > 0:
                joy = self.read(memory, self.live["joyPressed"])
                cancel = (self.at(active, -3) or 0) & self.menu_cancel_b and joy & 0x20
                return [] if not joy & self.dpad and (joy & 0x10 or cancel) else [("menu", 0, True)]
            if self.at(active, -3) == self.opcodes["overlayWait"] and self.at(active, -1) == 1:
                return [("overlay", self.at(active, -2) or 0, True)]
        if executing and not locked:
            return []
        waits = []
        for context in contexts:
            if not context[3] or (locked and context[0] != executing):
                continue
            if self.at(context, 0) == self.opcodes["overlayWait"] and self.at(context, 2) == 0:
                waits.append(("overlay", self.at(context, 1) or 0, False))
            elif self.at(context, 0) == self.opcodes["inputWait"]:
                waits.append(("input", self.at(context, 1) or 0, False))
        return waits

    def waiting(self, memory: Any, locked: bool) -> bool:
        joy, frame_joy, last_joy = (self.read(memory, self.live[key]) for key in ("joyPressed", "frameJoy", "lastJoy"))
        window_y = self.read(memory, self.live["windowY"])
        arrived = (self.read(memory, self.live["windowX"]) == self.read(memory, self.live["windowTargetX"])
                   and window_y == self.read(memory, self.live["windowTargetY"]))
        drawn = self.read(memory, self.live["textDrawn"]) != 0
        for kind, value, modal in self.waits(memory, locked):
            if kind == "menu":
                return True
            if kind == "input":
                if value and (frame_joy == last_joy or not frame_joy & value):
                    return True
                continue
            waited = [mask for flag, mask in self.wait_buttons if value & flag]
            ready = ((not value & self.ui_wait["text"] or drawn)
                     and (not value & self.ui_wait["window"] or arrived))
            if waited and ready and (modal or not all(joy & mask for mask in waited)):
                return True
        return False


class SoakWatch:
    def __init__(self, reads: SoakReads, memory: Any, reached: bool) -> None:
        self.reads, self.memory, self.reached = reads, memory, reached
        self.time = None if reads.game_time is None else reads.read(memory, reads.game_time)
        self.still = self.locked = self.unknown = 0

    def check(self, scene: int, loading: bool, frame: int) -> tuple[str, str] | None:
        reads, memory = self.reads, self.memory
        known = scene in reads.scenes
        armed = self.reached or frame > BAD_SCENE_ARMED_FRAME
        self.unknown = 0 if known else self.unknown + 1 if armed else 0
        self.reached = self.reached or known
        if self.unknown == BAD_SCENE_FRAMES:
            return "badScene", f"the scene pointer {scene:#08x} named no scene for {BAD_SCENE_FRAMES} frames"
        if reads.game_time is not None:
            now = reads.read(memory, reads.game_time)
            self.still, self.time = self.still + 1 if now == self.time else 0, now
            if self.still >= FROZEN_FRAMES and self.reached:
                return "frozen", f"_game_time stayed {now} for {self.still} frames"
        locked = reads.read(memory, reads.live["lockState"]) != 0
        self.locked = self.locked + 1 if locked and not reads.waiting(memory, locked) else 0
        if self.locked == LOCKED_FRAMES:
            return "locked", f"a script held the player for {LOCKED_FRAMES} frames without waiting for input"
        size = reads.sizes.get(scene)
        if size is None or loading or not reads.read(memory, reads.live["actorsLength"]):
            return None
        for axis, value, extent in zip("xy", reads.player(memory), size, strict=True):
            shown = value - MAP_WRAP_PIXELS if value >= MAP_WRAP_PIXELS - MAP_SLACK_PIXELS > extent else value
            if not -MAP_SLACK_PIXELS <= shown <= extent + MAP_SLACK_PIXELS:
                return "outOfMap", f"player {axis} {shown} px, scene 0-{extent} px"
        return None


class Soak:
    def __init__(self, emulator: Any, reads: TileReads, soak: SoakReads, tiles: TileSet, seed: str,
                 cancel_event: threading.Event) -> None:
        self.emulator, self.reads, self.soak, self.tiles, self.seed = emulator, reads, soak, tiles, seed
        self.cancel_event = cancel_event
        self.deadline = time.monotonic() + SMOKE_SOAK_MS / 1000
        self.findings: list[dict[str, Any]] = []
        self.frames = 0

    def run(self, starts: list[dict[str, Any]]) -> dict[str, Any]:
        soaked = 0
        try:
            for start in starts:
                self.play(start)
                soaked += 1
        except GoalTimeLimit:
            pass
        visited = sorted(self.tiles.visited & self.tiles.authored)
        return {"status": "ran" if soaked == len(starts) else "truncated", "starts": soaked,
                "notSoaked": len(starts) - soaked, "frames": self.frames, "findings": self.findings,
                "visited": visited}

    def guard(self) -> None:
        if self.cancel_event.is_set():
            raise SessionCancelled("The emulator operation was cancelled")
        if time.monotonic() >= self.deadline:
            raise GoalTimeLimit

    def play(self, start: dict[str, Any]) -> None:
        origin = {key: start[key] for key in ("scene", "check", "step") if key in start}
        self.emulator.load_state(io.BytesIO(start["state"]))
        held = set(BUTTONS)
        change_buttons(self.emulator, held, set())
        rng = random.Random(f"{self.seed}:{start['scene']}")
        tiles = TileWatch(self.emulator, self.reads, self.tiles, {"start": origin}, start["frame"])
        watch = SoakWatch(self.soak, self.emulator.memory, start["scene"] in self.soak.scenes)
        frame, end = start["frame"], start["frame"] + SMOKE_START_FRAMES
        while frame < end:
            move = rng.choice(self.soak.moves.get(tiles.values[self.reads.scene], REACH_MOVES["boot"]))
            for buttons, frames in move.segments:
                change_buttons(self.emulator, held, set(buttons))
                for _ in range(min(frames, end - frame)):
                    self.guard()
                    self.emulator.tick(1, True, False)
                    frame += 1
                    self.frames += 1
                    tiles.frame(None, frame)
                    scene = tiles.values[self.reads.scene]
                    loading = self.reads.loading is not None and self.reads.watch.holds(
                        self.reads.loading, tiles.values, tiles.values, self.emulator.memory)
                    found = watch.check(scene, loading, frame)
                    if found is not None:
                        self.found(tiles, origin, frame, scene, found)
                        return

    def found(self, tiles: TileWatch, origin: dict[str, Any], frame: int, scene: int,
              found: tuple[str, str]) -> None:
        invariant, detail = found
        if len(self.findings) >= MAX_SMOKE_FINDINGS or any(
                (seen["invariant"], seen["scene"]) == (invariant, scene) for seen in self.findings):
            return
        self.findings.append({"invariant": invariant, "scene": scene, "frame": frame, "start": origin,
                              "detail": detail})
        tiles.shoot([{"kind": "finding", "invariant": invariant}], None, frame, scene)


class ReplayComparison:
    """A recorded attempt's frames, compared in order with the same moments of a replay of its inputs.

    Every frame is compared by the compact hash the attempt kept of it. An older recording kept none, so there only
    the frames it retained as images (every few frames and each step's end) are compared: `coverage` says which."""

    def __init__(self, branch: dict[str, Any], end: int) -> None:
        initial_frames = branch["startingCondition"]["initialFrames"]
        actions = branch["actions"][:end]
        evidence = [dict(item) for item in branch["evidence"] if item["actionIndex"] <= end]
        # Every retained frame lies on an action boundary (recording flushes steps before it keeps a frame),
        # except the boot's, which lie within the initial frames before the first action.
        boundaries = [initial_frames]
        for action in actions:
            boundaries.append(boundaries[-1] + (action["frames"] if action["type"] == "step" else 0))
        previous = (0, 0)
        for item in evidence:
            moment = (item["actionIndex"], item["frame"])
            if (moment < previous or item["actionIndex"] >= len(boundaries)
                    or (item["frame"] > initial_frames if item["actionIndex"] == 0
                        else item["frame"] != boundaries[item["actionIndex"]])):
                raise ValueError("The recording's retained frames do not line up with its inputs")
            previous = moment
        # The hash of frame n (1 onward) is at (n - 1) * FRAME_HASH_CHARS; a frame the attempt kept none of is unknown.
        self.hashes = "".join([branch["bootHashes"] or UNKNOWN_FRAME_HASH * initial_frames] + [
            hashes or UNKNOWN_FRAME_HASH * action["frames"]
            for action, hashes in zip(actions, branch["frameHashes"], strict=False) if action["type"] == "step"])
        frames = len(self.hashes) // FRAME_HASH_CHARS
        unknown = self.hashes.count(UNKNOWN_FRAME_HASH)
        self.coverage = "every-frame" if unknown == 0 else "retained-frames" if unknown == frames else "partial"
        self.pending = deque(evidence)
        self.compared = 0
        self.differing = 0
        self.last_frame: int | None = None
        self.last_matched_frame: int | None = None
        self.divergence: dict[str, Any] | None = None
        self.expected: dict[str, Any] | None = None
        self.actual: Any | None = None

    def compare(self, action_index: int, frame: int, image: Any, pixels: str | None = None) -> bool:
        """Compare the replay's frame (its RGBA SHA-256 `pixels`, worked out when not given) with the attempt's at
        this moment: the kept hash of that frame and any image retained there. True when it is the first difference."""
        kept = self.hashes[(frame - 1) * FRAME_HASH_CHARS:frame * FRAME_HASH_CHARS] if frame else UNKNOWN_FRAME_HASH
        retained = []
        while self.pending and (self.pending[0]["actionIndex"], self.pending[0]["frame"]) == (action_index, frame):
            retained.append(self.pending.popleft())
        if kept == UNKNOWN_FRAME_HASH and not retained:
            return False
        pixels = pixels or rgba_digest(image)
        differs = (kept != UNKNOWN_FRAME_HASH and kept != pixels[:FRAME_HASH_CHARS]) or any(
            item["rgbaSha256"] != pixels for item in retained)
        if frame != self.last_frame:
            # A button change compares the frame a step before it already played: count each frame once.
            self.last_frame = frame
            self.compared += 1
            if differs:
                self.differing += 1
        if not differs:
            if self.divergence is None:
                self.last_matched_frame = frame
            return False
        if self.divergence is not None:
            return False
        self.divergence = {"frame": frame, "actionIndex": action_index, "lastMatchedFrame": self.last_matched_frame}
        self.expected = retained[0] if retained else None
        self.actual = image.convert("RGBA")
        return True


class TimelineExecutionError(RuntimeError):
    def __init__(
        self,
        message: str,
        *,
        failed_action_index: int,
        start_frame: int,
        frame: int,
        active_buttons: set[str],
        requested_frames: int | None = None,
        applied_buttons: set[str] | None = None,
        sampled_buttons: set[str] | None = None,
    ) -> None:
        super().__init__(message)
        self.failed_action_index = failed_action_index
        self.start_frame = start_frame
        self.frame = frame
        self.active_buttons = sorted(active_buttons)
        self.requested_frames = requested_frames
        self.applied_buttons = None if applied_buttons is None else sorted(applied_buttons)
        self.sampled_buttons = None if sampled_buttons is None else sorted(sampled_buttons)
        self.recording_span: dict[str, Any] | None = None

    def record(self) -> dict[str, Any]:
        return {
            "message": str(self),
            "failedActionIndex": self.failed_action_index,
            "advancedFrames": self.frame - self.start_frame,
            "startFrame": self.start_frame,
            "frame": self.frame,
            "activeButtons": self.active_buttons,
            **({"requestedFrames": self.requested_frames} if self.requested_frames is not None else {}),
            **({"appliedButtons": self.applied_buttons} if self.applied_buttons is not None else {}),
            **({"sampledButtons": self.sampled_buttons} if self.sampled_buttons is not None else {}),
            **({"recordingSpan": self.recording_span} if self.recording_span is not None else {}),
        }


def png_sample(image: Any) -> dict[str, Any]:
    """A native framebuffer as a returned PNG: its base64 bytes and the SHA-256 of the PNG and of its RGBA pixels."""
    rgba = image.convert("RGBA")
    if rgba.size != (160, 144):
        raise RuntimeError("The emulator framebuffer must have native 160 x 144 dimensions")
    buffer = io.BytesIO()
    rgba.save(buffer, format="PNG")
    data = buffer.getvalue()
    return {"width": rgba.width, "height": rgba.height, "sha256": digest(data), "rgbaSha256": digest(rgba.tobytes()),
            "pngBase64": base64.b64encode(data).decode("ascii")}


def cartridge_cgb(rom: bytes) -> bool:
    """Whether the cartridge header asks for colour hardware."""
    return rom[0x143:0x144] in {b"\x80", b"\xc0"}


def create_pyboy(rom: bytes, cgb: bool | None, sound_emulated: bool) -> Any:
    from pyboy import PyBoy

    # With the APU's registers emulated a game's sound can be checked; no audio is sampled (tick(..., False)).
    # Sessions before audio checks ran without them, and a game that reads them plays differently.
    options: dict[str, Any] = {"window": "null", "sound_emulated": sound_emulated}
    if cgb is not None:
        options["cgb"] = cgb
    if cgb is False:
        # PyBoy's default boot ROM follows the cartridge header, independently
        # of its hardware override. Dual-mode ROMs need the DMG handoff too.
        bootrom = importlib.resources.files("pyboy").joinpath("core", "bootrom_dmg.bin")
        if not bootrom.is_file():
            raise RuntimeError("The installed PyBoy runtime is missing its bundled DMG boot ROM; "
                               "repair the emulator runtime before requesting monochrome mode")
        # PyBoy reads the boot ROM during construction. Keep an extracted
        # package resource alive until then, without modifying its bytes.
        with importlib.resources.as_file(bootrom) as bootrom_path:
            return PyBoy(io.BytesIO(rom), bootrom=str(bootrom_path), **options)
    return PyBoy(io.BytesIO(rom), **options)


class EmulatorWorker:
    def __init__(self, project_root: Path, cancel_event: threading.Event | None = None) -> None:
        self.project_root = project_root.resolve(strict=True)
        if not self.project_root.is_dir():
            raise ValueError("The emulator project root must be a directory")

        self.emulator: Any | None = None
        self.rom_path: Path | None = None
        self.cgb = False
        self.frame = 0
        self.active_buttons: set[str] = set()
        self.sampled_buttons: set[str] = set()
        self.controller_dirty = False
        self.rom_bytes: bytes | None = None
        self.rom_sha256: str | None = None
        self.rom_unstamped_sha256: str | None = None
        self.runtime: dict[str, Any] | None = None
        self.recording: Recording | None = None
        self.last_recording_path: Path | None = None
        self.restored_image: Any | None = None
        self.cancel_event = cancel_event or threading.Event()
        self.execution_ns = 0
        # Retained as an invariant for same-runtime state/review helpers. No
        # worker request can start a running clock: all play is explicit stepping.
        self.clock_run_started_ns: int | None = None
        self.total_frames = 0

    @property
    def paused(self) -> bool:
        return self.clock_run_started_ns is None

    def require_paused(self) -> None:
        if not self.paused:
            raise RuntimeError("Exact frame stepping requires a paused emulator; pause it first")

    def require_mutable(self) -> None:
        self.require_emulator()
        if self.recording is not None and self.recording.status != "recording":
            raise RuntimeError("This recording is finalized; restart the ROM before advancing or changing inputs")

    def require_recording(self) -> Recording:
        if self.recording is None:
            raise RuntimeError("No recorded playtest is active; run the ROM with recording: {} first")
        return self.recording

    def clock_snapshot(self) -> dict[str, Any]:
        # Observations do not sample a host clock or change its snapshot. This
        # measures time spent executing native frames, never a paced-play rate.
        return {"mode": "paused" if self.paused else "running", "clockHz": GB_HZ,
                "dotsPerFrame": FRAME_DOTS, "executionWallTimeMs": self.execution_ns / 1_000_000,
                "gameTimeMs": self.frame * FRAME_DOTS * 1000 / GB_HZ}

    def pause_clock(self) -> None:
        self.clock_run_started_ns = None

    def current_image(self) -> Any:
        return self.restored_image if self.restored_image is not None else self.require_emulator().screen.image

    def record_current(self, reason: str) -> dict[str, Any] | None:
        if self.recording is not None and self.recording.status == "recording":
            return self.recording.record_frame(self.current_image(), reason=reason)
        return None

    def resolve_project_path(self, value: object, *, existing: bool) -> Path:
        if not isinstance(value, str) or not value.strip():
            raise ValueError("A non-empty project-relative or absolute path is required")

        candidate = Path(value).expanduser()
        if not candidate.is_absolute():
            candidate = self.project_root / candidate

        resolved = candidate.resolve(strict=existing)
        if not resolved.is_relative_to(self.project_root):
            raise ValueError("Emulator paths must remain inside the project root")
        return resolved

    def require_emulator(self) -> Any:
        if self.emulator is None:
            raise RuntimeError("No ROM is running; open a ROM before using the emulator")
        return self.emulator

    @staticmethod
    def validate_frames(value: object, *, minimum: int = 1) -> int:
        if isinstance(value, bool) or not isinstance(value, int):
            raise ValueError("Frame counts must be integers")
        if value < minimum or value > MAX_FRAMES:
            raise ValueError(f"Frame counts must be between {minimum} and {MAX_FRAMES}")
        return value

    def advance(self, frames: int, *, source: str = "manual", initial: bool = False,
                on_frame: Any = None, until: Any = None) -> None:
        """Play frames. `on_frame(frame, pixels)` sees each one with its RGBA SHA-256; True stops after it."""
        if frames == 0:
            return
        self.require_mutable()
        emulator = self.require_emulator()
        recording = self.recording
        if until is None and recording is not None and recording.total_frames + frames > recording.limits["maxFrames"]:
            raise RecordingLimitError("Recording frame limit reached; the attempt was retained")
        start_frame = self.frame
        execution_started_ns = time.monotonic_ns()
        try:
            for _ in range(frames):
                if self.cancel_event.is_set():
                    raise SessionCancelled("The emulator operation was cancelled")
                if recording is not None and self.execution_ns + time.monotonic_ns() - execution_started_ns >= recording.limits["maxWallTimeMs"] * 1_000_000:
                    raise RecordingLimitError("Recording execution wall-time limit reached; the attempt was retained")
                if recording is not None and recording.total_frames >= recording.limits["maxFrames"]:
                    raise RecordingLimitError("Recording frame limit reached; the attempt was retained")
                if recording is not None:
                    # Reserve journal capacity before a tick. PNGs are charged
                    # by their encoded size; full storage retains the executed
                    # timeline and explicitly marks unavailable evidence.
                    recording.check_budget(2048)
                try:
                    before = getattr(emulator, "frame_count", None)
                    if isinstance(before, bool) or not isinstance(before, int):
                        raise RuntimeError("The native starting frame counter is unavailable")
                    alive = emulator.tick(1, True, False)
                    after = getattr(emulator, "frame_count", None)
                except Exception as error:
                    raise NativeFrameAccountingError(
                        f"The native tick failed without authenticated frame accounting: {error}",
                        start_frame=start_frame, confirmed_frame=self.frame, sampled_buttons=self.sampled_buttons,
                    ) from error
                if isinstance(after, bool) or not isinstance(after, int) or after - before != 1:
                    raise NativeFrameAccountingError(
                        "PyBoy did not authenticate exactly one native frame tick",
                        start_frame=start_frame, confirmed_frame=self.frame, sampled_buttons=self.sampled_buttons,
                    )
                self.frame += after - before
                self.total_frames += after - before
                self.sampled_buttons = set(self.active_buttons)
                self.controller_dirty = False
                self.restored_image = None
                pixels = rgba_digest(self.current_image()) if recording is not None or on_frame is not None else None
                if recording is not None:
                    recording.advanced(self.frame, source=source, initial=initial, pixels=pixels)
                    if recording.total_frames % recording.limits["sampleEveryFrames"] == 0:
                        recording.record_frame(self.current_image(), reason="boot-periodic" if initial else "periodic")
                if not alive:
                    raise RuntimeError("The emulator stopped while advancing frames")
                if on_frame is not None and on_frame(self.frame, pixels):
                    break
                if until is not None and until():
                    break
            # The historical clock-source helper may leave an uncommitted
            # prefix in archive regressions. No live request schedules it.
            if recording is not None and not initial and source != "clock":
                recording.record_frame(self.current_image(), reason="step-end")
        finally:
            # Paused/model-thinking time is not execution. Accumulate on both
            # success and partial failure so another call cannot reset the limit.
            self.execution_ns += time.monotonic_ns() - execution_started_ns

    def state(self) -> dict[str, Any]:
        self.require_emulator()
        image = self.current_image()
        return {
            "romPath": str(self.rom_path),
            "frame": self.frame,
            "width": image.width,
            "height": image.height,
            "activeButtons": sorted(self.active_buttons),
            "sampledButtons": sorted(self.sampled_buttons),
            "cgb": self.cgb,
            "romSha256": self.rom_sha256,
            "runtime": self.runtime,
            "paused": self.paused,
            "clock": self.clock_snapshot(),
            **({"recording": self.recording.snapshot()} if self.recording is not None else {}),
        }

    def open(self, params: dict[str, Any]) -> dict[str, Any]:
        self.boot(self.load(self.session_plan(params)))
        return self.state()

    def session_plan(self, params: dict[str, Any], *, frames: int = 0) -> dict[str, Any]:
        """Check a new session's ROM, boot, hardware and recording without touching the current session.

        `frames` are the frames the session is about to play after its boot, held to the recording's limit too."""
        rom_path = self.resolve_project_path(params.get("romPath"), existing=True)
        if not rom_path.is_file() or rom_path.suffix.lower() not in {".gb", ".gbc"}:
            raise ValueError("The ROM must be an existing .gb or .gbc file")

        initial_frames = self.validate_frames(params.get("initialFrames", 120), minimum=0)
        cgb = params.get("cgb")
        if cgb is not None and not isinstance(cgb, bool):
            raise ValueError("The cgb option must be a boolean")

        recording_option = params.get("recording", False)
        limits = recording_limits(recording_option) if recording_option is not False else None
        if limits is not None and initial_frames > limits["maxFrames"]:
            raise ValueError("Initial frames exceed the recording frame limit")
        if limits is not None and initial_frames + frames > limits["maxFrames"]:
            raise ValueError(f"The replay plays {initial_frames + frames} frames, more than the recording's maxFrames "
                             f"({limits['maxFrames']}); raise recording.maxFrames or pass recording:false")
        recording_path = None
        if limits is not None:
            recording_path = self.resolve_project_path(recording_option.get("outputPath", f"artifacts/playtests/session-{uuid.uuid4().hex}"), existing=False)
            if recording_path.exists():
                raise ValueError("A recording output directory must be new; existing attempts are never overwritten")
            check_recording_quota(recording_path.parent, limits["maxBytes"])
        return {"romPath": rom_path, "rom": rom_path.read_bytes(), "initialFrames": initial_frames, "cgb": cgb,
                "soundEmulated": True, "limits": limits, "recordingPath": recording_path, "symbols": params.get("symbols")}

    def build_symbols(self, receipt: object, rom_sha256: str) -> bytes | None:
        """The linker symbols the official build captured with this exact ROM, or None.

        The engine passes the ROM and symbol SHA-256s its build recorded together. A ROM built another way, symbols
        left from an earlier build, or a changed or unreadable file gives none, and the ROM matches only itself."""
        if not isinstance(receipt, dict) or receipt.get("romSha256") != rom_sha256:
            return None
        try:
            symbols = bounded_recording_metadata(self.resolve_project_path(receipt.get("path"), existing=True), 1024 * 1024)
        except (OSError, ValueError, RuntimeError):
            # Before Python 3.13 a strict resolve raises RuntimeError on a symbolic link loop.
            return None
        return symbols if digest(symbols) == receipt.get("sha256") else None

    def load(self, plan: dict[str, Any]) -> int:
        """End the current session and start a clean one from a session plan, recorded when asked, before its
        boot frames; returns those frames."""
        raw, cgb, limits, initial_frames = plan["rom"], plan["cgb"], plan["limits"], plan["initialFrames"]
        rom_sha256 = digest(raw)
        self.stop()
        if self.cancel_event.is_set():
            raise SessionCancelled("The emulator open request was cancelled")

        # Every session is an isolated clean boot. A file-like cartridge never
        # discovers adjacent battery RAM or RTC files, even without recording.
        self.emulator = create_pyboy(raw, cgb, plan["soundEmulated"])
        self.emulator.set_emulation_speed(0)
        self.rom_path = plan["romPath"]
        self.rom_bytes = raw
        self.rom_sha256 = rom_sha256
        symbols = self.build_symbols(plan["symbols"], rom_sha256)
        self.rom_unstamped_sha256 = unstamped_rom_digest(raw, symbols) if symbols is not None else None
        self.runtime = {"name": "PyBoy", "version": importlib.metadata.version("pyboy"),
                        "protocolVersion": PROTOCOL_VERSION, "workerSha256": WORKER_SHA256,
                        "soundEmulated": plan["soundEmulated"]}
        self.cgb = cgb if cgb is not None else cartridge_cgb(raw)
        self.frame = 0
        self.total_frames = 0
        self.active_buttons.clear()
        self.sampled_buttons.clear()
        self.controller_dirty = False
        self.restored_image = None
        self.execution_ns = 0
        self.clock_run_started_ns = None
        self.recording = None
        if limits is not None:
            rtc = host_clock_rtc(raw)
            self.recording = Recording(plan["recordingPath"], limits=limits,
                                       rom={"sha256": rom_sha256, "cgb": self.cgb, "cartridgeType": raw[0x147] if len(raw) > 0x147 else None,
                                            **({"unstampedSha256": self.rom_unstamped_sha256} if self.rom_unstamped_sha256 else {}),
                                            "deterministicReplaySupported": not rtc,
                                            "knownNondeterminism": ["host-clock-rtc"] if rtc else []}, runtime=self.runtime,
                                       initial_frames=initial_frames, resolve_path=self.resolve_project_path)
            self.last_recording_path = plan["recordingPath"]
            self.record_current("boot")
        return initial_frames

    def boot(self, frames: int) -> None:
        """Run a loaded session's remaining boot frames and mark its recording's boot complete."""
        self.advance(frames - self.frame, initial=self.recording is not None)
        if self.recording is not None:
            self.recording.boot_complete()
            self.record_current("boot-complete")

    def replay(self, params: dict[str, Any]) -> dict[str, Any]:
        """Boot a ROM as a recorded attempt booted and play its inputs again, comparing every frame with the attempt's.

        Stops at the first frame that differs unless asked to continue; the session stays open where the replay
        ended, recorded as a new attempt unless recording is false."""
        if not isinstance(params, dict) or not {"romPath", "recordingPath"} <= set(params) or set(params) - {
                "romPath", "recordingPath", "sessionId", "branchId", "toActionIndex", "onDivergence", "recording",
                "symbols"}:
            raise RequestValidationError("Replay requires romPath and recordingPath, with optional sessionId, "
                                         "branchId, toActionIndex, onDivergence, recording and symbols")
        on_divergence = params.get("onDivergence", "stop")
        if on_divergence not in {"stop", "continue"}:
            raise RequestValidationError("onDivergence must be stop or continue")
        recording = params.get("recording", False)
        if recording is not False and not isinstance(recording, dict):
            raise RequestValidationError("The recording option must be an object or false")
        try:
            # Checked before the current session ends, so a refusal leaves it running.
            source = self.recording_data({"recordingPath": params["recordingPath"]})
            expected = params.get("sessionId")
            if expected is not None and expected != source["sessionId"]:
                raise ValueError(f"recordingPath holds the attempt {source['sessionId']}, not {expected}: that attempt "
                                 "is gone and another was recorded in its folder")
            branch_id = params.get("branchId", source["branchId"])
            branch = source["branchesById"].get(branch_id)
            if branch is None:
                raise ValueError("The requested recording branch does not exist")
            condition = branch["startingCondition"]
            if condition.get("type") != "clean-boot":
                raise ValueError("Only an attempt recorded from a clean boot can be replayed")
            count = len(branch["actions"])
            end = bounded_integer(params.get("toActionIndex", count), "toActionIndex", 0, count)
            restored = branch.get("crossBuildRestore")
            if restored is not None and end > restored["actionIndex"]:
                raise ValueError(
                    f"This attempt goes on from a checkpoint of another build (ROM {restored['romSha256'][:16]}) "
                    f"restored after action {restored['actionIndex']}: its battery RAM holds that build's save "
                    f"signature, which a clean boot of a ROM cannot reproduce. Replay with toActionIndex up to "
                    f"{restored['actionIndex']}, or restore the checkpoint")
            # Copies: loading the ROM finishes an active source recording, which appends to its live branch.
            actions = [dict(action) for action in branch["actions"][:end]]
            comparison = ReplayComparison(branch, end)
            rom = self.resolve_project_path(params["romPath"], existing=True).read_bytes()
            plan = self.session_plan({
                "romPath": params["romPath"], "initialFrames": condition["initialFrames"], "symbols": params.get("symbols"),
                "recording": False if recording is False else {**source["limits"], **recording},
                # The cartridge default unless the attempt chose other hardware, as its own boot did.
                **({} if condition["cgb"] == cartridge_cgb(rom) else {"cgb": condition["cgb"]}),
            }, frames=sum(action["frames"] for action in actions if action["type"] == "step"))
            # The APU as the attempt ran it: recordings without soundEmulated predate it and ran with it off.
            plan["soundEmulated"] = source["runtime"].get("soundEmulated") is True
        except (OSError, ValueError, RuntimeError) as error:
            raise RequestValidationError(str(error)) from error
        # The session this replay ends, so the caller can say so: an attempt still recording is finished by it.
        ended = None
        if self.emulator is not None:
            ended = {"romSha256": self.rom_sha256, "frame": self.frame}
            if self.recording is not None:
                ended["recording"] = {key: value for key, value in self.recording.snapshot().items()
                                      if key in ("recordingPath", "sessionId", "branchId", "status")}
        self.load(plan)
        stop = on_divergence == "stop"

        def compare(index: int) -> Any:
            return lambda frame, pixels: comparison.compare(index, frame, self.current_image(), pixels) and stop

        stopped = comparison.compare(0, 0, self.current_image()) and stop
        if not stopped:
            self.advance(condition["initialFrames"], initial=self.recording is not None, on_frame=compare(0))
            stopped = stop and comparison.divergence is not None
        self.boot(self.frame)
        replayed = 0
        for index, action in enumerate(actions, 1):
            if stopped:
                break
            if action["type"] == "step":
                target = self.frame + action["frames"]
                self.advance(action["frames"], on_frame=compare(index))
                if self.frame == target:
                    replayed = index
            else:
                self.set_buttons(set(action["buttons"]))
                replayed = index
                comparison.compare(index, self.frame, self.current_image())
            stopped = stop and comparison.divergence is not None
        nondeterminism = sorted(set(source["rom"].get("knownNondeterminism", []))
                                | ({"host-clock-rtc"} if host_clock_rtc(rom) else set()))
        report: dict[str, Any] = {
            "status": "diverged" if comparison.divergence else "matched",
            "source": {"recordingPath": source["recordingPath"], "sessionId": source["sessionId"],
                       "branchId": branch_id, "romSha256": source["rom"]["sha256"],
                       "actionCount": len(branch["actions"]), "sameRuntime": source["runtime"] == self.runtime},
            "toActionIndex": end, "replayedActions": replayed, "comparedFrames": comparison.compared,
            "coverage": comparison.coverage, "deterministic": not nondeterminism,
            **({"knownNondeterminism": nondeterminism} if nondeterminism else {}),
            **({"endedSession": ended} if ended is not None else {}),
        }
        if self.recording is not None and self.recording.status == "recording":
            self.recording.replayed({"source": {key: report["source"][key] for key in ("recordingPath", "sessionId", "branchId", "romSha256")},
                                     "toActionIndex": end, "replayedActions": replayed, "status": report["status"]})
        samples = []
        if comparison.divergence is not None:
            report["divergence"] = {**comparison.divergence, "differingFrames": comparison.differing}
            expected = comparison.expected
            if expected is not None:
                report["divergence"]["expectedSha256"] = expected["sha256"]
                try:
                    data = self.verified_evidence_bytes(expected)[1]
                    samples.append({"role": "expected", "frame": expected["frame"], "width": expected["width"],
                                    "height": expected["height"], "sha256": expected["sha256"],
                                    "rgbaSha256": expected["rgbaSha256"], "pngBase64": base64.b64encode(data).decode("ascii")})
                except (OSError, ValueError):
                    # The source's retained file is supporting evidence; the comparison used its recorded hash.
                    pass
            samples.append({**png_sample(comparison.actual), "role": "actual", "frame": comparison.divergence["frame"]})
            report["divergence"]["actualSha256"] = samples[-1]["sha256"]
        if comparison.divergence is None or self.frame != comparison.divergence["frame"]:
            samples.append({**png_sample(self.current_image()), "role": "end", "frame": self.frame})
        return {**self.state(), "replay": report, "samples": samples}

    def step(self, params: dict[str, Any]) -> dict[str, Any]:
        self.require_paused()
        self.advance(self.validate_frames(params.get("frames", 1)))
        return self.state()

    def frame_sample(self) -> dict[str, Any]:
        """Encode the current real framebuffer without capture or journal writes."""
        result = {"frame": self.frame, **png_sample(self.current_image()), "sampledButtons": sorted(self.sampled_buttons)}
        if self.recording is not None:
            evidence = self.recording.branches[self.recording.branch_id]["evidence"]
            if evidence:
                current = evidence[-1]
                if (current["frame"] == self.frame and current["sha256"] == result["sha256"]
                        and current["rgbaSha256"] == result["rgbaSha256"]):
                    try:
                        result["path"] = str(self.verified_evidence_bytes(current)[0])
                    except (OSError, ValueError, RuntimeError):
                        # Retained files are optional supporting evidence. A
                        # missing/corrupt archive must not prevent recovery of
                        # this verified live framebuffer or trigger any repair.
                        pass
        return result

    @staticmethod
    def step_inputs(params: object) -> list[dict[str, Any]]:
        """The validated ordered inputs of one play step: each a full held-button set, its frames and samples."""
        if not isinstance(params, dict) or "inputs" not in params or set(params) - {"inputs", "watch"}:
            raise RequestValidationError("A play step accepts only an ordered inputs list and a watch")
        inputs = params["inputs"]
        if not isinstance(inputs, list) or not 1 <= len(inputs) <= MAX_STEP_INPUTS:
            raise RequestValidationError(f"A play step requires 1 to {MAX_STEP_INPUTS} inputs")
        validated = []
        for index, item in enumerate(inputs):
            if not isinstance(item, dict) or set(item) != {"buttons", "frames", "samples"}:
                raise RequestValidationError(f"Play step input {index} requires buttons, frames, and samples")
            buttons = item["buttons"]
            if (not isinstance(buttons, list) or len(buttons) > len(BUTTONS)
                    or any(not isinstance(button, str) or button not in BUTTONS for button in buttons)
                    or len(set(buttons)) != len(buttons)):
                raise RequestValidationError(f"Play step input {index} requires a full unique set of Game Boy buttons")
            try:
                frames = bounded_integer(item["frames"], f"play step input {index} frames", 1, MAX_FRAMES)
                samples = bounded_integer(item["samples"], f"play step input {index} samples", 0, MAX_STEP_SAMPLES)
            except ValueError as error:
                raise RequestValidationError(str(error)) from error
            validated.append({"buttons": set(buttons), "frames": frames, "samples": min(samples, frames)})
        if sum(item["frames"] for item in validated) > MAX_FRAMES:
            raise RequestValidationError(f"A play step may advance at most {MAX_FRAMES} frames in all")
        if validated[-1]["samples"] < 1 or sum(item["samples"] for item in validated) > MAX_STEP_SAMPLES:
            raise RequestValidationError(f"A play step samples its last frame and at most {MAX_STEP_SAMPLES} frames in all")
        return validated

    def play_step(self, params: dict[str, Any]) -> dict[str, Any]:
        # Validate the entire request before controller events, ticks, encoding,
        # or journal effects. Unknown/legacy fields never silently change play.
        inputs = self.step_inputs(params)
        watch = StepWatch(params["watch"], cgb=self.cgb) if "watch" in params else None
        if watch is not None and not watch.stops and not watch.logs:
            raise RequestValidationError("A play step's watch needs a stop or a logged probe")
        frames = sum(item["frames"] for item in inputs)
        try:
            self.require_mutable()
            self.require_paused()
        except RuntimeError as error:
            raise RequestValidationError(str(error)) from error
        watched = None
        if watch is not None:
            memory = self.require_emulator().memory
            watch.start(memory)

            def watched() -> bool:
                return watch.frame(memory, self.frame, input_index)
        start_frame = self.frame
        original_buttons = set(self.active_buttons)
        applied_buttons: set[str] | None = None
        input_index = 0
        samples = []
        try:
            stoppable = watch is not None and bool(watch.stops)
            if (not stoppable and self.recording is not None
                    and self.recording.total_frames + frames > self.recording.limits["maxFrames"]):
                raise RecordingLimitError("Recording frame limit reached; the attempt was retained")
            for input_index, item in enumerate(inputs):
                self.set_buttons(item["buttons"])
                applied_buttons = set(self.active_buttons)
                input_start = self.frame
                count = item["samples"]
                # Positive, strictly increasing integer offsets always include
                # the input's exact endpoint; no sample is borrowed from another call.
                targets = [input_start + index * item["frames"] // count for index in range(1, count + 1)]
                for target in targets or [input_start + item["frames"]]:
                    self.advance(target - self.frame, until=watched)
                    if count or (watch is not None and watch.stopped is not None):
                        samples.append({**self.frame_sample(), "inputIndex": input_index})
                    if watch is not None and watch.stopped is not None:
                        break
                if watch is not None and watch.stopped is not None:
                    break
        except Exception as error:
            unknown = native_accounting_error(error)
            if unknown is not None:
                unknown.start_frame = start_frame
                unknown.requested_frames = frames
                # An untrusted native clock cannot establish a final frame.
                # The protocol handler closes this worker without extra ticks.
                raise
            failed_frame = self.frame
            sampled_buttons = set(self.sampled_buttons)
            try:
                self.restore_buttons(original_buttons)
            except Exception as restoration_error:
                try:
                    self.stop()
                except Exception:
                    pass
                raise TimelineExecutionError(
                    f"Play step failed and the emulator session was reset: {error}; "
                    f"held-button restoration failed: {restoration_error}",
                    failed_action_index=input_index, start_frame=start_frame,
                    frame=failed_frame, active_buttons=set(),
                    requested_frames=frames, applied_buttons=applied_buttons, sampled_buttons=sampled_buttons,
                ) from error
            raise TimelineExecutionError(
                f"Play step failed after {failed_frame - start_frame} advanced frames: {error}",
                failed_action_index=input_index, start_frame=start_frame,
                frame=failed_frame, active_buttons=self.active_buttons,
                requested_frames=frames, applied_buttons=applied_buttons, sampled_buttons=sampled_buttons,
            ) from error
        return {**self.state(), "startFrame": start_frame,
                "advancedFrames": self.frame - start_frame,
                "appliedButtons": sorted(inputs[input_index]["buttons"]), "samples": samples,
                **({"watch": watch.result()} if watch is not None else {})}

    def reach_plan(self, params: dict[str, Any]) -> dict[str, Any]:
        plan = reach_request(params)
        self.require_reach_start(plan)
        watch = StepWatch({**plan["watch"], "logs": []}, cgb=self.cgb)
        watch.start(self.require_emulator().memory)
        refusal = self.reach_refusal(plan, watch)
        if refusal is not None:
            return refusal
        if "survives" not in plan and watch.holding[-1]:
            return {"outcome": "found", "inputs": [], "frames": 0, "searchMs": 0, "emulatedFrames": 0}
        room = MAX_REACH_FRAMES
        if self.recording is not None:
            room = min(room, self.recording.limits["maxFrames"] - self.recording.total_frames)
        if room < plan.get("survives", 1):
            return reach_refused("REACH_RECORDING_FULL", f"The recording has {room} frames left; start a new one.")
        return self.reach_search(plan, watch, room)

    def require_reach_start(self, plan: dict[str, Any]) -> None:
        try:
            self.require_mutable()
            self.require_paused()
        except RuntimeError as error:
            raise RequestValidationError(str(error)) from error
        if plan["romSha256"] != self.rom_sha256 or plan["frame"] != self.frame:
            raise RequestValidationError("The emulator session moved on since this reach was planned")

    def reach_refusal(self, plan: dict[str, Any], watch: StepWatch) -> dict[str, Any] | None:
        if host_clock_rtc(self.rom_bytes):
            return reach_refused("REACH_NONDETERMINISTIC", f"{REACH_CLOCK_CARTRIDGE}; step by hand.")
        if self.controller_dirty:
            return reach_refused("REACH_CONTROLLER_PENDING", "The buttons changed since the last frame; step one first.")
        if any(watch.holding[:plan["avoids"]]):
            return reach_refused("REACH_AVOID_ALREADY_TRUE", "An avoid is already true here.")
        return None

    def reach_search(self, plan: dict[str, Any], watch: StepWatch, room: int) -> dict[str, Any]:
        state = io.BytesIO()
        self.require_emulator().save_state(state)
        deadline = time.monotonic() + plan["budgetMs"] / 1000
        scratch = None
        try:
            scratch = create_pyboy(self.rom_bytes, self.cgb, self.runtime["soundEmulated"])
            scratch.set_emulation_speed(0)
            scratch.load_state(io.BytesIO(state.getvalue()))
            return ReachSearch(scratch, plan, watch, self.active_buttons, self.cancel_event, limit=room,
                               deadline=deadline).run()
        except SessionCancelled:
            raise
        except Exception as error:
            return {"outcome": "scratchFailed", "message": utf16_prefix(f"The reach's scratch copy failed: {error}", 500)}
        finally:
            if scratch is not None:
                scratch.stop(save=False)

    def smoke_run(self, params: dict[str, Any]) -> dict[str, Any]:
        request = smoke_request(params)
        rom = self.resolve_project_path(request["romPath"], existing=True).read_bytes()
        if digest(rom) != request["romSha256"]:
            raise RequestValidationError("The ROM changed since this smoke run was planned")
        if host_clock_rtc(rom):
            skipped = {"soak": {"status": "skipped", "reason": REACH_CLOCK_CARTRIDGE}} if "soak" in request else {}
            return {"checks": [{"id": check["id"], "problem": "unavailable", "error": REACH_CLOCK_CARTRIDGE}
                               for check in request["checks"]], **TileSet(set()).result(), **skipped}
        reads = TileReads(request["tiles"], cartridge_cgb(rom))
        soak = None if "soak" not in request else SoakReads(request["soak"], request["scenes"], rom, reads.watch.cgb)
        emulator = create_pyboy(rom, None, True)
        try:
            emulator.set_emulation_speed(0)
            run = GoalRun(emulator, request, reads, self.cancel_event)
            checks = [run.check(check) for check in request["checks"]]
            soaked = {} if soak is None else {"soak": Soak(emulator, reads, soak, run.tiles, request["romSha256"],
                                                            self.cancel_event).run(run.starts)}
            return {"checks": checks, **run.tiles.result(), **soaked}
        finally:
            emulator.stop(save=False)

    def observe(self, params: dict[str, Any]) -> dict[str, Any]:
        if not isinstance(params, dict) or params:
            raise RequestValidationError("Observation accepts an empty object and never applies input")
        state = self.state()
        return {**state, "startFrame": self.frame, "advancedFrames": 0,
                "appliedButtons": sorted(self.active_buttons), "samples": [self.frame_sample()]}

    def input(self, params: dict[str, Any]) -> dict[str, Any]:
        self.require_mutable()
        button = params.get("button")
        action = params.get("action")
        if button not in BUTTONS:
            raise ValueError(f"Unknown Game Boy button: {button!r}")
        if action not in {"press", "release", "tap"}:
            raise ValueError(f"Unknown button action: {action!r}")

        if action == "press":
            self.set_buttons(self.active_buttons | {button})
        elif action == "release":
            self.set_buttons(self.active_buttons - {button})
        else:
            self.require_paused()
            frames = self.validate_frames(params.get("frames", 1))
            original_buttons = set(self.active_buttons)
            self.set_buttons(original_buttons | {button})
            try:
                self.advance(frames)
            finally:
                self.set_buttons(original_buttons, emergency=True)

        return self.state()

    def set_buttons(self, buttons: set[str], *, emergency: bool = False) -> None:
        emulator = self.require_emulator()
        if buttons == self.active_buttons:
            return
        recording = self.recording
        if recording is not None and recording.status == "recording":
            recording.flush_steps(emergency=emergency)
            recording.check_budget(2048, emergency=emergency)
        releases, presses = change_buttons(emulator, self.active_buttons, buttons)
        self.controller_dirty = True
        if recording is not None and recording.status == "recording":
            recording.action({"type": "set_buttons", "buttons": sorted(self.active_buttons)}, emergency=emergency)
            recording.append("controller", releases=releases, presses=presses,
                             activeButtons=sorted(self.active_buttons), appliesBeforeFrame=self.frame + 1, emergency=emergency)

    def validate_timeline_actions(
        self, actions: object, *, require_actions: bool
    ) -> list[dict[str, Any]]:
        if not isinstance(actions, list):
            raise ValueError("An emulator timeline requires an actions array")
        if (require_actions and len(actions) == 0) or len(actions) > MAX_TIMELINE_ACTIONS:
            raise ValueError(
                f"An emulator timeline permits at most {MAX_TIMELINE_ACTIONS} actions"
            )

        advanced_frames = 0
        for index, action in enumerate(actions):
            if not isinstance(action, dict):
                raise ValueError(f"Timeline action {index} must be an object")
            action_type = action.get("type")
            if action_type not in {"hold", "tap", "step", "press", "release", "set_buttons", "hold_buttons"}:
                raise ValueError(f"Unknown timeline action at index {index}: {action_type!r}")

            if action_type in {"set_buttons", "hold_buttons"}:
                buttons = action.get("buttons")
                if not isinstance(buttons, list) or len(buttons) > len(BUTTONS) or any(not isinstance(button, str) or button not in BUTTONS for button in buttons) or len(set(buttons)) != len(buttons):
                    raise ValueError(f"Timeline action {index} requires a unique bounded Game Boy button set")
            elif action_type != "step" and action.get("button") not in BUTTONS:
                raise ValueError(f"Unknown Game Boy button in timeline action {index}")

            if action_type in {"hold", "tap", "step", "hold_buttons"}:
                advanced_frames += self.validate_frames(action.get("frames"))
            if action_type in {"hold", "tap", "hold_buttons"} and "settleFrames" in action:
                advanced_frames += self.validate_frames(action["settleFrames"], minimum=0)

            if advanced_frames > MAX_FRAMES:
                raise ValueError(f"An emulator timeline may advance at most {MAX_FRAMES} frames")

        return actions

    def restore_buttons(self, original_buttons: set[str]) -> None:
        self.set_buttons(original_buttons, emergency=True)

    def execute_action(self, action: dict[str, Any]) -> None:
        action_type = action["type"]
        if action_type == "step":
            self.require_paused()
            self.advance(action["frames"])
            return
        if action_type == "set_buttons":
            self.set_buttons(set(action["buttons"]))
            return

        if action_type in {"press", "release"}:
            self.input({"button": action["button"], "action": action_type})
            return

        self.require_paused()
        original_buttons = set(self.active_buttons)
        temporary_buttons = set(action["buttons"]) if action_type == "hold_buttons" else original_buttons | {action["button"]}
        self.set_buttons(temporary_buttons)
        try:
            self.advance(action["frames"])
        finally:
            self.set_buttons(original_buttons, emergency=True)

        self.advance(action.get("settleFrames", 0))

    def execute_timeline(
        self,
        checkpoints: list[dict[str, Any]],
        *,
        include_captures: bool,
    ) -> dict[str, Any]:
        self.require_mutable()
        if any(action["type"] in {"step", "hold", "tap", "hold_buttons"}
               for checkpoint in checkpoints for action in checkpoint["actions"]):
            self.require_paused()
        start_frame = self.frame
        original_buttons = set(self.active_buttons)
        action_index = 0
        captures: list[dict[str, Any]] = []

        try:
            for checkpoint_index, checkpoint in enumerate(checkpoints):
                for action in checkpoint["actions"]:
                    self.execute_action(action)
                    action_index += 1

                if include_captures:
                    capture = self.screenshot({"outputPath": str(checkpoint["outputPath"])})
                    captures.append({"checkpointIndex": checkpoint_index, **capture})
        except Exception as error:
            unknown = native_accounting_error(error)
            if unknown is not None:
                unknown.start_frame = start_frame
                raise
            try:
                self.restore_buttons(original_buttons)
            except Exception as restoration_error:
                try:
                    self.stop()
                except Exception:
                    pass
                raise TimelineExecutionError(
                    f"Timeline action {action_index} failed and the emulator session was reset: "
                    f"{error}; held-button restoration failed: {restoration_error}",
                    failed_action_index=action_index,
                    start_frame=start_frame,
                    frame=max(start_frame, self.frame),
                    active_buttons=set(),
                ) from error

            raise TimelineExecutionError(
                f"Timeline action {action_index} failed after {self.frame - start_frame} "
                f"advanced frames: {error}",
                failed_action_index=action_index,
                start_frame=start_frame,
                frame=self.frame,
                active_buttons=self.active_buttons,
            ) from error

        result: dict[str, Any] = {
            "startFrame": start_frame,
            "frame": self.frame,
            "advancedFrames": self.frame - start_frame,
            "actionCount": action_index,
            "activeButtons": sorted(self.active_buttons),
        }
        if include_captures:
            result["captures"] = captures
        return result

    def timeline(self, params: dict[str, Any]) -> dict[str, Any]:
        actions = self.validate_timeline_actions(params.get("actions"), require_actions=True)
        return self.execute_timeline([{"actions": actions}], include_captures=False)

    def capture_timeline(self, params: dict[str, Any]) -> dict[str, Any]:
        checkpoints = params.get("checkpoints")
        if (
            not isinstance(checkpoints, list)
            or len(checkpoints) < 1
            or len(checkpoints) > MAX_TIMELINE_CHECKPOINTS
        ):
            raise ValueError(
                f"A capture timeline requires between 1 and {MAX_TIMELINE_CHECKPOINTS} checkpoints"
            )

        all_actions: list[dict[str, Any]] = []
        validated_checkpoints: list[dict[str, Any]] = []
        for index, checkpoint in enumerate(checkpoints):
            if not isinstance(checkpoint, dict) or not isinstance(checkpoint.get("actions"), list):
                raise ValueError(f"Timeline checkpoint {index} requires an actions array")
            output = self.resolve_project_path(checkpoint.get("outputPath"), existing=False)
            if output.suffix.lower() != ".png":
                raise ValueError("Emulator timeline screenshots must use the .png extension")
            actions = checkpoint["actions"]
            all_actions.extend(actions)
            validated_checkpoints.append({"actions": actions, "outputPath": output})

        self.validate_timeline_actions(all_actions, require_actions=False)
        return self.execute_timeline(validated_checkpoints, include_captures=True)

    def control(self, params: dict[str, Any]) -> dict[str, Any]:
        if not isinstance(params, dict) or set(params) != {"action"}:
            raise RequestValidationError("Emulator control requires an action")
        action = params.get("action")
        if not isinstance(action, str) or action not in {"pause", "cancel"}:
            raise RequestValidationError("The emulator is stepped-only; internal control accepts pause or cancel")
        self.require_emulator()
        self.pause_clock()
        if action == "pause":
            # Compatibility for private regression helpers only. Stepped play
            # already waits between calls, so a pause is genuinely idempotent.
            return self.state()
        self.cancel_event.clear()
        if self.recording is None or self.recording.status == "recording":
            self.set_buttons(set(), emergency=True)
        self.record_current("cancel")
        if self.recording is not None:
            self.recording.finish("cancelled", outcome="cancelled", reason="Playback cancelled")
        return {**self.state(), "cancelled": True}

    def recording_path(self, params: dict[str, Any]) -> Path:
        value = params.get("recordingPath")
        if value is None:
            if self.recording is not None:
                return self.recording.root
            if self.last_recording_path is not None:
                return self.last_recording_path
            raise RuntimeError("A recordingPath is required when no retained recording is selected")
        path = self.resolve_project_path(value, existing=True)
        if not path.is_dir():
            raise ValueError("recordingPath must name a recording directory")
        return path

    def recording_data(self, params: dict[str, Any]) -> dict[str, Any]:
        path = self.recording_path(params)
        recording = self.recording
        if recording is not None and recording.root == path and recording.status == "recording":
            recording.flush_steps()
            return {**recording.header, **recording.snapshot(), "branchesById": recording.branches,
                    "checkpointsById": recording.checkpoints,
                    **({"replayOf": recording.replay_of} if recording.replay_of is not None else {})}
        return read_recording(path, self.resolve_project_path)

    def recording_status(self, params: dict[str, Any]) -> dict[str, Any]:
        data = self.recording_data(params)
        return {key: data[key] for key in ("recordingPath", "sessionId", "status", "branchId", "frame", "totalFrames", "bytesUsed", "limits", "branches", "eventCount", "eventDigest", "failure", "outcome", "reason", "truncatedTail", "replayOf") if key in data}

    def committed_recording_cursor(self) -> dict[str, Any] | None:
        recording = self.recording
        if not self.paused or self.emulator is None or recording is None or self.frame != recording.frame:
            return None
        return recording.committed_cursor()

    def recording_span(self, before: dict[str, Any] | None) -> dict[str, Any] | None:
        after = self.committed_recording_cursor()
        if (before is None or after is None
                or any(before[key] != after[key] for key in ("recordingPath", "sessionId", "branchId"))
                or before["actionIndex"] > after["actionIndex"] or before["frame"] > after["frame"]):
            return None
        return {
            **{key: before[key] for key in ("recordingPath", "sessionId", "branchId")},
            "fromActionIndex": before["actionIndex"], "toActionIndex": after["actionIndex"],
            "fromFrame": before["frame"], "toFrame": after["frame"],
            "fromPrefixPin": before["prefixPin"], "prefixPin": after["prefixPin"],
            "emptyInterval": before["actionIndex"] == after["actionIndex"],
        }

    def recording_review(self, params: dict[str, Any]) -> dict[str, Any]:
        # Do not pause, flush, take a capture, or consult recording_data here.
        # Even reviewing an unrelated archive refuses a running worker in v1.
        if self.emulator is not None and not self.paused:
            raise RuntimeError("Recording review requires a paused emulator; pause it explicitly first")
        options = review_options(params)
        root = self.recording_path(params)

        def check_cancel() -> None:
            if self.cancel_event.is_set():
                raise SessionCancelled("The recording review was cancelled")

        check_cancel()
        selected = RecordingReviewSelection(options)
        data = read_recording(root, self.resolve_project_path, prefix_pin=options.get("prefixPin"),
                              review=selected, check_cancel=check_cancel)
        bounds = selected.prefix_state
        if bounds is None:
            raise ValueError("The recording review has no authenticated interval")
        start_frame, end_frame = bounds["fromFrame"], bounds["toFrame"]
        candidates = [item for item in selected.frames if start_frame <= item["frame"] <= end_frame]
        image_count = min(len(candidates), options["maxImages"])
        if image_count == 1:
            indices = [len(candidates) - 1]
        elif image_count > 1:
            indices = [index * (len(candidates) - 1) // (image_count - 1) for index in range(image_count)]
        else:
            indices = []
        frames = []
        for index in indices:
            check_cancel()
            evidence = candidates[index]
            expected_path = root / "frames" / f"{evidence['sha256']}.png"
            if Path(evidence["path"]) != expected_path:
                raise ValueError("Review images must name their existing content-addressed recording PNG")
            verified_path, image_bytes = self.verified_evidence_bytes(evidence)
            if (len(image_bytes) < 24 or image_bytes[:8] != b"\x89PNG\r\n\x1a\n"
                    or int.from_bytes(image_bytes[16:20], "big") != 160
                    or int.from_bytes(image_bytes[20:24], "big") != 144
                    or digest(image_bytes) != evidence["sha256"]):
                raise ValueError("Recorded review image failed PNG/dimension/digest verification")
            frames.append({**evidence, "path": str(verified_path)})

        returned_ids = {item["evidenceId"] for item in frames}

        def endpoint(action_index: int, frame_number: int) -> dict[str, Any]:
            exact = [item for item in candidates if item["actionIndex"] == action_index and item["frame"] == frame_number]
            returned = next((item for item in exact if item["evidenceId"] in returned_ids), None)
            item = returned or (exact[-1] if exact else None)
            return {"actionIndex": action_index, "frame": frame_number, "available": bool(exact),
                    "returned": returned is not None, "pngSha256Verified": returned is not None,
                    "evidenceId": item["evidenceId"] if item is not None else None}

        def maximum_gap(items: list[dict[str, Any]]) -> int | None:
            if not items:
                return None
            points = sorted({start_frame, end_frame, *(item["frame"] for item in items)})
            return max((right - left for left, right in zip(points, points[1:], strict=False)), default=0)

        imported_inputs = [item for item in selected.inputs if item["origin"]["kind"] == "imported-prefix"]
        unavailable = [item["actionIndex"] for item in selected.inputs
                       if item["action"]["type"] == "set_buttons" and item["actionIndex"] not in selected.matched_controllers]
        uncertainties = ([selected.prior_failure] if selected.prior_failure is not None else []) + selected.uncertainties
        incomplete_physical = bool(imported_inputs or unavailable or uncertainties)
        runtime = data.get("runtime")
        rom = data.get("rom")
        if (not isinstance(runtime, dict) or runtime.get("name") != "PyBoy" or runtime.get("protocolVersion") != PROTOCOL_VERSION
                or not isinstance(runtime.get("version"), str) or not 1 <= len(runtime["version"]) <= 100
                or not isinstance(rom, dict) or not isinstance(rom.get("cgb"), bool)):
            raise ValueError("The recorded source identity is unsupported")
        source_runtime = {"name": "PyBoy", "version": runtime["version"], "protocolVersion": PROTOCOL_VERSION,
                          "workerSha256": sha256_string(runtime.get("workerSha256"), "recorded worker SHA-256"),
                          "soundEmulated": runtime.get("soundEmulated") is True}
        elapsed_frames = end_frame - start_frame
        result = {
            "schemaVersion": 1, "kind": "gb-studio-recording-review",
            "recordingPath": str(root), "sessionId": options["sessionId"], "branchId": options["branchId"],
            "status": data["sourcePins"]["manifestStatus"],
            "interval": {"semantics": "(fromActionIndex,toActionIndex]", "fromActionIndex": selected.start,
                         "toActionIndex": selected.end, "fromFrame": start_frame, "toFrame": end_frame,
                         "elapsedFrames": elapsed_frames, "normalizedActionCount": len(selected.inputs),
                         "emptyInterval": selected.start == selected.end},
            "prefixPin": data["prefixPin"], "sourcePins": data["sourcePins"],
            "source": {"romSha256": sha256_string(rom.get("sha256"), "recorded ROM SHA-256"),
                       "cgb": rom["cgb"], "runtime": source_runtime,
                       "reader": {"protocolVersion": PROTOCOL_VERSION, "workerSha256": WORKER_SHA256}},
            "initialButtons": {"buttons": selected.initial_buttons, "basis": "normalized-input-history", "physicalDeliveryInferred": False},
            "inputs": selected.inputs, "physicalEvents": selected.physical_events,
            "physicalCoverage": {"status": ("partial" if selected.physical_events else "unavailable") if incomplete_physical else "complete",
                                 "basis": "recorded-controller-delivery-events", "importedInputCount": len(imported_inputs),
                                 "unavailableActionIndices": unavailable, "uncertaintyBoundaries": uncertainties,
                                 "missingEdgesReconstructed": False},
            "frames": frames,
            "coverage": {"fromEndpoint": endpoint(selected.start, start_frame), "toEndpoint": endpoint(selected.end, end_frame),
                         "sampleEveryFrames": data["limits"]["sampleEveryFrames"],
                         "retainedImageCount": len(candidates), "returnedImageCount": len(frames),
                         "imagesDownsampled": len(candidates) > len(frames),
                         "retainedCoverageBasis": "authenticated-frame-records", "returnedImagesVerified": "png-sha256-and-dimensions",
                         "rgbaSha256Verification": "recorded-not-recomputed",
                         "maxRetainedImageGapFrames": maximum_gap(candidates), "maxImageGapFrames": maximum_gap(frames),
                         "samplingCoverage": {"intervalNativeFrameCount": elapsed_frames + 1,
                                              "retainedNativeFrameCount": len({item["frame"] for item in candidates}),
                                              "returnedNativeFrameCount": len({item["frame"] for item in frames}),
                                              "allNativeFramesRetained": len({item["frame"] for item in candidates}) == elapsed_frames + 1}},
            "semanticValidity": "not-adjudicated",
        }
        if len(encoded(result)) > MAX_REVIEW_METADATA_BYTES:
            raise ValueError("Review metadata exceeds 2 MiB; narrow the interval")
        # Recheck the bytes this read actually authenticated. A later append is
        # allowed for unfinished sources, never a rewrite of the selected prefix.
        manifest_path = self.resolve_project_path(str(root / "recording.json"), existing=True)
        manifest_pin = data["sourcePins"]["manifest"]
        if manifest_path.stat().st_size != manifest_pin["byteLength"] or digest(bounded_recording_metadata(manifest_path, 1024 * 1024)) != manifest_pin["sha256"]:
            raise ValueError("The recording manifest changed during review")
        event_path = self.resolve_project_path(str(root / "events.jsonl"), existing=True)
        events_pin = data["sourcePins"]["events"]
        if event_path != root / "events.jsonl" or (data["sourcePins"]["finalized"] and event_path.stat().st_size != events_pin["byteLength"]):
            raise ValueError("The recording event source changed during review")
        remaining = events_pin["byteLength"]
        hasher = hashlib.sha256()
        with event_path.open("rb") as events:
            while remaining:
                check_cancel()
                chunk = events.read(min(64 * 1024, remaining))
                if not chunk:
                    raise ValueError("The recording event prefix changed during review")
                remaining -= len(chunk)
                hasher.update(chunk)
        if hasher.hexdigest() != events_pin["sha256"]:
            raise ValueError("The recording event prefix changed during review")
        check_cancel()
        return result

    def verified_evidence_bytes(self, evidence: dict[str, Any]) -> tuple[Path, bytes]:
        path = self.resolve_project_path(evidence.get("path"), existing=True)
        flags = os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_NONBLOCK", 0)
        with os.fdopen(os.open(path, flags), "rb") as source:
            before = os.fstat(source.fileno())
            if not stat.S_ISREG(before.st_mode) or before.st_size > 1024 * 1024:
                raise ValueError("A retained framebuffer exceeds its regular-file byte limit")
            data = source.read(1024 * 1024 + 1)
            after = os.fstat(source.fileno())
            current = path.lstat()
            if (len(data) != before.st_size or after.st_size != before.st_size or after.st_mtime_ns != before.st_mtime_ns
                    or current.st_ino != before.st_ino or current.st_dev != before.st_dev or stat.S_ISLNK(current.st_mode)
                    or self.resolve_project_path(str(path), existing=True) != path
                    or digest(data) != evidence.get("sha256")):
                raise ValueError("A retained framebuffer failed its SHA-256 integrity check")
        return path, data

    def verified_evidence(self, evidence: dict[str, Any]) -> dict[str, Any]:
        path, _ = self.verified_evidence_bytes(evidence)
        return {**evidence, "path": str(path)}

    def recording_export(self, params: dict[str, Any]) -> dict[str, Any]:
        path = self.recording_path(params)
        if self.recording is not None and self.recording.root == path and self.recording.status == "recording":
            self.record_current("export")
        data = self.recording_data({"recordingPath": str(path)})
        branch_id = params.get("branchId", data["branchId"])
        branch = data["branchesById"].get(branch_id)
        if branch is None:
            raise ValueError("The requested recording branch does not exist")
        evidence = [self.verified_evidence(item) for item in branch["evidence"]]
        if not evidence:
            raise ValueError("This attempt did not retain a genuine framebuffer")
        if evidence[-1]["frame"] != branch["frame"] or evidence[-1]["actionIndex"] != len(branch["actions"]):
            raise ValueError("The retained attempt has no complete final-frame evidence")
        return {"schemaVersion": 1, "sessionId": data["sessionId"], "recordingPath": str(path),
                "branchId": branch_id, "rom": data["rom"], "runtime": data["runtime"],
                "startingCondition": branch["startingCondition"], "actions": branch["actions"],
                "evidence": evidence, "finalFrame": branch["frame"], "finalEvidence": evidence[-1],
                "status": data["status"]}

    def recent_frames(self, params: dict[str, Any]) -> dict[str, Any]:
        recording = self.require_recording()
        limit = bounded_integer(params.get("limit", recording.limits["recentFrameCount"]), "recent frame limit", 1, MAX_RECENT_FRAMES)
        if recording.status == "recording":
            self.record_current("recent")
        branch = recording.branches[recording.branch_id]
        frames = [self.verified_evidence(item) for item in branch["evidence"][-limit:]]
        return {"recordingPath": str(recording.root), "branchId": recording.branch_id,
                "frame": self.frame, "frames": frames, "sampleEveryFrames": recording.limits["sampleEveryFrames"]}

    def recording_stop(self, params: dict[str, Any]) -> dict[str, Any]:
        recording = self.require_recording()
        outcome = params.get("outcome")
        reason = params.get("reason")
        if outcome is not None and outcome not in {"passed", "failed", "needs-review", "cancelled"}:
            raise ValueError("Recording outcome must be passed, failed, needs-review, or cancelled")
        if reason is not None and (not isinstance(reason, str) or utf16_length(reason) > MAX_OUTCOME_REASON_LENGTH):
            raise ValueError(f"Recording outcome reason must be a string of at most {MAX_OUTCOME_REASON_LENGTH} characters")
        if recording.status == "recording":
            self.pause_clock()
            recording.append("pause", clock=self.clock_snapshot())
            self.record_current("recording-stop")
            status = "failed" if outcome == "failed" else "cancelled" if outcome == "cancelled" else "stopped"
            recording.finish(status, failure=reason if status == "failed" else None, outcome=outcome, reason=reason)
        return recording.snapshot()

    def checkpoint_save(self, params: dict[str, Any]) -> dict[str, Any]:
        self.require_mutable()
        self.require_paused()
        recording = self.require_recording()
        label = params.get("label")
        if label is not None and (not isinstance(label, str) or utf16_length(label) > MAX_CHECKPOINT_LABEL_LENGTH):
            raise ValueError(f"Checkpoint labels must contain at most {MAX_CHECKPOINT_LABEL_LENGTH} characters")
        if self.active_buttons or self.sampled_buttons or self.controller_dirty:
            raise RuntimeError("Checkpoint save requires a sampled neutral controller; release all buttons and step one neutral frame first")
        if len(list((recording.root / "checkpoints").iterdir())) >= 64:
            raise RecordingLimitError("The recording checkpoint limit was reached")
        entry = self.record_current("checkpoint")
        if entry is None:
            raise RuntimeError("Checkpoint save requires an active recording")
        state_buffer = io.BytesIO()
        self.require_emulator().save_state(state_buffer)
        state_bytes = state_buffer.getvalue()
        if len(state_bytes) > MAX_STATE_BYTES:
            raise RecordingLimitError("The opaque emulator checkpoint exceeds its byte limit")
        checkpoint_id = f"checkpoint-{uuid.uuid4().hex}"
        checkpoint_root = recording.root / "checkpoints" / checkpoint_id
        state_hash = digest(state_bytes)
        branch = recording.branches[recording.branch_id]
        metadata = {"schemaVersion": 1, "kind": "gb-studio-checkpoint", "checkpointId": checkpoint_id,
                    "sessionId": recording.session_id, "romSha256": self.rom_sha256, "cgb": self.cgb,
                    **({"romUnstampedSha256": self.rom_unstamped_sha256} if self.rom_unstamped_sha256 else {}),
                    "runtime": self.runtime, "frame": self.frame, "branchId": recording.branch_id,
                    "actionCount": len(branch["actions"]), "evidenceCount": len(branch["evidence"]),
                    "stateSha256": state_hash, "stateFile": "state.bin",
                    "entryFile": str(Path(entry["path"]).relative_to(recording.root)), "entrySha256": entry["sha256"],
                    "activeButtons": [], "sampledButtons": [], "automaticAdvance": 0,
                    **({"label": label} if label is not None else {})}
        data = encoded(metadata) + b"\n"
        recording.check_budget(len(state_bytes) + len(data) + 2048)
        checkpoint_root.mkdir(mode=0o700)
        recording.write_new(checkpoint_root / "state.bin", state_bytes)
        recording.write_new(checkpoint_root / "checkpoint.json", data)
        saved = recording.append("checkpoint_saved", checkpointId=checkpoint_id,
                                 metadataSha256=digest(data), stateSha256=state_hash, automaticAdvance=0)
        recording.checkpoints[checkpoint_id] = saved
        return {"checkpointId": checkpoint_id, "recordingPath": str(recording.root),
                "path": str(checkpoint_root / "checkpoint.json"), "frame": self.frame,
                "branchId": recording.branch_id, "romSha256": self.rom_sha256,
                "stateSha256": state_hash, "automaticAdvance": 0}

    def same_build(self, rom_sha256: object, unstamped_sha256: object) -> bool:
        """Whether a recorded ROM is the loaded one: the same bytes, or a rebuild of the same unchanged project
        (`unstamped_rom_digest`)."""
        return rom_sha256 == self.rom_sha256 or (self.rom_unstamped_sha256 is not None and unstamped_sha256 == self.rom_unstamped_sha256)

    def checkpoint_restore(self, params: dict[str, Any]) -> dict[str, Any]:
        self.require_mutable()
        self.require_paused()
        recording = self.require_recording()
        checkpoint_id = params.get("checkpointId")
        if not isinstance(checkpoint_id, str) or not checkpoint_id.startswith("checkpoint-") or len(checkpoint_id) != len("checkpoint-") + 32 or any(character not in "0123456789abcdef" for character in checkpoint_id[len("checkpoint-"):]):
            raise ValueError("Invalid opaque checkpoint ID")
        source_root = self.recording_path(params)
        metadata_path = self.resolve_project_path(str(source_root / "checkpoints" / checkpoint_id / "checkpoint.json"), existing=True)
        if not metadata_path.is_relative_to(source_root) or metadata_path.stat().st_size > 64 * 1024:
            raise ValueError("Checkpoint metadata is invalid")
        metadata_bytes = metadata_path.read_bytes()
        metadata = json.loads(metadata_bytes)
        if metadata.get("kind") != "gb-studio-checkpoint" or metadata.get("schemaVersion") != 1 or metadata.get("checkpointId") != checkpoint_id:
            raise ValueError("Unsupported checkpoint format or identity")
        if not self.same_build(metadata.get("romSha256"), metadata.get("romUnstampedSha256")) or metadata.get("cgb") != self.cgb:
            if metadata.get("romUnstampedSha256") and self.rom_unstamped_sha256 is None:
                raise ValueError("Checkpoint ROM identity is incompatible with the loaded ROM bytes, and the loaded ROM "
                                 "has no symbols its build captured in this session to compare the two builds; run the "
                                 "ROM rom_build returns (debug artifacts on) to restore onto a rebuild")
            raise ValueError("Checkpoint ROM identity is incompatible with the loaded ROM bytes")
        if metadata.get("runtime") != self.runtime:
            raise ValueError("Checkpoint runtime identity is incompatible with this PyBoy worker")
        if self.rom_path is None or digest(self.rom_path.read_bytes()) != self.rom_sha256:
            raise ValueError("The ROM file changed after loading; restart before restoring a checkpoint")
        if metadata.get("activeButtons") != [] or metadata.get("sampledButtons") != [] or metadata.get("automaticAdvance") != 0:
            raise ValueError("Checkpoint controller state is not safely restorable")
        state_path = self.resolve_project_path(str(metadata_path.parent / metadata.get("stateFile", "")), existing=True)
        if not state_path.is_relative_to(metadata_path.parent) or state_path.stat().st_size > MAX_STATE_BYTES:
            raise ValueError("Checkpoint state file is invalid")
        state_bytes = state_path.read_bytes()
        if digest(state_bytes) != metadata.get("stateSha256"):
            raise ValueError("Checkpoint state SHA-256 differs")
        source = self.recording_data({"recordingPath": str(source_root)})
        source_rom = source.get("rom", {})
        if not self.same_build(source_rom.get("sha256"), source_rom.get("unstampedSha256")) or source_rom.get("cgb") != self.cgb or source.get("runtime") != self.runtime:
            raise ValueError("Checkpoint source recording ROM or runtime identity is incompatible")
        if source["sessionId"] != metadata.get("sessionId"):
            raise ValueError("Checkpoint recording identity differs")
        saved = source["checkpointsById"].get(checkpoint_id)
        if saved is None or saved.get("metadataSha256") != digest(metadata_bytes) or saved.get("stateSha256") != metadata.get("stateSha256"):
            raise ValueError("Checkpoint metadata failed its immutable recording integrity check")
        parent = source["branchesById"].get(metadata.get("branchId"))
        if parent is None:
            raise ValueError("Checkpoint source branch is unavailable")
        action_count = bounded_integer(metadata.get("actionCount"), "checkpoint action count", 0, len(parent["actions"]))
        evidence_count = bounded_integer(metadata.get("evidenceCount"), "checkpoint evidence count", 1, len(parent["evidence"]))
        prefix_actions = [dict(action) for action in parent["actions"][:action_count]]
        prefix_hashes = parent["frameHashes"][:action_count]
        prefix_evidence = [self.verified_evidence(item) for item in parent["evidence"][:evidence_count]]
        if prefix_evidence[-1]["frame"] != metadata.get("frame") or prefix_evidence[-1]["actionIndex"] != action_count or prefix_evidence[-1]["sha256"] != metadata.get("entrySha256"):
            raise ValueError("Checkpoint entry evidence differs from its source timeline")
        from PIL import Image
        entry_image = Image.open(io.BytesIO(Path(prefix_evidence[-1]["path"]).read_bytes())).convert("RGBA")
        # A fresh instance discards queued inputs that PyBoy's opaque state omits.
        candidate = create_pyboy(self.rom_bytes, self.cgb, self.runtime["soundEmulated"])
        candidate.set_emulation_speed(0)
        try:
            candidate.load_state(io.BytesIO(state_bytes))
            verification = io.BytesIO()
            candidate.save_state(verification)
            if digest(verification.getvalue()) != metadata["stateSha256"]:
                raise RuntimeError("PyBoy did not restore the opaque checkpoint exactly")
            self.record_current("branch-end")
            if len(recording.branches) >= MAX_RECORDING_BRANCHES:
                raise RecordingLimitError("The recording branch limit was reached")
            branch_id = f"branch-{len(recording.branches) + 1:04d}"
            imported = []
            files: dict[str, bytes] = {}
            for item in prefix_evidence:
                file = f"frames/{item['sha256']}.png"
                target = recording.root / file
                if target.exists():
                    if target.is_symlink() or not target.is_file() or digest(target.read_bytes()) != item["sha256"]:
                        raise ValueError("An imported retained framebuffer failed its integrity check")
                else:
                    files[file] = Path(item["path"]).read_bytes()
                copy = {**item, "sourceBranchId": item["branchId"], "branchId": branch_id, "file": file}
                copy.pop("path", None)
                imported.append(copy)
            # From a state of another build the branch's battery RAM holds that build's save signature: a clean boot
            # replays the prefix, not what follows it. The first such restore stays with every later branch.
            restored = parent.get("crossBuildRestore") or (
                {"actionIndex": action_count, "romSha256": metadata["romSha256"]} if metadata["romSha256"] != self.rom_sha256 else None)
            payload = {"parentBranchId": metadata["branchId"], "checkpointId": checkpoint_id,
                       "sourceSessionId": metadata["sessionId"], "prefixActions": prefix_actions,
                       "prefixEvidence": imported, "startingCondition": parent["startingCondition"],
                       "frame": metadata["frame"], "bootHashes": parent["bootHashes"],
                       # A button change keeps no hashes: null, as in its own action event.
                       "prefixFrameHashes": [hashes or None for hashes in prefix_hashes],
                       **({"crossBuildRestore": restored} if restored is not None else {})}
            if len(encoded(payload)) > 16 * 1024 * 1024:
                raise RecordingLimitError("The checkpoint branch prefix exceeds its supported metadata limit")
            recording.check_budget(sum(len(value) for value in files.values()) + len(encoded(payload)) + 2048)
            for file, value in files.items():
                recording.write_new(recording.root / file, value)
            old_emulator = self.emulator
            recording.branch_id = branch_id
            recording.frame = metadata["frame"]
            recording.append("branch", **payload)
            copied_evidence = [{**item, "path": str(recording.root / item["file"])} for item in imported]
            for item in copied_evidence:
                item.pop("file", None)
            recording.branches[branch_id] = {"actions": prefix_actions, "evidence": copied_evidence,
                                             "bootHashes": parent["bootHashes"], "frameHashes": prefix_hashes,
                                             "frame": metadata["frame"], "parentBranchId": metadata["branchId"],
                                             "sourceSessionId": metadata["sessionId"],
                                             "checkpointId": checkpoint_id, "startingCondition": parent["startingCondition"],
                                             **({"crossBuildRestore": restored} if restored is not None else {})}
            recording.recent.clear()
            recording.recent.extend(copied_evidence[-recording.limits["recentFrameCount"]:])
            self.emulator = candidate
            candidate = None
            self.frame = metadata["frame"]
            self.active_buttons.clear()
            self.sampled_buttons.clear()
            self.controller_dirty = False
            self.restored_image = entry_image
            if old_emulator is not None:
                old_emulator.stop(save=False)
            return self.state()
        finally:
            if candidate is not None:
                candidate.stop(save=False)

    def validate_clip_destination(self, output: Path, recording_root: Path) -> None:
        canonical = self.resolve_project_path(str(output), existing=False)
        if canonical != output or recording_root.resolve(strict=True) != recording_root:
            raise ValueError("The clip destination changed or was redirected")
        if output.is_relative_to(recording_root):
            for name in (".gitignore", ".npmignore"):
                marker = recording_root / name
                if marker.is_symlink() or not marker.is_file() or marker.stat().st_size != 2 or marker.read_bytes() != b"*\n":
                    raise ValueError("The recording directory's package-protection markers are missing or changed")
            return
        # Keep this root lexical. Resolving a top-level artifacts symlink or
        # Windows junction and then trusting its target could bless examples/
        # (or another authored directory) as a packageable clip destination.
        generated_root = self.project_root / "artifacts"
        is_junction = getattr(generated_root, "is_junction", lambda: False)
        if generated_root.is_symlink() or is_junction() or (
            generated_root.exists() and not generated_root.is_dir()
        ) or generated_root.resolve(strict=False) != generated_root:
            raise ValueError("The top-level artifacts directory must not be a symbolic link, junction, or redirected path")
        if not output.is_relative_to(generated_root):
            raise ValueError("Clips must be written inside their recording directory or the authorized artifacts directory")

    def clip(self, params: dict[str, Any]) -> dict[str, Any]:
        def check_cancel() -> None:
            if self.cancel_event.is_set():
                raise SessionCancelled("The clip export was cancelled")

        check_cancel()
        cuts = None
        if "cuts" in params:
            if "startFrame" in params or "endFrame" in params:
                raise RequestValidationError("Provide cuts or a legacy startFrame/endFrame range, not both")
            requested_cuts = params["cuts"]
            if not isinstance(requested_cuts, list) or not 1 <= len(requested_cuts) <= 16:
                raise RequestValidationError("A montage requires between 1 and 16 ordered cuts")
            cuts = []
            try:
                for cut in requested_cuts:
                    if not isinstance(cut, dict) or set(cut) != {"startFrame", "endFrame"}:
                        raise ValueError("Each cut requires only startFrame and endFrame")
                    start = bounded_integer(cut["startFrame"], "cut start frame", 0, MAX_RECORDING_FRAMES)
                    end = bounded_integer(cut["endFrame"], "cut end frame", start, MAX_RECORDING_FRAMES)
                    cuts.append({"startFrame": start, "endFrame": end})
            except ValueError as error:
                raise RequestValidationError(str(error)) from error
            if sum(cut["endFrame"] - cut["startFrame"] + 1 for cut in cuts) * FRAME_DOTS > MAX_MONTAGE_SECONDS * GB_HZ:
                raise RequestValidationError(f"A montage may contain at most {MAX_MONTAGE_SECONDS} seconds of native game time")

        # A supporting clip can use an earlier retained interval of a failed
        # attempt. Read committed files, never an export/capture or
        # the live recording's flush-on-read compatibility helpers.
        root = self.recording_path(params)
        recording = read_recording(root, self.resolve_project_path, check_cancel=check_cancel)
        branch_id = params.get("branchId", recording["branchId"])
        branch = recording["branchesById"].get(branch_id)
        if branch is None:
            raise ValueError("The requested recording branch does not exist")
        evidence = branch["evidence"]
        if not evidence:
            raise ValueError("This attempt did not retain a genuine framebuffer")
        last_evidence_frame = evidence[-1]["frame"]
        partial_recording = last_evidence_frame != branch["frame"] or evidence[-1]["actionIndex"] != len(branch["actions"])
        output = self.resolve_project_path(params.get("outputPath"), existing=False)
        if output.suffix.lower() != ".gif" or output.exists():
            raise ValueError("A clip requires a new .gif output path; existing files are never overwritten")
        self.validate_clip_destination(output, root)
        max_frames = bounded_integer(params.get("maxFrames", MAX_CLIP_FRAMES), "clip frame limit", 1, MAX_CLIP_FRAMES)
        segments = []
        if cuts is None:
            # Preserve legacy range selection and its explicit downsampling.
            start = bounded_integer(params.get("startFrame", min(branch["startingCondition"]["initialFrames"], last_evidence_frame)), "clip start frame", 0, last_evidence_frame)
            end = bounded_integer(params.get("endFrame", last_evidence_frame), "clip end frame (last retained evidence)", start, last_evidence_frame)
            selected = [self.verified_evidence(item) for item in evidence if start <= item["frame"] <= end]
            selected = list({item["frame"]: item for item in selected}.values())
            if not selected:
                raise ValueError("The requested clip interval has no recorded frames")
            if len(selected) > max_frames:
                if max_frames == 1:
                    selected = [selected[-1]]
                else:
                    selected = [selected[round(index * (len(selected) - 1) / (max_frames - 1))] for index in range(max_frames)]
            segments.append((selected, end))
        else:
            # Dedupe same-frame input edges within each cut, not across cuts.
            # Reordered and repeated ranges intentionally repeat their images.
            logical_frames = list({item["frame"]: item for item in evidence}.values())
            occurrence_count = 0
            for cut in cuts:
                selected = [item for item in logical_frames if cut["startFrame"] <= item["frame"] <= cut["endFrame"]]
                if not selected or selected[0]["frame"] != cut["startFrame"] or selected[-1]["frame"] != cut["endFrame"]:
                    raise RequestValidationError("Every montage cut requires both exact endpoints in the retained branch evidence")
                occurrence_count += len(selected)
                if occurrence_count > max_frames:
                    raise RequestValidationError(f"The montage exceeds its {max_frames} selected image occurrence limit; cuts are never downsampled")
                segments.append((selected, cut["endFrame"]))

        selected = [item for frames, _end in segments for item in frames]
        durations = []
        previous_centiseconds = 0
        native_frame_periods = 0
        cut_mapping = []
        for frames, end in segments:
            output_start = previous_centiseconds * 10
            samples = []
            gaps = []
            for index, item in enumerate(frames):
                boundary = frames[index + 1]["frame"] if index + 1 < len(frames) else end + 1
                native_frame_periods += boundary - item["frame"]
                # Carry GIF rounding across cuts, but never carry source time
                # across them. Missing native frames hold the previous sample.
                centiseconds = round(native_frame_periods * FRAME_DOTS * 100 / GB_HZ)
                duration = max(1, centiseconds - previous_centiseconds)
                if duration > 65_535:
                    raise ValueError("The selected clip is too sparse for GIF timing; choose a shorter interval")
                samples.append({"frame": item["frame"], "outputStartMs": previous_centiseconds * 10,
                                "outputEndMs": (previous_centiseconds + duration) * 10})
                if index + 1 < len(frames) and boundary - item["frame"] > 1:
                    gaps.append({"fromFrame": item["frame"], "toFrame": boundary, "missingFrames": boundary - item["frame"] - 1})
                durations.append(duration * 10)
                previous_centiseconds += duration
            cut_mapping.append({"startFrame": frames[0]["frame"], "endFrame": frames[-1]["frame"],
                                "outputStartMs": output_start, "outputEndMs": previous_centiseconds * 10,
                                "sourceFrameCount": len(frames), "samples": samples, "sampledGaps": gaps})

        # A live recording retains its finalization reserve even when the file
        # reader labels its unfinished journal as interrupted.
        active_recording = self.recording is not None and self.recording.root == root and self.recording.status == "recording"
        ceiling = recording["limits"]["maxBytes"] - (RECORDING_RESERVE_BYTES if active_recording or recording["status"] == "recording" else 0)
        used = artifact_usage(root, self.resolve_project_path)
        available_bytes = ceiling - used
        if available_bytes <= 0:
            raise RecordingLimitError("Clip output would exceed the recording byte limit")

        class ClipBuffer(io.BytesIO):
            def write(self, value: bytes) -> int:
                check_cancel()
                if self.tell() + len(value) > available_bytes:
                    raise RecordingLimitError("Clip output would exceed the recording byte limit")
                return super().write(value)

        from PIL import Image
        images = []
        try:
            for item in selected:
                check_cancel()
                # Never reopen a verified path with an unbounded read. Validate
                # native dimensions before decoding and retain at most 600 RGB
                # frame occurrences, closing all images on success or failure.
                _path, png_bytes = self.verified_evidence_bytes(item)
                with io.BytesIO(png_bytes) as source, Image.open(source) as source_image:
                    if source_image.format != "PNG" or source_image.size != (160, 144):
                        raise ValueError("Recorded clip images must be native 160 x 144 PNG framebuffers")
                    with source_image.convert("RGBA") as rgba:
                        if digest(rgba.tobytes()) != item["rgbaSha256"]:
                            raise ValueError("A recorded clip framebuffer failed its RGBA integrity check")
                        images.append(rgba.convert("RGB"))
            with ClipBuffer() as buffer:
                images[0].save(buffer, format="GIF", save_all=True, append_images=images[1:], duration=durations, loop=0, optimize=False, disposal=2)
                data = buffer.getvalue()
            with io.BytesIO(data) as source, Image.open(source) as encoded_clip:
                encoded_frame_count = encoded_clip.n_frames
                encoded_duration = 0
                for index in range(encoded_frame_count):
                    check_cancel()
                    encoded_clip.seek(index)
                    encoded_duration += int(encoded_clip.info.get("duration", 0))
        finally:
            for image in images:
                image.close()
        if cuts is not None and (encoded_duration != previous_centiseconds * 10 or encoded_duration > MAX_MONTAGE_SECONDS * 1000):
            raise ValueError("The encoded montage timing differs from its bounded output mapping")
        row = {"path": str(output), "sha256": digest(data), "bytes": len(data), "branchId": branch_id,
               "startFrame": selected[0]["frame"], "endFrame": selected[-1]["frame"],
               "recordingFinalFrame": branch["frame"], "lastEvidenceFrame": last_evidence_frame,
               "partialRecording": partial_recording,
               **({"cuts": cuts} if cuts is not None else {})}
        ledger_data = encoded(row) + b"\n"
        used = artifact_usage(root, self.resolve_project_path)
        # An active attempt still needs its failure/finalization reserve. Once
        # closed (or recovered as interrupted), derived clips can use remaining
        # space up to the same hard byte cap without modifying the original log.
        if used + len(data) + len(ledger_data) > ceiling:
            raise RecordingLimitError("Clip output would exceed the recording byte limit")
        ledger = root / "derived.jsonl"
        if ledger.exists() and (ledger.is_symlink() or ledger.stat().st_size + len(ledger_data) > 1024 * 1024):
            raise RecordingLimitError("The derived-artifact ledger reached its limit")
        output.parent.mkdir(parents=True, exist_ok=True)
        # Parent creation may race an external rename/link replacement. Check
        # the same physical boundary again immediately before artifact writes.
        self.validate_clip_destination(output, root)
        if output.exists() or output.is_symlink():
            raise ValueError("A clip requires a new .gif output path; existing files are never overwritten")
        check_cancel()
        # Reserve the derived bytes first. A failed external write remains
        # charged, preventing repeated partial writes from escaping the quota.
        with ledger.open("ab") as destination:
            destination.write(ledger_data)
        try:
            with output.open("xb") as destination:
                destination.write(data)
        finally:
            if self.recording is not None and self.recording.root == root:
                self.recording.bytes_used = artifact_usage(root, self.resolve_project_path)
        return {"path": str(output), "sha256": row["sha256"], "frameCount": encoded_frame_count, "sourceFrameCount": len(selected),
                "startFrame": row["startFrame"], "endFrame": row["endFrame"], "durationMs": encoded_duration,
                "branchId": branch_id, "recordingPath": str(root), "width": 160, "height": 144,
                "recordingFinalFrame": row["recordingFinalFrame"], "lastEvidenceFrame": last_evidence_frame,
                "partialRecording": partial_recording,
                **({"cuts": cut_mapping, "timing": {
                    "mode": "native-game-time", "clockHz": GB_HZ, "dotsPerFrame": FRAME_DOTS,
                    "nativeFramePeriods": native_frame_periods,
                    "nativeDurationMs": native_frame_periods * FRAME_DOTS * 1000 / GB_HZ,
                    "decisionPausesIncluded": False, "sampleDisplay": "hold-until-next-sample", "interpolated": False,
                }} if cuts is not None else {})}

    def handle_failure(self, error: BaseException, *, method: str) -> None:
        recording = self.recording
        if recording is None or recording.status != "recording":
            return
        message = str(error)
        cause: BaseException | None = error
        terminal = method in {"clock", "shutdown", "open"}
        cancelled = False
        while cause is not None:
            terminal = terminal or isinstance(cause, RecordingLimitError)
            cancelled = cancelled or isinstance(cause, SessionCancelled)
            cause = cause.__cause__
        if cancelled and method != "shutdown":
            terminal = False
        try:
            recording.flush_steps(emergency=True)
            if not recording.boot_finished:
                recording.boot_complete()
            recording.failure_event(message, method=method)
            if terminal:
                self.pause_clock()
                try:
                    recording.record_frame(self.current_image(), reason="failure", emergency=True)
                except Exception as evidence_error:
                    recording.append("failure", message=f"Final framebuffer unavailable: {evidence_error}"[:2000],
                                     method=method, evidenceUnavailable=True,
                                     rgbaSha256=digest(self.current_image().convert("RGBA").tobytes()), emergency=True)
                recording.finish("failed", failure=message, outcome="failed", reason=utf16_prefix(message, MAX_OUTCOME_REASON_LENGTH))
        except Exception as persistence_error:
            self.pause_clock()
            logging.error("Could not finalize playtest failure: %s", persistence_error)

    def unknown_execution(self, error: BaseException, *, method: str) -> dict[str, Any] | None:
        cause = native_accounting_error(error)
        if cause is None:
            return None
        start = error.start_frame if isinstance(error, TimelineExecutionError) else cause.start_frame
        result = {"message": str(error), "executionStatus": "unknown",
                  "confirmedPrefix": {"startFrame": start, "frame": cause.confirmed_frame,
                                      "advancedFrames": cause.confirmed_frame - start,
                                      "sampledButtons": cause.sampled_buttons},
                  **({"requestedFrames": cause.requested_frames} if cause.requested_frames is not None else {})}
        recording = self.recording
        if recording is not None and recording.status == "recording":
            try:
                # Flush only already-authenticated ticks. The native framebuffer
                # after the failed tick has an unknown frame identity and must
                # never be captured under the prefix's last confirmed number.
                recording.flush_steps(emergency=True)
                if not recording.boot_finished:
                    recording.boot_complete()
                recording.append("failure", message=str(error)[:2000], method=method,
                                 executionStatus="unknown", evidenceUnavailable=True,
                                 confirmedFrame=cause.confirmed_frame, emergency=True)
                recording.finish("failed", failure=str(error), outcome="failed", reason="Native frame accounting is unavailable")
            except Exception as persistence_error:
                logging.error("Could not finalize unverified native execution: %s", persistence_error)
        # Detach first so even failed persistence cannot make stop() capture the
        # unverified framebuffer. Stop never writes adjacent cartridge saves.
        self.recording = None
        try:
            self.stop()
        except Exception as stop_error:
            logging.error("Could not stop an inconsistent native emulator cleanly: %s", stop_error)
        return result

    def inspect_oam(self, params: dict[str, Any]) -> dict[str, Any]:
        emulator = self.require_emulator()
        visible_only = params.get("visibleOnly", False)
        include_scanlines = params.get("includeScanlineSummary", False)
        limit = params.get("limit", MAX_OAM_OBJECTS)
        if not isinstance(visible_only, bool) or not isinstance(include_scanlines, bool):
            raise ValueError("OAM inspection flags must be boolean values")
        if isinstance(limit, bool) or not isinstance(limit, int) or not 1 <= limit <= MAX_OAM_OBJECTS:
            raise ValueError(f"OAM inspection limits must be between 1 and {MAX_OAM_OBJECTS}")

        objects: list[dict[str, Any]] = []
        visible_objects = 0
        scanline_counts = [0] * 144
        for index in range(MAX_OAM_OBJECTS):
            sprite = emulator.get_sprite(index)
            visible = bool(sprite.on_screen)
            if visible:
                visible_objects += 1

            if include_scanlines:
                start_line = max(0, sprite.y)
                stop_line = min(144, sprite.y + sprite.shape[1])
                for scanline in range(start_line, stop_line):
                    scanline_counts[scanline] += 1

            if visible_only and not visible:
                continue
            objects.append(
                {
                    "index": index,
                    "x": sprite.x,
                    "y": sprite.y,
                    "tile": sprite.tile_identifier,
                    "attributes": int(emulator.memory[0xFE00 + index * 4 + 3]),
                    "width": sprite.shape[0],
                    "height": sprite.shape[1],
                    "visible": visible,
                }
            )

        matched_objects = len(objects)
        sampled_objects = objects[:limit]
        result: dict[str, Any] = {
            "view": "oam",
            "frame": self.frame,
            "totalObjects": MAX_OAM_OBJECTS,
            "visibleObjects": visible_objects,
            "matchedObjects": matched_objects,
            "returnedObjects": len(sampled_objects),
            "truncated": matched_objects > len(sampled_objects),
            "objects": sampled_objects,
        }

        if include_scanlines:
            peak_objects = max(scanline_counts, default=0)
            result["scanlineSummary"] = {
                "peakObjects": peak_objects,
                "hardwareLimit": 10,
                "overLimitScanlines": sum(count > 10 for count in scanline_counts),
                "peakScanlines": [
                    index
                    for index, count in enumerate(scanline_counts)
                    if count == peak_objects and peak_objects > 0
                ],
            }
        return result

    def inspect_memory(self, params: dict[str, Any]) -> dict[str, Any]:
        emulator = self.require_emulator()
        region = params.get("region")
        view = params.get("view")
        if region not in MEMORY_REGIONS or (view == "vram" and region != "vram"):
            raise ValueError("Memory inspection requires a named VRAM, WRAM, OAM, or HRAM region")

        offset = params.get("offset")
        length = params.get("length")
        if isinstance(offset, bool) or not isinstance(offset, int) or offset < 0:
            raise ValueError("Memory inspection offsets must be non-negative integers")
        if (
            isinstance(length, bool)
            or not isinstance(length, int)
            or not 1 <= length <= MAX_INSPECTION_BYTES
        ):
            raise ValueError(
                f"Memory inspection length must be between 1 and {MAX_INSPECTION_BYTES} bytes"
            )

        base_address, region_size = MEMORY_REGIONS[region]
        if offset + length > region_size:
            raise ValueError(f"The requested byte range exceeds the {region} region")

        bank = params.get("bank")
        if bank is not None:
            if isinstance(bank, bool) or not isinstance(bank, int) or bank < 0:
                raise ValueError("Memory bank selections must be non-negative integers")
            if region not in {"vram", "wram"}:
                raise ValueError("Only VRAM and WRAM regions support bank selection")
            maximum_bank = 1 if region == "vram" else 7
            if bank > maximum_bank:
                raise ValueError(f"The {region} bank must be between 0 and {maximum_bank}")
            if bank > 0 and not self.cgb:
                raise ValueError("Nonzero VRAM or WRAM bank selection requires Game Boy Color mode")
            if region == "wram":
                if offset + length > 0x1000:
                    raise ValueError("A banked WRAM inspection must remain inside one 4 KiB bank")
                base_address = 0xC000 if bank == 0 else 0xD000

        address = base_address + offset
        if bank is None:
            values = [int(emulator.memory[address + index]) for index in range(length)]
        else:
            values = [int(emulator.memory[bank, address + index]) for index in range(length)]

        result: dict[str, Any] = {
            "view": view,
            "frame": self.frame,
            "region": region,
            "offset": offset,
            "length": length,
            "address": f"0x{address:04x}",
            "hex": bytes(values).hex(),
        }
        if bank is not None:
            result["bank"] = bank
        return result

    def inspect(self, params: dict[str, Any]) -> dict[str, Any]:
        view = params.get("view")
        if view == "oam":
            return self.inspect_oam(params)
        if view in {"memory", "vram"}:
            return self.inspect_memory(params)
        raise ValueError(f"Unsupported emulator inspection view: {view!r}")

    def audio(self, params: dict[str, Any]) -> dict[str, Any]:
        """Which sound channels the game is driving on the current frame, from the APU's registers, without advancing.

        The registers hold a channel's settings, not its output: a pulse or noise channel stays enabled after its
        envelope fades to zero, so an active channel may be silent. A channel goes inactive when the game cuts it,
        its length runs out or its DAC is turned off."""
        if not isinstance(params, dict) or params:
            raise RequestValidationError("Audio inspection accepts an empty object")
        emulator = self.require_emulator()
        if not self.runtime["soundEmulated"]:
            raise RuntimeError("This session replays an attempt recorded without sound emulation, so its sound "
                             "registers are not emulated; open the ROM with emulator_run to check its audio")
        registers = [int(emulator.memory[0xFF10 + offset]) for offset in range(0x17)]
        nr50, nr51, nr52 = registers[0x14:0x17]
        power = bool(nr52 & 0x80)
        channels = []
        for name, bit, envelope_register in APU_CHANNELS:
            value = registers[envelope_register]
            enabled, panned = bool(nr52 & (1 << bit)), bool(nr51 & (0x11 << bit))
            if name == "wave":
                level = ("mute", "full", "half", "quarter")[(value >> 5) & 0x03]
                dac, sound = bool(registers[0x0A] & 0x80), {"outputLevel": level}
                active = power and enabled and dac and panned and level != "mute"
            else:
                dac, sound = bool(value & 0xF8), {"startVolume": value >> 4}
                active = power and enabled and dac and panned
            channels.append({"channel": name, "active": active, "enabled": enabled, "dac": dac, "panned": panned, **sound})
        return {
            "frame": self.frame,
            "active": any(channel["active"] for channel in channels),
            "power": power,
            "masterVolume": {"left": (nr50 >> 4) & 0x07, "right": nr50 & 0x07},
            "channels": channels,
            "registers": bytes(registers).hex(),
        }

    def screenshot(self, params: dict[str, Any]) -> dict[str, Any]:
        self.require_emulator()
        image = self.current_image()
        output = self.resolve_project_path(params.get("outputPath"), existing=False)
        if output.suffix.lower() != ".png":
            raise ValueError("Emulator screenshots must use the .png extension")

        output.parent.mkdir(parents=True, exist_ok=True)
        temporary = output.with_name(f".{output.name}.{os.getpid()}.tmp")
        try:
            image.save(temporary, format="PNG")
            temporary.replace(output)
        finally:
            temporary.unlink(missing_ok=True)

        result = {
            "path": str(output),
            "sha256": hashlib.sha256(output.read_bytes()).hexdigest(),
            "frame": self.frame,
            "width": image.width,
            "height": image.height,
        }
        if self.recording is not None and self.recording.status == "recording":
            self.record_current("capture")
            self.recording.append("capture", **result)
        return result

    def stop(self) -> None:
        self.pause_clock()
        recording = self.recording
        if recording is not None and recording.status == "recording":
            try:
                if self.emulator is not None:
                    self.record_current("close")
                recording.finish("stopped")
            except Exception as error:
                self.handle_failure(error, method="shutdown")
        try:
            if self.emulator is not None:
                self.emulator.stop(save=False)
        finally:
            self.emulator = None
        self.emulator = None
        self.rom_path = None
        self.cgb = False
        self.frame = 0
        self.active_buttons.clear()
        self.sampled_buttons.clear()
        self.controller_dirty = False
        self.rom_bytes = None
        self.rom_sha256 = None
        self.rom_unstamped_sha256 = None
        self.runtime = None
        self.restored_image = None
        self.recording = None

    def dispatch(self, method: str, params: dict[str, Any]) -> dict[str, Any]:
        if method in {"play_step", "step", "input", "timeline", "capture_timeline"}:
            before = self.committed_recording_cursor()
            operation = {"play_step": self.play_step, "step": self.step, "input": self.input, "timeline": self.timeline,
                         "capture_timeline": self.capture_timeline}[method]
            try:
                result = operation(params)
            except TimelineExecutionError as error:
                # Execution facts survive a later image failure. Only attach
                # boundaries already committed by the operation; never capture
                # or flush extra evidence to manufacture an error receipt.
                error.recording_span = self.recording_span(before)
                raise
            span = self.recording_span(before)
            if span is not None:
                result["recordingSpan"] = span
            return result
        if method == "open":
            return self.open(params)
        if method == "replay":
            return self.replay(params)
        if method == "observe":
            return self.observe(params)
        if method == "reach_plan":
            return self.reach_plan(params)
        if method == "smoke_run":
            return self.smoke_run(params)
        if method == "screenshot":
            return self.screenshot(params)
        if method == "inspect":
            return self.inspect(params)
        if method == "audio":
            return self.audio(params)
        if method == "control":
            return self.control(params)
        if method == "recent_frames":
            return self.recent_frames(params)
        if method == "checkpoint_save":
            return self.checkpoint_save(params)
        if method == "checkpoint_restore":
            return self.checkpoint_restore(params)
        if method == "recording_status":
            return self.recording_status(params)
        if method == "recording_export":
            return self.recording_export(params)
        if method == "recording_review":
            return self.recording_review(params)
        if method == "recording_stop":
            return self.recording_stop(params)
        if method == "clip":
            return self.clip(params)
        if method == "state":
            return self.state()
        if method == "close":
            self.stop()
            return {"closed": True}
        raise ValueError(f"Unknown emulator method: {method!r}")


def respond(record: dict[str, Any]) -> None:
    sys.stdout.write(json.dumps(record, separators=(",", ":")) + "\n")
    sys.stdout.flush()


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", required=True, help="Allowed ROM and screenshot root")
    arguments = parser.parse_args()

    logging.basicConfig(level=logging.ERROR, stream=sys.stderr)
    cancellation = threading.Event()
    shutdown = threading.Event()
    requests: queue.Queue[str | None] = queue.Queue(maxsize=64)
    worker = EmulatorWorker(Path(arguments.root), cancellation)

    def read_requests() -> None:
        try:
            for line in sys.stdin:
                # Cancellation must interrupt a bounded operation already in progress.
                try:
                    pending = json.loads(line)
                    if isinstance(pending, dict) and pending.get("method") == "control" and isinstance(pending.get("params"), dict) and pending["params"].get("action") == "cancel":
                        cancellation.set()
                except (ValueError, TypeError):
                    pass
                requests.put(line)
        finally:
            requests.put(None)

    def terminate(_signum: int, _frame: Any) -> None:
        cancellation.set()
        shutdown.set()

    signal.signal(signal.SIGTERM, terminate)
    if hasattr(signal, "SIGINT"):
        signal.signal(signal.SIGINT, terminate)
    threading.Thread(target=read_requests, name="emulator-stdin", daemon=True).start()

    try:
        while not shutdown.is_set():
            try:
                # There is no autonomous emulation loop. Wake only to process
                # explicit requests or notice a process termination signal.
                line = requests.get(timeout=0.1)
            except queue.Empty:
                continue
            if line is None:
                break
            request_id: Any = None
            method = "request"
            try:
                request = json.loads(line)
                if not isinstance(request, dict):
                    raise ValueError("An emulator request must be a JSON object")
                request_id = request.get("id")
                method = request.get("method")
                params = request.get("params", {})
                if not isinstance(method, str) or not isinstance(params, dict):
                    raise RequestValidationError("Requests require a string method and object params")

                result = worker.dispatch(method, params)
                respond({"id": request_id, "result": result})
                if method == "close":
                    break
            except TimelineExecutionError as error:
                unknown = worker.unknown_execution(error, method=method)
                if unknown is not None:
                    respond({"id": request_id, "error": unknown})
                    break
                worker.handle_failure(error, method=method)
                respond({"id": request_id, "error": error.record()})
            except Exception as error:
                unknown = worker.unknown_execution(error, method=method)
                if unknown is not None:
                    respond({"id": request_id, "error": unknown})
                    break
                # Invalid stepped requests and read-only observations/reviews
                # never mutate the recording. Real cancellation/termination
                # still uses fail-closed cleanup.
                if not isinstance(error, RequestValidationError) and (method not in {"recording_review", "observe", "clip", "reach_plan"} or isinstance(error, SessionCancelled)):
                    worker.handle_failure(error, method=method)
                if method == "open":
                    worker.stop()
                respond({"id": request_id, "error": {"message": str(error),
                         **({"executionStatus": "pre-execution-rejected"} if isinstance(error, RequestValidationError) else {})}})
    finally:
        if shutdown.is_set():
            worker.handle_failure(RuntimeError("The emulator worker was terminated"), method="shutdown")
        worker.stop()

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
