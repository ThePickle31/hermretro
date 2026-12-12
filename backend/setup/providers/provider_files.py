"""Read each provider file from its pinned directory. Hermes links shared auth to the root store."""

from __future__ import annotations

import errno
import json
import os
import secrets
import stat
import tempfile
from contextlib import contextmanager
from pathlib import Path

from ...hermes import api
from ...system import file_identity

FILES = (".env", "config.yaml", "auth.json")
LIMIT = 8 * 1024 * 1024
DIRECTORY = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW


@contextmanager
def directory(home):
    fd = os.open(home, DIRECTORY)
    try:
        yield fd
    finally:
        os.close(fd)


def _read(fd, name):
    try:
        handle = os.open(name, os.O_RDONLY | os.O_NONBLOCK | os.O_NOFOLLOW, dir_fd=fd)
    except FileNotFoundError:
        return None, b""
    with os.fdopen(handle, "rb") as reader:
        info = os.fstat(handle)
        if not stat.S_ISREG(info.st_mode) or info.st_size > LIMIT:
            raise ValueError("Unsupported provider file")
        data = reader.read(LIMIT + 1)
        after = os.stat(name, dir_fd=fd, follow_symlinks=False)
        if len(data) > LIMIT or not os.path.samestat(info, after) or info.st_ctime_ns != after.st_ctime_ns:
            raise ValueError("Provider file changed")
        return file_identity.stamp(info), data


def journal_key(home):
    """Only the studio holds the key that authenticates an interrupted import record."""
    name = ".hermretro-import-key"
    with directory(home) as fd:
        stamp, data = _read(fd, name)
        if stamp is None:
            # The profiles lock serializes importers. Publish only a complete key.
            temporary = ".hermretro-" + secrets.token_hex(16)
            handle = os.open(temporary, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600, dir_fd=fd)
            try:
                with os.fdopen(handle, "wb") as writer:
                    data = secrets.token_bytes(32)
                    writer.write(data)
                    writer.flush()
                    os.fsync(writer.fileno())
                os.link(temporary, name, src_dir_fd=fd, dst_dir_fd=fd, follow_symlinks=False)
            finally:
                os.unlink(temporary, dir_fd=fd)
        if len(data) != 32:
            raise ValueError("Invalid studio import key")
        return data.hex()


def _credentials(raw):
    data = json.loads(raw.decode("utf-8-sig")) if raw else {}
    if not isinstance(data, dict):
        raise ValueError("Invalid auth store")
    return data


def read_root_auth(home):
    """An inherited pool matters even when this profile's ordinary settings cannot be parsed."""
    with directory(home) as fd:
        _, data = _read(fd, "auth.json")
        if not os.path.samestat(os.fstat(fd), home.lstat()):
            raise ValueError("Profile changed")
    return _credentials(data)


def read(home, *, root=None):
    with directory(home) as fd:
        files, stamps = {}, []
        shared = False
        for name in FILES:
            # A named profile can share the root's native grant. Open the root entry directly.
            try:
                link = os.readlink(name, dir_fd=fd)
            except FileNotFoundError:
                link = None
            except OSError as error:
                if error.errno != errno.EINVAL:
                    raise
                link = None
            if link is None:
                mark, data = _read(fd, name)
            elif name == "auth.json" and root and (home / link).resolve() == root.resolve() / name:
                with directory(root) as root_fd:
                    mark, data = _read(root_fd, name)
                shared = True
            else:
                raise ValueError("Provider file is a link")
            files[name] = data
            stamps.append(mark)
        if not os.path.samestat(os.fstat(fd), home.lstat()):
            raise ValueError("Profile changed")
    config, env = api.parse_provider_files(files["config.yaml"], files[".env"])
    return config, env, _credentials(files["auth.json"]), stamps, shared


def write(target, unit, expected, value):
    """Use the Hermes editor on a private copy, then replace the pinned studio's checked file."""

    kind, key = unit
    name = ".env" if kind == "env" else "config.yaml"
    with directory(target) as fd, api.import_file_lock(target, kind):
        original, contents = _read(fd, name)
        cfg, env = api.parse_provider_files(contents if kind == "config" else b"", contents if kind == "env" else b"")
        current = env.get(key) if kind == "env" else cfg
        if kind == "config":
            for part in key.split("."):
                current = current.get(part) if isinstance(current, dict) else None
        if current != expected:
            raise ValueError("Studio setting changed")
        with tempfile.TemporaryDirectory(prefix="hermretro-connection-") as scratch:
            home = Path(scratch)
            path = home / name
            if original:
                path.write_bytes(contents)
            if kind == "env":
                api.set_profile_env(home, key, value)
            else:
                api.write_profile_config_key(home, key, value)
            data = path.read_bytes()
        mark, _ = _read(fd, name)
        if mark != original or not os.path.samestat(os.fstat(fd), target.lstat()):
            raise ValueError("Studio file changed")
        # The temporary is on the same filesystem. renameat replaces the entry, never a symlink target.

        temporary = ".hermretro-" + secrets.token_hex(16)
        handle = os.open(temporary, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600, dir_fd=fd)
        try:
            with os.fdopen(handle, "wb") as writer:
                writer.write(data)
                writer.flush()
                os.fsync(writer.fileno())
            if _read(fd, name)[0] != original or not os.path.samestat(os.fstat(fd), target.lstat()):
                raise ValueError("Studio file changed")
            os.replace(temporary, name, src_dir_fd=fd, dst_dir_fd=fd)
        finally:
            try:
                os.unlink(temporary, dir_fd=fd)
            except FileNotFoundError:
                pass
