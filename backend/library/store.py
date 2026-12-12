"""Locked, atomic JSON storage for the game library registry."""

from __future__ import annotations

import json
import os
import threading
from contextlib import contextmanager
from pathlib import Path
from stat import S_ISREG

from ..system.locks import file_lock

VERSION = 1


def encode_registry(data: dict) -> bytes:
    return json.dumps(data, indent=1, sort_keys=True).encode()


def atomic_write(path: Path, data: bytes, *, replace: bool = True) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_name(f".{path.name}.{os.getpid()}.{threading.get_ident()}.tmp")
    try:
        temporary.write_bytes(data)
        if replace:
            os.replace(temporary, path)
        else:
            try:
                os.link(temporary, path)
            except FileExistsError:
                pass
    finally:
        temporary.unlink(missing_ok=True)


def keep_private(directory: Path) -> None:
    """Folders 0700 and files 0600 in ``directory``, following no link."""
    try:
        for path in (directory, *directory.rglob("*")):
            if not path.is_symlink():
                path.chmod(0o700 if path.is_dir() else 0o600)
    except OSError:
        pass


class RegistryError(OSError):
    """The library exists but could not be read safely."""


class RegistryStore:
    """File-locked read/write persistence for ``games.json``."""

    def __init__(self, directory: Path):
        self.directory = Path(directory)
        self.path = self.directory / "games.json"
        self.lock_path = self.directory / "games.lock"

    @contextmanager
    def locked(self):
        self.directory.mkdir(mode=0o700, parents=True, exist_ok=True)
        with file_lock(self.lock_path):
            yield

    def load(self) -> dict:
        """Read the registry, defaulting only for an absent file and fields older registries omit."""
        try:
            try:
                info = self.path.lstat()
            except FileNotFoundError:
                return {"version": VERSION, "games": {}, "presentations": [], "pending": {}}
            if not S_ISREG(info.st_mode) and not S_ISREG(self.path.stat().st_mode):
                raise ValueError("The registry is not a regular file.")
            data = json.loads(self.path.read_text(encoding="utf-8"))
            if not isinstance(data, dict) or not isinstance(data.get("games"), dict):
                raise ValueError("Expected a registry with a games object.")
            version = data.get("version", VERSION)
            if type(version) is not int or version != VERSION:
                raise ValueError(f"Unsupported registry version: {version!r}.")
            if not isinstance(data.get("presentations", []), list) or not isinstance(data.get("pending", {}), dict):
                raise ValueError("Invalid presentations or pending records.")
        except (OSError, ValueError, RecursionError) as error:
            raise RegistryError(f"Could not read the game library at {self.path}: {error}") from error
        # Preserve unknown keys and individual records, even if a reader skips malformed metadata.
        return {"version": VERSION, "presentations": [], "pending": {}, **data}

    def save(self, data: dict) -> None:
        atomic_write(self.path, encode_registry(data))

    def size(self) -> int:
        try:
            return self.path.stat().st_size
        except FileNotFoundError:
            return 0
