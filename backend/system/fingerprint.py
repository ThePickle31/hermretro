from __future__ import annotations

import hashlib
from functools import lru_cache
from pathlib import Path

from . import paths


def code_fingerprint() -> str:
    """The backend build ON DISK, read fresh (cached per file stamp) rather than once per process: a gateway that
    loaded the plugin before its files changed would otherwise shut down every broker the new files start, in a loop,
    until the plugin is reloaded."""
    return loaded_fingerprints()[0]


def release_fingerprint() -> str | None:
    """The fingerprint by the published releases' rule: backend/ and plugin.yaml only (RELEASED_FILES). Their clients
    compare a broker's ``loaded_fingerprint`` with it, so a broker reports this one there (backend/broker/server.py): a
    gateway of such a release, still running after an update to this one, keeps the broker the new files start. None
    when one of those files is missing, which the releases could not fingerprint either."""
    return loaded_fingerprints()[1]


def loaded_fingerprints() -> tuple[str, str | None]:
    """``(code_fingerprint(), release_fingerprint())`` from one reading of the files: a broker names the code it loaded
    with both, and read apart, an update between the two readings could give each a different build."""

    def stamped() -> tuple:
        folder = paths.BACKEND_ROOT
        sources = [*backend_sources(folder), *((f"../{rel}", folder.parent / rel) for rel in LOADED_FILES)]
        return tuple((rel, *_file_stamp(path)) for rel, path in sources)

    try:
        return _fingerprint_for(stamped())
    except FileNotFoundError:  # a file went between its stamp and its read: list and stamp them again
        return _fingerprint_for(stamped())


# A file's stamp when it is gone (an update can move a file this process loaded, and the fingerprint must still answer,
# as changed, so the page can offer the reload), and when it is there but cannot be looked at.
GONE, UNREADABLE = ("gone",), ("unreadable",)


def _file_stamp(path: Path) -> tuple:
    """What a file's fingerprint is cached by: its modification and change times (a permission change moves the
    second) and its size, or GONE or UNREADABLE."""
    try:
        info = path.stat()
    except FileNotFoundError:
        return GONE
    except OSError:
        return UNREADABLE
    return info.st_mtime_ns, info.st_ctime_ns, info.st_size


# The plugin's files outside backend/ that its code reads as it loads, relative to the plugin root: the entry point,
# the manifest (it holds the version), the engine's manifest (ENGINE_IDENTITY, so an engine change retires a running
# broker) and the tool contract the tools register (and the broker starts) with. The engine's package.json stays, read
# as it loads or not: released gateways hash this list, and reject a broker whose hash leaves a file out.
LOADED_FILES = (
    "__init__.py",
    "plugin.yaml",
    "engine/package.json",
    "engine/contract/manifest.json",
    "engine/contract/tools.json",
)
# Those the published releases' rule covers too (release_fingerprint), as the fingerprint names them. A rule a release
# has shipped never changes: its gateways compare by it. A new rule gets a new handshake field (backend/broker/server.py).
RELEASED_FILES = ("../plugin.yaml",)


def backend_sources(folder: Path) -> list[tuple[str, Path]]:
    """A change to any backend Python source outside ``__pycache__`` must retire a running broker."""
    return sorted(
        (path.relative_to(folder).as_posix(), path)
        for path in folder.rglob("*.py")
        if "__pycache__" not in path.relative_to(folder).parts
    )


def _readable(path: Path) -> bytes | None:
    """A file's bytes, or None when it is there but cannot be read: only the rules that cover it lose their answer."""
    try:
        return path.read_bytes()
    except FileNotFoundError:
        raise  # it went since its stamp: the caller stamps the files again
    except OSError:
        return None


@lru_cache(maxsize=4)
def _fingerprint_for(stamp: tuple) -> tuple[str, str | None]:
    # The version comes in through plugin.yaml's bytes, read now, never the value this process imported.
    code = hashlib.sha256(f"protocol:{paths.PROTOCOL}".encode())
    released = hashlib.sha256(f"protocol:{paths.PROTOCOL}".encode())
    complete = True
    folder = paths.BACKEND_ROOT
    for name, *state in stamp:
        state = tuple(state)
        data = b"(missing)" if state == GONE else None if state == UNREADABLE else _readable(folder / name)
        code.update(name.encode())
        code.update(b"(unreadable)" if data is None else data)
        if not name.startswith("../") or name in RELEASED_FILES:  # a file the releases' rule covers
            complete = complete and state != GONE and data is not None
            released.update(name.encode())
            released.update(b"" if data is None else data)
    return code.hexdigest()[:24], released.hexdigest()[:24] if complete else None
