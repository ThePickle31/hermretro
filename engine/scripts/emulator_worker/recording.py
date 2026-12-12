"""Recording archives, retention quotas, review selection, and verified replay reading."""

from __future__ import annotations

from datetime import datetime, UTC
import hashlib
import io
import json
import os
import stat
import uuid
from pathlib import Path
from typing import Any

from .protocol import (
    BUTTONS,
    FRAME_HASH_CHARS,
    MAX_FRAMES,
    MAX_RECORDING_BYTES,
    MAX_RECORDING_EVENT_BYTES,
    MAX_RECORDING_EVENTS,
    MAX_RECORDING_FRAMES,
    MAX_REVIEW_FRAME_RECORDS,
    MAX_REVIEW_METADATA_BYTES,
    MAX_SAFE_INTEGER,
    MAX_SIBLING_RECORDINGS,
    MAX_SIBLING_RESERVED_BYTES,
    RECORDING_RESERVE_BYTES,
    RecordingLimitError,
    bounded_integer,
    bounded_recording_metadata,
    cross_build_restore,
    digest,
    encoded,
    recorded_action_hashes,
    recorded_frame_hashes,
    recording_branch_id,
    recording_limits,
    recording_prefix_pin,
    sha256_string,
)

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
        self.root.parent.mkdir(parents=True, exist_ok=True)
        check_recording_quota(self.root.parent, limits["maxBytes"])
        self.root.mkdir(mode=0o700, exist_ok=False)
        (self.root / "frames").mkdir(mode=0o700)
        (self.root / "checkpoints").mkdir(mode=0o700)
        # A recording may sit beneath a packaged source folder: local evidence must never become git or npm content.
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
        # Advanced only after the append completed: never a hash of reserialized events or a manifest snapshot.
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

    def action(self, action: dict[str, Any], *, start_frame: int | None = None, emergency: bool = False,
               frame_hashes: str | None = None) -> None:
        branch = self.branches[self.branch_id]
        index = len(branch["actions"]) + 1
        self.append("action", action=action, actionIndex=index, source="manual", emergency=emergency,
                    **({"startFrame": start_frame} if start_frame is not None else {}),
                    **({"frameHashes": frame_hashes} if frame_hashes is not None else {}))
        branch["actions"].append(action)
        branch["frameHashes"].append("" if action["type"] == "set_buttons" else frame_hashes)
        branch["frame"] = self.frame

    def flush_steps(self, *, emergency: bool = False) -> None:
        if self.pending_frames:
            frames, start = self.pending_frames, self.pending_start
            self.action({"type": "step", "frames": frames}, start_frame=start, emergency=emergency,
                        frame_hashes="".join(self.pending_hashes))
            self.pending_frames = 0
            self.pending_hashes.clear()

    def advanced(self, frame: int, *, initial: bool, pixels: str) -> None:
        if not initial and self.pending_frames >= MAX_FRAMES:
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
            # Room for a whole failure footer after an incompressible image: missing evidence is reported, not invented.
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
    """This does not read or write a journal, invoke the emulator, or infer physical delivery from a normalized
    action: a branch's copied prefix does not contain the source journal's controller-delivery records."""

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
        # At most maxImages of these enter the response: a 3,600-tick step's 3,600 records never count as returned PNGs.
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
            # A partly delivered set_buttons can fail before either record: never rebuild its edges from a later action.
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
                    # A hard interruption during boot can keep a valid shorter clean-boot prefix, before boot_complete.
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
                    # A pin names these committed bytes, not the length; a finalized source's tail is still read.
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

