"""A library game's battery save: the cartridge RAM its player last wrote, ``<library>/saves/<id>.sav``, outside the
game's folder so it is never published or installed with it. Every name is reached from the library folder's descriptor
without following a link, and a save is read only from a plain file with one name. Its revision names the game's folder
and the bytes, so a write that names the revision it replaces never lands on another game's slot or over newer
progress; it is published under the captures' fence, which deletion and the Games reset hold.
"""

from __future__ import annotations

import hashlib
import os
import secrets
import stat
from contextlib import contextmanager
from pathlib import Path

from ..system import capture_lock, capture_staging as staging
from .project import valid_id

# The most cartridge RAM a header names: 16 banks of 8 KiB.
MAX_SAVE_BYTES = 128 * 1024
FOLDER = "saves"
_FILE = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK


class SaveChanged(Exception):
    """The game, its save or the library changed since the player read the save."""


def _name(identifier: str) -> str:
    return f"{identifier}.sav"


@contextmanager
def _folder(library: Path, *, create: bool = False):
    with staging.open_path(Path(os.path.realpath(library))) as parent:
        folder = staging.open_child(parent, FOLDER, create=create, flags=staging.READ_DIRECTORY, mode=0o700)
        try:
            yield folder
        finally:
            os.close(folder)


def _read(folder: int, name: str) -> bytes:
    """Empty for anything but a plain file of a save's size with one name."""
    try:
        fd = os.open(name, _FILE, dir_fd=folder)
    except OSError:
        return b""
    with os.fdopen(fd, "rb") as stream:
        info = os.fstat(fd)
        data = stream.read(MAX_SAVE_BYTES + 1) if stat.S_ISREG(info.st_mode) and info.st_nlink == 1 else b""
    return data if len(data) <= MAX_SAVE_BYTES else b""


def _held(library: Path, identifier: str) -> bytes:
    try:
        with _folder(library) as folder:
            return _read(folder, _name(identifier))
    except FileNotFoundError:
        return b""


def _write(folder: int, name: str, data: bytes) -> None:
    os.fchmod(folder, 0o700)
    temporary = f".{name}.{secrets.token_hex(8)}.tmp"
    fd = os.open(temporary, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600, dir_fd=folder)
    try:
        with os.fdopen(fd, "wb") as stream:
            stream.write(data)
        os.replace(temporary, name, src_dir_fd=folder, dst_dir_fd=folder)
    finally:
        staging.unlink(folder, temporary)


def _owner(registry, identifier: str) -> str | None:
    """The folder of the game the library has under ``identifier`` now."""
    entry = registry.get(identifier)
    try:
        info = os.stat(entry["projectRoot"])
    except (OSError, TypeError):
        return None
    return f"{info.st_dev}:{info.st_ino}"


def _revision(owner: str, data: bytes) -> str:
    return hashlib.sha256(owner.encode() + b"\0" + data).hexdigest()


def battery_save(registry, identifier: str) -> tuple[bytes, str] | None:
    """The game's save (empty without one) and its revision; None for a game the library does not have."""
    if not valid_id(identifier):
        return None
    try:
        owner = _owner(registry, identifier)
        data = _held(registry.directory, identifier) if owner else b""
    except OSError:
        return None
    return None if owner is None else (data, _revision(owner, data))


def save_epoch() -> bytes:
    """The Games reset's epoch, taken before an upload is read."""
    return capture_lock.epoch(capture_lock.SAVES)


def keep_battery_save(registry, identifier: str, data: bytes, revision: str, epoch: bytes) -> str:
    """Keep ``data`` in place of the save at ``revision`` and answer its new revision. ``epoch``: ``save_epoch()`` taken
    before the upload was read. Raises ``SaveChanged`` when the game, its save or the library changed."""
    if not valid_id(identifier) or not 0 < len(data) <= MAX_SAVE_BYTES:
        raise ValueError("Not a battery save.")
    with capture_lock.capture_changes(part=capture_lock.SAVES) as current, registry._locked():
        owner = _owner(registry, identifier) if current == epoch else None
        held = _held(registry.directory, identifier) if owner else b""
        if owner is None or _revision(owner, held) != revision:
            raise SaveChanged("This game's save changed since its player opened.")
        if data != held:
            with _folder(registry.directory, create=True) as folder:
                _write(folder, _name(identifier), data)
        return _revision(owner, data)


def move(library: Path, old: str, new: str) -> bool:
    """The save of game ``old`` as game ``new``'s; whether there was one."""
    try:
        with _folder(library) as folder:
            os.rename(_name(old), _name(new), src_dir_fd=folder, dst_dir_fd=folder)
    except FileNotFoundError:
        return False
    return True


def remove(library: Path, identifier: str) -> None:
    try:
        with _folder(library) as folder:
            staging.unlink(folder, _name(identifier))
    except FileNotFoundError:
        pass
