"""Knowing that a downloaded game has a newer version, without downloading it. Standard library only (the shelf reads
the cache, and the broker imports the shelf).

    start(registry, broadcast=)    check the downloaded games that are due, on a thread: ``{ok, checking}``
    observe(root, seen)            keep what a check, an update or a Reinstall saw of the game's branch
    update_info(root)              the shelf's ``install.update``, from the cache alone
    forget(identity)               a game deleted entirely leaves the cache

**The cache**, ``<library dir>/updates.json``, by game id: ``{attemptAt, seen: {canonical, ref, commit, version, at}
| null}``, read, changed and written under ``updates.lock``.

- **One batch at a time**: ``start`` takes ``updates.batch.lock`` without waiting; held (another page, another
  profile), it starts nothing and answers ``checking: true``. Each batch also holds the factory reset off
  (``install_locks.changes_open``).
- **The floor**: a game is due when its ``attemptAt`` is more than ``FLOOR_SECONDS`` old. The batch writes
  ``attemptAt`` as it starts a game's check, so a failed check counts too. At most ``AT_ONCE`` games at a time, each
  one ``git ls-remote`` (``install_git.remote_commit``, 60 s at most).
- **Only a successful observation is kept**: a failed check writes nothing but ``attemptAt`` (an outage changes
  nothing). A result carries its own ``canonical``, ``ref``, ``commit`` and ``at`` (when the remote answered), and is
  kept only while ``canonical`` and ``ref`` are the install record's now; it replaces a ``seen`` that is empty, for
  another canonical or ref, or older. Each change is told to the page (``plugin.hermretro.updates``).
- **The version**: for a commit not seen before, ``install_git.remote_card`` reads the game's ``game.json`` at exactly
  that commit (HTTPS GitHub sources only); the version is kept only when its card is this game's (its id).
"""

from __future__ import annotations

import contextvars
import fcntl
import json
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager
from pathlib import Path

from ..system import paths
from . import game_card, install_check, install_git, layout, release, shelf_reads
from .install_locks import changes_open
from .install_source import Source, resolve

CACHE = "updates.json"
LOCK = "updates.lock"
BATCH_LOCK = "updates.batch.lock"
FILES = (CACHE, LOCK, BATCH_LOCK)
FLOOR_SECONDS = 900
AT_ONCE = 4


# -- the cache --------------------------------------------------------------------------------------


def read() -> dict:
    """The cache by game id ({} when there is none). Raises ``OSError`` or ``ValueError`` when it cannot be read."""
    path = paths.library_dir() / CACHE
    try:
        data = json.loads(shelf_reads.read_text(path))
    except FileNotFoundError:
        return {}
    if not isinstance(data, dict):
        raise ValueError(f"{path} is not a JSON object.")
    return data


@contextmanager
def _changing():
    """The cache, read and written back under ``updates.lock``: ``yield`` the dict to change."""
    folder = paths.library_dir()
    folder.mkdir(mode=0o700, parents=True, exist_ok=True)
    with open(folder / LOCK, "a+") as handle:
        fcntl.flock(handle, fcntl.LOCK_EX)
        try:
            try:
                data = read()
            except (OSError, ValueError):
                data = {}  # an unreadable cache is only lost observations: the next check makes it again
            yield data
            paths.write_json_atomic(folder / CACHE, data)
        finally:
            fcntl.flock(handle, fcntl.LOCK_UN)


def observe(root: Path, seen: dict, *, broadcast=None) -> bool:
    """Keep ``seen`` (``{canonical, ref, commit, version, at}``) for the installed game ``root``, by the rules above.
    Returns whether the cache changed."""
    identity = layout.game_identity(Path(root))
    if identity is None:
        return False
    with _changing() as data:
        record = release.installed(Path(root))  # read again now: the game may follow another branch since
        if record is None or (seen["canonical"], seen["ref"]) != _followed(record):
            return False
        entry = data.setdefault(identity, {"attemptAt": None, "seen": None})
        held = entry.get("seen") if isinstance(entry.get("seen"), dict) else None
        newer = held is None or _followed(held) != _followed(seen) or (held.get("at") or 0) < seen["at"]
        if newer:
            entry["seen"] = dict(seen)
    if newer and broadcast is not None:
        broadcast("updates", {"game": identity})
    return newer


def forget(identity: str) -> None:
    """A game deleted entirely: its entry leaves the cache."""
    with _changing() as data:
        data.pop(identity, None)


def _followed(record: dict) -> tuple:
    """``(canonical, ref)``: what an install record (or an observation) follows."""
    source = record.get("source") if isinstance(record.get("source"), dict) else record
    return source.get("canonical"), source.get("ref")


# -- what the shelf shows --------------------------------------------------------------------------


def update_info(root: Path) -> dict | None:
    """``{available, version, remoteVersion}`` for the installed game ``root``, from the cache alone: ``available``
    only when a successful check saw its branch at another commit than the one installed. None when the cache cannot
    be read."""
    record = release.installed(Path(root))
    identity = layout.game_identity(Path(root))
    try:
        entry = read().get(identity) if identity else None
    except (OSError, ValueError):
        return None
    seen = entry.get("seen") if isinstance(entry, dict) and isinstance(entry.get("seen"), dict) else None
    matches = seen is not None and record is not None and _followed(seen) == _followed(record)
    return {
        "available": matches and seen.get("commit") != record.get("commit"),
        "version": _version(game_card.load(Path(root))),
        "remoteVersion": seen.get("version") if matches else None,
    }


def _version(card: dict) -> str | None:
    version = card.get("gameVersion")
    return version if isinstance(version, str) and layout.VERSION_PATTERN.match(version) else None


# -- checking --------------------------------------------------------------------------------------


def remote_tip(record: dict, *, allow_local: bool = False) -> tuple[Source, str]:
    """``(source, commit)``: where the installed game's branch is now (``git ls-remote``). Raises ``SourceError``."""
    source = resolve(record["source"], allow_local=allow_local)
    return source, install_git.remote_commit(source)


def look(root: Path, *, allow_local: bool = False, known: dict | None = None) -> dict:
    """What the game's branch holds now: ``{canonical, ref, commit, version, at}``; the version read only for a
    commit ``known`` (the cached observation) does not already name. Raises when the remote cannot be read."""
    record = release.installed(Path(root))
    source, commit = remote_tip(record, allow_local=allow_local)
    at = time.time()
    if known and _followed(known) == (source.canonical, source.ref) and known.get("commit") == commit:
        version = known.get("version")
    else:
        version = remote_version(source, commit, layout.game_identity(Path(root)))
    return {"canonical": source.canonical, "ref": source.ref, "commit": commit, "version": version, "at": at}


def remote_version(source: Source, commit: str, identity: str | None) -> str | None:
    """The ``gameVersion`` of this game's card at ``commit``, when the source can show it and the card is this
    game's; None otherwise."""
    data = install_git.remote_card(source, commit)
    if data is None:
        return None
    card, problems = install_check.parse_card(data)
    return _version(card) if not problems and card.get("id") == identity else None


def start(registry, *, broadcast=None, allow_local: bool = False) -> dict:
    """Check the downloaded games that are due, at most ``AT_ONCE`` at a time, on a thread of its own (a copy of this
    context: the RPC's profile): ``{ok, checking}``, ``checking`` whether a batch runs now."""
    folder = paths.library_dir()
    folder.mkdir(mode=0o700, parents=True, exist_ok=True)
    handle = open(folder / BATCH_LOCK, "a+")  # noqa: SIM115 - held by the batch's thread until it ends
    try:
        fcntl.flock(handle, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        handle.close()
        return {"ok": True, "checking": True}
    try:
        roots = _due(registry)
    except Exception:
        handle.close()
        raise
    if not roots:
        handle.close()
        return {"ok": True, "checking": False}
    batch = contextvars.copy_context()
    threading.Thread(
        target=batch.run, args=(_batch, handle, roots, broadcast, allow_local), name="hermretro-updates", daemon=True
    ).start()
    return {"ok": True, "checking": True}


def _due(registry) -> list[Path]:
    """The library's downloaded games whose last check started more than ``FLOOR_SECONDS`` ago (or never)."""
    try:
        cache = read()
    except (OSError, ValueError):
        cache = {}
    now, roots = time.time(), []
    for entry in registry.load()["games"].values():
        stored = entry.get("projectRoot") if isinstance(entry, dict) else None
        root = Path(stored) if isinstance(stored, str) else None
        if root is None or not root.is_dir() or release.installed(root) is None:
            continue
        attempt = (cache.get(layout.game_identity(root) or "") or {}).get("attemptAt")
        if not isinstance(attempt, (int, float)) or now - attempt > FLOOR_SECONDS:
            roots.append(root)
    return roots


def _batch(handle, roots: list[Path], broadcast, allow_local: bool) -> None:
    try:
        with changes_open(), ThreadPoolExecutor(max_workers=AT_ONCE) as pool:
            for root in roots:
                pool.submit(contextvars.copy_context().run, _check, root, broadcast, allow_local)
    except Exception:  # noqa: BLE001 - a reset running now: the next page visit checks again
        pass
    finally:
        handle.close()


def _check(root: Path, broadcast, allow_local: bool) -> None:
    identity = layout.game_identity(root)
    if identity is None:
        return
    with _changing() as data:  # the floor counts from now, whatever the check's outcome
        entry = data.setdefault(identity, {"attemptAt": None, "seen": None})
        entry["attemptAt"] = time.time()
        known = entry.get("seen") if isinstance(entry.get("seen"), dict) else None
    try:
        seen = look(root, allow_local=allow_local, known=known)
    except Exception:  # noqa: BLE001 - an outage, a moved repository: nothing is kept but the attempt
        return
    observe(root, seen, broadcast=broadcast)
