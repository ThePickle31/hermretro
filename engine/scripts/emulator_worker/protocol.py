"""Protocol constants, validation helpers, encoding, and error types for the emulator worker."""

from __future__ import annotations

import hashlib
import json
import os
import re
import stat
from pathlib import Path
from typing import Any

MAX_FRAMES = 3_600
MAX_STEP_SAMPLES = 8
MAX_STEP_INPUTS = 64
MAX_INSPECTION_BYTES = 2048
MAX_WATCH_PROBES = 24
MAX_WATCH_STOPS = 8
MAX_WATCH_TERMS = 4
MAX_WATCH_EVENTS = 32
MAX_OAM_OBJECTS = 40
# The four APU channels: name, NR52 status bit, envelope or output-level register (offset from NR10 at 0xFF10).
APU_CHANNELS = (("pulse1", 0, 0x02), ("pulse2", 1, 0x07), ("wave", 2, 0x0C), ("noise", 3, 0x11))
PROTOCOL_VERSION = 1
GB_HZ = 4_194_304
FRAME_DOTS = 70_224
MAX_RECORDING_BYTES = 512 * 1024 * 1024
MAX_RECORDING_FRAMES = 216_000
MAX_RECORDING_WALL_MS = 3_600_000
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
    "sram": (0xA000, 0x2000),
}
CARTRIDGE_RAM_KIB = {0: 0, 1: 2, 2: 8, 3: 32, 4: 128, 5: 64}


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


# The implementation actually loaded, not bytes that later appear at the same path.
def _worker_sha256() -> str:
    pkg_dir = Path(__file__).resolve().parent
    launcher = pkg_dir.parent / "emulator_worker.py"
    hasher = hashlib.sha256()
    for path in (launcher, *sorted(pkg_dir.glob("*.py"))):
        hasher.update(path.name.encode("utf-8") + b"\0")
        hasher.update(path.read_bytes())
        hasher.update(b"\0")
    return hasher.hexdigest()


WORKER_SHA256 = _worker_sha256()


def rgba_digest(image: Any) -> str:
    return digest(image.convert("RGBA").tobytes())


def recorded_frame_hashes(value: object, frames: int) -> str | None:
    if value is None:
        return None
    if not isinstance(value, str) or len(value) != frames * FRAME_HASH_CHARS or not FRAME_HASHES.fullmatch(value):
        raise ValueError("Recording contains invalid per-frame hashes")
    return value


def recorded_action_hashes(value: object, action: dict[str, Any]) -> str | None:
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
    unknown = set(value) - (set(DEFAULT_RECORDING_LIMITS) | {"outputPath", "recentFrameCount"})
    if unknown:
        raise ValueError(f"Unknown recording options: {', '.join(sorted(unknown))}")
    bounds = {
        "sampleEveryFrames": (1, MAX_FRAMES),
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

