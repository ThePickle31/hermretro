"""Capture files, metadata and stable media identifiers for the player and the library."""

from __future__ import annotations

import errno
import hashlib
import os
import json
import re
import secrets
import shutil
import tempfile
import uuid
from contextlib import contextmanager, suppress
from dataclasses import dataclass
from datetime import UTC, datetime
from pathlib import Path

from .. import library
from ..system import capture_lock, paths
from ..system.rename import rename_unoccupied
from .capture_upload import CHUNK
from .frame import DEMO_ID, PlayerError, is_demo

CAPTURE_NAMESPACE = uuid.UUID("5d0c7f39-3b8e-4f4f-9a43-2f6c3c7d1a11")
MEDIA_EXTENSIONS = {".png": "image/png", ".webm": "video/webm", ".mp4": "video/mp4"}


def pauses() -> bytes:
    """The reset epoch when the save starts, before its body is read or decoded."""
    return capture_lock.epoch()


def captures_paused():
    """Hold off publication until the reset ends and invalidate uploads that overlap it."""
    return capture_lock.capture_changes(reset=True)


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
DIRECTORY_FLAGS = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW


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
            with _open_path(real_path) as directory:
                return cls(path, real_path, _identity(directory))
        except OSError as error:
            raise CaptureChanged("The game is no longer there.") from error


def _identity(fd: int) -> tuple[int, int]:
    info = os.fstat(fd)
    return info.st_dev, info.st_ino


@contextmanager
def _open_path(path: Path, create: bool = False):
    fd = os.open(path.anchor, DIRECTORY_FLAGS)
    try:
        for name in path.parts[1:]:
            child = _open_child(fd, name, create=create)
            os.close(fd)
            fd = child
        yield fd
    finally:
        os.close(fd)


def _open_child(fd: int, name: str, *, create: bool) -> int:
    try:
        return os.open(name, DIRECTORY_FLAGS, dir_fd=fd)
    except FileNotFoundError:
        if not create:
            raise
    with suppress(FileExistsError):
        os.mkdir(name, dir_fd=fd)
    return os.open(name, DIRECTORY_FLAGS, dir_fd=fd)


@contextmanager
def _capture_directory(root: CaptureRoot, identifier: str):
    with _open_path(root.real_path, create=is_demo(identifier)) as project:
        if root.identity is not None and root.identity != _identity(project):
            raise CaptureChanged(PREVIEW_CHANGED)
        captures = _open_child(project, "captures", create=True)
        try:
            if is_demo(identifier):
                demo = _open_child(captures, DEMO_ID, create=True)
                try:
                    yield demo
                finally:
                    os.close(demo)
            else:
                yield captures
        finally:
            os.close(captures)


class CaptureMedia:
    """A private staged file, with the size, signature and hash collected while it is written."""

    def __init__(self, path: Path, stream):
        self.path, self.stream = path, stream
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
def staged_media():
    with tempfile.TemporaryDirectory(dir=paths.runtime_dir(), prefix="capture-") as folder:
        path = Path(folder) / "media"
        with path.open("w+b") as stream:
            yield CaptureMedia(path, stream)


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
    with staged_media() as stage:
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


def _hidden_media(media: CaptureMedia, directory: int, name: str) -> None:
    try:
        os.rename(media.path, name, dst_dir_fd=directory)
    except OSError as error:
        if error.errno != errno.EXDEV:
            raise
        # Configured projects can live on another volume. Keep the bounded copy hidden on that volume.
        fd = os.open(name, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600, dir_fd=directory)
        with os.fdopen(fd, "wb") as target:
            media.stream.seek(0)
            shutil.copyfileobj(media.stream, target, length=CHUNK)


def _unlink(directory: int, name: str) -> None:
    with suppress(FileNotFoundError):
        os.unlink(name, dir_fd=directory)


def _publish(directory: int, name: str, media: CaptureMedia, sidecar: bytes) -> None:
    hidden = ".capture-" + secrets.token_hex(16)
    hidden_sidecar = hidden + ".json"
    sidecar_name = name + ".json"
    try:
        _hidden_media(media, directory, hidden)
        fd = os.open(hidden_sidecar, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600, dir_fd=directory)
        with os.fdopen(fd, "wb") as stream:
            stream.write(sidecar)
        rename_unoccupied(hidden_sidecar, sidecar_name, source_dir=directory, target_dir=directory)
        try:
            rename_unoccupied(hidden, name, source_dir=directory, target_dir=directory)
        except BaseException:
            _unlink(directory, sidecar_name)
            raise
    finally:
        _unlink(directory, hidden)
        _unlink(directory, hidden_sidecar)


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
) -> dict:
    """Make the media visible once its matching sidecar is in place. Return the player's existing receipt."""
    extension = media.extension(kind, media_type)
    media.stream.flush()
    encoded_metadata = json.dumps(metadata, separators=(",", ":")).encode()
    with capture_lock.capture_changes() as current:
        if asked != current:
            raise PlayerError("The captures were just reset. Save it again.")
        if recheck is not None:
            recheck()
        with _capture_directory(root, identifier) as directory:
            now = datetime.now(UTC)
            name = _free_name(directory, f"{_stamp(now)}-{kind}", extension)
            cid = capture_id(identifier, name)
            created_at = now.isoformat(timespec="milliseconds").replace("+00:00", "Z")
            info = {
                "id": cid,
                "kind": kind,
                "bytes": media.size,
                "sha256": media.digest.hexdigest(),
                "createdAt": created_at,
            }
            record = {
                **info,
                "media": name,
                "mimeType": MEDIA_EXTENSIONS[extension],
                "game": identifier,
                **(extra or {}),
            }
            sidecar = json.dumps(record).encode()[:-1] + b', "metadata": ' + encoded_metadata + b"}"
            _publish(directory, name, media, sidecar)
    target = captures_dir(root.path, identifier) / name
    return {
        **info,
        "path": str(target),
        "metadataPath": str(target) + ".json",
        "url": f"./codex-captures/{cid}/media",
        "metadataUrl": f"./codex-captures/{cid}/metadata",
    }


def list_captures(root: Path, identifier: str) -> list[dict]:
    """Media files directly in ``<project>/captures/``, newest first."""
    directory = captures_dir(root, identifier)
    found = []
    try:
        entries = list(directory.iterdir())
    except OSError:
        return []
    for path in entries:
        if path.suffix.lower() not in MEDIA_EXTENSIONS or path.name.startswith(".") or not path.is_file():
            continue
        sidecar = library.read_json(path.with_name(path.name + ".json"))  # noqa: SLF001 - the library's shared JSON reader
        kind = (
            sidecar.get("kind")
            if isinstance(sidecar.get("kind"), str)
            else ("screenshot" if path.suffix.lower() == ".png" else "video")
        )
        created = (
            sidecar.get("createdAt")
            if isinstance(sidecar.get("createdAt"), str)
            else datetime.fromtimestamp(path.stat().st_mtime, UTC)
            .isoformat(timespec="milliseconds")
            .replace("+00:00", "Z")
        )
        found.append(
            {
                "id": capture_id(identifier, path.name),
                "path": str(path),
                "kind": kind,
                "createdAt": created,
                "file": path.name,
            }
        )
    found.sort(key=lambda c: c["createdAt"], reverse=True)
    return found


def find_capture(root: Path, identifier: str, cid: str) -> Path | None:
    directory = captures_dir(root, identifier)
    try:
        for path in directory.iterdir():
            if (
                not path.name.startswith(".")
                and path.suffix.lower() in MEDIA_EXTENSIONS
                and capture_id(identifier, path.name) == cid
                and path.is_file()
            ):
                return path
    except OSError:
        pass
    return None
