"""Capture files, metadata and stable media identifiers for the player and the library."""

from __future__ import annotations

import errno
import hashlib
import os
import json
import re
import shutil
import stat
import uuid
from contextlib import ExitStack, contextmanager, nullcontext
from dataclasses import dataclass
from datetime import UTC, datetime
from pathlib import Path

from .. import library
from ..system import capture_lock, capture_staging as staging, paths
from ..system.rename import rename_unoccupied
from .capture_upload import CHUNK
from .frame import DEMO_ID, PlayerError, is_demo

CAPTURE_NAMESPACE = uuid.UUID("5d0c7f39-3b8e-4f4f-9a43-2f6c3c7d1a11")
MEDIA_EXTENSIONS = {".png": "image/png", ".webm": "video/webm", ".mp4": "video/mp4"}


def pauses() -> bytes:
    """The reset epoch when the save starts, before its body is read or decoded."""
    return capture_lock.epoch()


@contextmanager
def captures_paused():
    """Hold off publication until the reset ends and invalidate uploads that overlap it."""
    with capture_lock.capture_changes(reset=True), staging.runtime_directory() as runtime:
        staging.reclaim(runtime, staging.RUNTIME_STAGE_PREFIX)
        yield


def demo_captures_root() -> Path:
    """Where the demo's captures go (``<library>/captures/demo``): the demo has no project folder."""
    return paths.library_dir()


def capture_root(identifier, game_root) -> Path | None:
    """Where a game's captures live (the folder ``list_captures``/``save_capture`` take as ``root``): the library
    folder for the demo cartridge (its captures go in ``<library>/captures/demo``), else ``game_root(identifier)``,
    the project folder (``host._game_root`` on the Hermes side); None for an unknown game."""
    if is_demo(identifier):
        return demo_captures_root()
    return game_root(identifier) if library.valid_id(identifier) else None


def captures_dir(root: Path, identifier: str | None = None) -> Path:
    return root / "captures" / DEMO_ID if is_demo(identifier) else root / "captures"


def capture_id(identifier: str, filename: str) -> str:
    """Stable per file, so a capture keeps its URL across restarts without an index."""
    return str(uuid.uuid5(CAPTURE_NAMESPACE, f"{identifier}/{filename}"))


def _stamp(now: datetime | None = None) -> str:
    now = now or datetime.now(UTC)
    return now.strftime("%Y-%m-%dT%H-%M-%S-") + f"{now.microsecond // 1000:03d}Z"


PREVIEW_CHANGED = "The preview changed before saving. Keep the browser download."


class CaptureChanged(PlayerError):
    """The game or preview the capture was taken from is gone."""


@dataclass(frozen=True)
class CaptureRoot:
    path: Path
    real_path: Path
    identity: tuple[int, int] | None

    @classmethod
    def inspect(cls, root: Path, identifier: str):
        # Registered projects already use their real path. Resolve configured parent aliases, then open
        # each component without following links in case one was replaced after the lookup.
        path = Path(root)
        real_path = path.parent.resolve() / path.name
        if is_demo(identifier):
            return cls(path, real_path, None)  # the demo's library folder is made on demand
        try:
            with staging.open_path(real_path) as directory:
                return cls(path, real_path, staging.identity(directory))
        except OSError as error:
            raise CaptureChanged("The game is no longer there.") from error


@contextmanager
def _capture_directory(root: CaptureRoot, identifier: str, *, create: bool):
    demo = is_demo(identifier)
    with staging.open_path(root.real_path, create=create and demo) as project:
        if root.identity is not None and root.identity != staging.identity(project):
            raise CaptureChanged(PREVIEW_CHANGED)
        with ExitStack() as directories:
            flags = staging.SEARCH_DIRECTORY if demo else staging.READ_DIRECTORY
            captures = staging.open_child(project, "captures", create=create, flags=flags)
            directories.callback(os.close, captures)
            if demo:
                captures = staging.open_child(captures, DEMO_ID, create=create, flags=staging.READ_DIRECTORY)
                directories.callback(os.close, captures)
            yield captures


class CaptureMedia:
    """A private staged file, with the size, signature and hash collected while it is written."""

    def __init__(self, directory: int, stream):
        self.directory, self.stream = directory, stream
        self.size = 0
        self.prefix = b""
        self.digest = hashlib.sha256()

    def write(self, chunk: bytes) -> None:
        self.stream.write(chunk)
        self.digest.update(chunk)
        self.size += len(chunk)
        self.prefix += bytes(chunk[: len(library.PNG_MAGIC) - len(self.prefix)])

    def extension(self, kind: str, media_type: str) -> str:
        if not re.fullmatch(r"[a-z][a-z0-9-]{0,31}", kind):
            raise PlayerError("Unknown capture kind.")
        if not self.size:
            raise PlayerError("Capture media is empty.")
        if self.prefix == library.PNG_MAGIC:
            return ".png"
        if kind == "screenshot":
            raise PlayerError("A screenshot must be a PNG image.")
        return ".mp4" if "mp4" in media_type.lower() else ".webm"


@contextmanager
def staged_media(asked: bytes):
    with staging.runtime_directory() as runtime, ExitStack() as stage:
        with capture_lock.capture_changes() as current:
            _check_epoch(asked, current)
            directory = stage.enter_context(staging.stage_directory(runtime, staging.RUNTIME_STAGE_PREFIX))
        with staging.new_file(directory, "media", "w+b") as stream:
            yield CaptureMedia(directory, stream)


def save_capture(
    root: Path,
    identifier: str,
    kind: str,
    media: bytes,
    media_type: str,
    metadata,
    extra: dict | None = None,
    asked: bytes | None = None,
) -> dict:
    """Save an in-memory image through the same publication path as a streamed recording."""
    asked = pauses() if asked is None else asked
    destination = CaptureRoot.inspect(root, identifier)
    with staged_media(asked) as stage:
        stage.write(media)
        return publish_capture(destination, identifier, stage, kind, media_type, metadata, asked, extra=extra)


def _occupied(directory: int, name: str) -> bool:
    try:
        os.stat(name, dir_fd=directory, follow_symlinks=False)
    except FileNotFoundError:
        return False
    return True


def _free_name(directory: int, stem: str, extension: str) -> str:
    candidate = stem + extension
    counter = 2
    while _occupied(directory, candidate) or _occupied(directory, candidate + ".json"):
        candidate = f"{stem}-{counter}{extension}"
        counter += 1
    return candidate


def _publish(directory: int, name: str, stage: int, sidecar: bytes) -> None:
    sidecar_name = name + ".json"
    try:
        with staging.new_file(stage, "metadata", "wb") as stream:
            stream.write(sidecar)
        rename_unoccupied("metadata", sidecar_name, source_dir=stage, target_dir=directory)
        try:
            rename_unoccupied("media", name, source_dir=stage, target_dir=directory)
        except BaseException:
            staging.unlink(directory, sidecar_name)
            raise
    finally:
        staging.unlink(stage, "metadata")


def _check_epoch(asked: bytes, current: bytes) -> None:
    if asked != current:
        raise PlayerError("The captures were just reset. Save it again.")


def publish_capture(
    root: CaptureRoot,
    identifier: str,
    media: CaptureMedia,
    kind: str,
    media_type: str,
    metadata,
    asked: bytes,
    *,
    extra: dict | None = None,
    recheck=None,
    reserve_bytes=nullcontext,
) -> dict:
    """Make the media visible once its matching sidecar is in place. Return the player's existing receipt."""
    extension = media.extension(kind, media_type)
    media.stream.flush()
    encoded_metadata = json.dumps(metadata, ensure_ascii=False, separators=(",", ":")).encode(
        "utf-8", errors="backslashreplace"
    )

    def check(current):
        _check_epoch(asked, current)
        if recheck is not None:
            recheck()

    def publish(directory, stage):
        now = datetime.now(UTC)
        name = _free_name(directory, f"{_stamp(now)}-{kind}", extension)
        cid = capture_id(identifier, name)
        info = {
            "id": cid,
            "kind": kind,
            "bytes": media.size,
            "sha256": media.digest.hexdigest(),
            "createdAt": now.isoformat(timespec="milliseconds").replace("+00:00", "Z"),
        }
        record = {
            **info,
            "media": name,
            "mimeType": MEDIA_EXTENSIONS[extension],
            "game": identifier,
            **(extra or {}),
        }
        sidecar = json.dumps(record).encode()[:-1] + b', "metadata": ' + encoded_metadata + b"}"
        with reserve_bytes(len(sidecar)):
            _publish(directory, name, stage, sidecar)
        target = captures_dir(root.path, identifier) / name
        return {
            **info,
            "path": str(target),
            "metadataPath": str(target) + ".json",
            "url": f"./codex-captures/{cid}/media",
            "metadataUrl": f"./codex-captures/{cid}/metadata",
        }

    with ExitStack() as copy:
        with capture_lock.capture_changes() as current:
            check(current)
            directory = copy.enter_context(_capture_directory(root, identifier, create=True))
            try:
                return publish(directory, media.directory)
            except OSError as error:
                if error.errno != errno.EXDEV:
                    raise
            copy.enter_context(reserve_bytes(media.size))
            records = copy.enter_context(staging.runtime_directory())
            local = copy.enter_context(staging.stage_directory(directory, staging.COPY_STAGE_PREFIX, records=records))
            target = copy.enter_context(staging.new_file(local, "media", "wb"))
        # Another volume needs a private local copy. Slow writes never hold the publication lock.
        media.stream.seek(0)
        shutil.copyfileobj(media.stream, target, length=CHUNK)
        target.flush()
        with capture_lock.capture_changes() as current:
            check(current)
            try:
                active = copy.enter_context(_capture_directory(root, identifier, create=False))
            except FileNotFoundError as error:
                raise CaptureChanged(PREVIEW_CHANGED) from error
            if staging.identity(active) != staging.identity(directory) or not _occupied(local, "media"):
                raise CaptureChanged(PREVIEW_CHANGED)
            return publish(active, local)


def _read_directory(root: Path, identifier: str):
    # Registry paths are already canonical. The demo's configured library can have parent aliases.
    path = root.absolute()
    if is_demo(identifier):
        path = Path(os.path.realpath(path.parent, strict=True)) / path.name
    return _capture_directory(CaptureRoot(root, path, None), identifier, create=False)


def _media_entries(entries, identifier: str):
    for entry in entries:
        name = entry.name
        mime = MEDIA_EXTENSIONS.get(Path(name).suffix.lower())
        if mime is None or name.startswith("."):
            continue
        try:
            cid = capture_id(identifier, name)
        except UnicodeError:
            continue
        yield name, mime, cid


@contextmanager
def _open_regular(directory: int, name: str, *, missing_ok: bool = False):
    try:
        before = os.stat(name, dir_fd=directory, follow_symlinks=False)
    except FileNotFoundError:
        if not missing_ok:
            raise
        yield None, None
        return
    if not stat.S_ISREG(before.st_mode) or before.st_nlink != 1:
        raise OSError("Expected an unshared regular capture file.")
    # A FIFO substituted after stat must not block the open.
    fd = os.open(name, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=directory)
    try:
        info = os.fstat(fd)
        if (
            not stat.S_ISREG(info.st_mode)
            or info.st_nlink != 1
            or (info.st_dev, info.st_ino) != (before.st_dev, before.st_ino)
        ):
            raise OSError("The capture file changed before it could be read.")
        with os.fdopen(fd, "rb", closefd=False) as stream:
            yield stream, info
    finally:
        os.close(fd)


def _sidecar_metadata(directory: int, name: str) -> dict:
    try:
        with _open_regular(directory, name + ".json") as (stream, _):
            data = json.loads(stream.read().decode("utf-8"))
            return data if isinstance(data, dict) else {}
    except (OSError, ValueError, RecursionError):
        return {}


def list_captures(root: Path, identifier: str) -> list[dict]:
    """Media files directly in ``<project>/captures/``, newest first."""
    folder = captures_dir(root, identifier)
    found = []
    try:
        with _read_directory(root, identifier) as directory, os.scandir(directory) as entries:
            for name, mime, cid in _media_entries(entries, identifier):
                try:
                    with _open_regular(directory, name) as (_, info):
                        sidecar = _sidecar_metadata(directory, name)
                except OSError:
                    continue
                kind = sidecar.get("kind")
                created = sidecar.get("createdAt")
                found.append(
                    {
                        "id": cid,
                        "path": str(folder / name),
                        "kind": kind if isinstance(kind, str) else ("screenshot" if mime == "image/png" else "video"),
                        "createdAt": created
                        if isinstance(created, str)
                        else datetime.fromtimestamp(info.st_mtime, UTC)
                        .isoformat(timespec="milliseconds")
                        .replace("+00:00", "Z"),
                        "file": name,
                    }
                )
    except OSError:
        return []
    found.sort(key=lambda c: c["createdAt"], reverse=True)
    return found


@contextmanager
def open_capture(root: Path, identifier: str, cid: str, *, metadata: bool):
    """Open the current file at the name matching the stable ID, then yield its checked stream.

    A legacy capture with no sidecar yields no metadata stream.
    """
    with ExitStack() as files:
        with _read_directory(root, identifier) as directory, os.scandir(directory) as entries:
            for filename, media_type, candidate in _media_entries(entries, identifier):
                if candidate == cid:
                    name, mime = filename, media_type
                    break
            else:
                raise FileNotFoundError(cid)
            stream, _ = files.enter_context(_open_regular(directory, name))
            if metadata:
                stream, _ = files.enter_context(_open_regular(directory, name + ".json", missing_ok=True))
                mime = "application/json; charset=utf-8"
        yield name, stream, mime
