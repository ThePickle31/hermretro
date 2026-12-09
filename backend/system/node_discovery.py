from __future__ import annotations

import os
import re
import shutil
import stat
import subprocess
import time
from functools import lru_cache
from pathlib import Path

from . import paths

NODE_REQUIRED_MAJOR = 22


def _node_version(path: str) -> tuple[int, ...] | None:
    try:
        out = subprocess.run([path, "--version"], capture_output=True, text=True, timeout=10).stdout.strip()
    except (OSError, subprocess.SubprocessError):
        return None
    match = re.fullmatch(r"v(\d+)\.(\d+)\.(\d+)", out)
    return tuple(int(part) for part in match.groups()) if match else None


def _node_stamp(path: str) -> tuple[int, ...] | None:
    try:
        info = os.stat(path)
        if stat.S_ISREG(info.st_mode) and os.access(path, os.X_OK):
            return info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_mode
    except OSError:
        pass
    return None


def node_usable(path: str) -> bool:
    """A broker's Node can be removed under it."""
    return _node_stamp(path) is not None


class _UnverifiedNode(Exception):
    pass


@lru_cache(maxsize=16)
def _verified_node_version(path: str, _stamp: tuple[int, ...]) -> tuple[int, ...]:
    version = _node_version(path)
    if version is None:
        raise _UnverifiedNode  # lru_cache keeps no exception: failures go to _failed_probes instead
    return version


# A candidate whose probe failed (a stalled shim takes the whole 10 s timeout) is skipped for a while, so a
# Setup poll or a tool call is not slowed by it each time; a changed file (another stamp) is probed at once.
PROBE_RETRY_SECONDS = 60.0
_failed_probes: dict[str, tuple[tuple[int, ...], float]] = {}


def _installed_node_version(path: str, stamp: tuple[int, ...]) -> tuple[int, ...] | None:
    failed = _failed_probes.get(path)
    if failed is not None and failed[0] == stamp and time.monotonic() - failed[1] < PROBE_RETRY_SECONDS:
        return None
    try:
        version = _verified_node_version(path, stamp)
    except _UnverifiedNode:
        _failed_probes[path] = (stamp, time.monotonic())  # one entry per candidate path: bounded
        return None
    _failed_probes.pop(path, None)
    return version


def find_node() -> dict:
    """Discover Node again on refresh, but only probe the version of a new or changed executable."""
    candidates: list[str] = []
    override = os.environ.get("HERMRETRO_NODE")
    if override:
        candidates.append(override)
    on_path = shutil.which("node")
    if on_path:
        candidates.append(on_path)
    managed = paths.setup_root() / "node"
    if managed.is_dir():
        candidates.extend(str(p) for p in sorted(managed.glob("**/bin/node"), reverse=True))
    home = Path.home()
    # Desktop launched from Finder may not have the shell's PATH. Hermes's tool store follows its root,
    # including custom HERMES_HOME installations; keep the conventional location as an older install fallback.
    for store in dict.fromkeys((paths._hermes_root() / "tools", home / ".hermes" / "tools")):
        candidates.extend(str(p) for p in sorted(store.glob("node-*/bin/node"), reverse=True))
    # Apple Silicon Homebrew before /usr/local, where an Intel (Rosetta) Homebrew keeps its Node on the same Mac.
    candidates.extend(
        str(p)
        for p in (
            home / ".local/bin/node",
            Path("/opt/homebrew/bin/node"),
            Path("/usr/local/bin/node"),
            Path("/usr/bin/node"),
        )
    )
    candidates.extend(str(p) for p in sorted((home / ".nvm/versions/node").glob("*/bin/node"), reverse=True))
    best: dict | None = None
    for candidate in dict.fromkeys(candidates):
        stamp = _node_stamp(candidate)
        if stamp is None:
            continue
        version = _installed_node_version(candidate, stamp)
        if version is None:
            continue
        found = {
            "found": True,
            "path": candidate,
            "version": ".".join(map(str, version)),
            "required": str(NODE_REQUIRED_MAJOR),
            "ok": version[0] >= NODE_REQUIRED_MAJOR,
        }
        if found["ok"]:
            return found
        best = best or found
    return best or {"found": False, "path": None, "version": None, "required": str(NODE_REQUIRED_MAJOR), "ok": False}


def find_command(name: str) -> str | None:
    """As Node is found: an app started from the Dock or a desktop launcher gets a bare PATH; Apple Silicon Homebrew
    before Intel's /usr/local."""
    found = shutil.which(name)
    if found:
        return found
    for folder in (Path.home() / ".local/bin", Path("/opt/homebrew/bin"), Path("/usr/local/bin"), Path("/usr/bin")):
        candidate = folder / name
        if candidate.is_file() and os.access(candidate, os.X_OK):
            return str(candidate)
    return None
