"""An agent's recordings in a game's ``artifacts/``: which are kept, and removing the rest once the game's work has
gone idle (``prune``, which the broker runs). Kept is what a later step reads: the recordings a binding, a kept result
or an accepted report names, and a restored archive's. Only an attempt the engine made, holding only what it writes,
is ever removed: renamed whole into ``.recording-access/removing/``, then deleted there. Everything is opened through
descriptors, never following a link."""

from __future__ import annotations

import fcntl
import json
import os
import re
import shutil
import stat
import uuid
from collections.abc import Callable
from contextlib import AbstractContextManager, ExitStack, contextmanager
from pathlib import Path

from .. import runs
from ..system import capture_staging
from . import finish_run, layout, play, project
from .install.install_locks import SwapError, id_lock, root_lock

ARTIFACTS = "artifacts"
FOLDERS = ("playtests", "playtest-runs")  # where the engine makes a recording, each a direct child
ARCHIVES = "recording-archives"
ACCESS = ".recording-access"
REMOVING = "removing"
LOCK = "recordings.lock"
MARKERS = (".gitignore", ".npmignore")
READ = capture_staging.READ_DIRECTORY | os.O_CLOEXEC
TOP_FILES = {finish_run.MANIFEST, finish_run.JOURNAL, *MARKERS, "derived.jsonl", "worker-failures.jsonl"}
STAGED_MANIFEST = re.compile(r"^\.recording-[0-9a-f]{32}\.tmp$")
FRAME = re.compile(r"^[0-9a-f]{64}\.png$")
CHECKPOINT = re.compile(r"^checkpoint-[0-9a-f]{32}$")
CHECKPOINT_FILES = {"state.bin", "checkpoint.json"}
STAGED = re.compile(r"^[0-9a-f]{32}$")  # the names ``remove`` gives in ``removing/``

# What the broker passes: the engine's lease, held on the game's ``.recording-access`` folder; yields whether it is.
Exclusive = Callable[[int], AbstractContextManager[bool]]


@contextmanager
def child(folder: int, name: str, *, missing_ok: bool = False):
    """The folder ``name`` in ``folder``, never through a link; None when it is absent and ``missing_ok``."""
    try:
        fd = os.open(name, READ, dir_fd=folder)
    except FileNotFoundError:
        if not missing_ok:
            raise
        yield None
        return
    try:
        yield fd
    finally:
        os.close(fd)


def _entries(folder: int) -> dict[str, os.stat_result]:
    return {name: os.stat(name, dir_fd=folder, follow_symlinks=False) for name in os.listdir(folder)}


def _only_engine_files(folder: int, at_top: bool) -> bool:
    """Whether ``folder`` holds nothing but what the engine writes in an attempt: at the top its files, ``frames/``
    and ``checkpoints/``, or fewer (a half-deleted attempt)."""
    for name, info in _entries(folder).items():
        if stat.S_ISREG(info.st_mode):
            ok = (name in TOP_FILES or STAGED_MANIFEST.match(name)) if at_top else False
        elif stat.S_ISDIR(info.st_mode) and at_top and name in ("frames", "checkpoints"):
            with child(folder, name) as inner:
                ok = _frames(inner) if name == "frames" else _checkpoints(inner)
        else:
            ok = False
        if not ok:
            return False
    return True


def _frames(folder: int) -> bool:
    return all(FRAME.match(name) and stat.S_ISREG(info.st_mode) for name, info in _entries(folder).items())


def _checkpoints(folder: int) -> bool:
    for name, info in _entries(folder).items():
        if not (CHECKPOINT.match(name) and stat.S_ISDIR(info.st_mode)):
            return False
        with child(folder, name) as checkpoint:
            inside = _entries(checkpoint)
        if not (set(inside) <= CHECKPOINT_FILES and all(stat.S_ISREG(item.st_mode) for item in inside.values())):
            return False
    return True


def removable(parent: int, name: str) -> bool:
    """Whether ``name`` in ``parent`` is an attempt the engine made and has ended, holding only what it writes."""
    try:
        with child(parent, name) as folder:
            manifest = finish_run.read_manifest(folder)
            return (
                manifest is not None
                and manifest.get("status") != "recording"
                and finish_run._journal_agrees(folder, manifest)
                and _only_engine_files(folder, True)
            )
    except OSError:
        return False


def identity(parent: int, name: str) -> tuple[int, int]:
    info = os.stat(name, dir_fd=parent, follow_symlinks=False)
    return info.st_dev, info.st_ino


def remove(parent: int, name: str, access: int) -> None:
    """Rename the attempt into ``removing/``, then delete it there: a stop between leaves it whole for the next."""
    with _folder(access, REMOVING) as removing:
        staged = uuid.uuid4().hex
        os.rename(name, staged, src_dir_fd=parent, dst_dir_fd=removing)
        shutil.rmtree(staged, dir_fd=removing)


def _clear_removing(access: int) -> None:
    with _folder(access, REMOVING) as removing:
        for name in filter(STAGED.match, os.listdir(removing)):
            try:
                with child(removing, name) as folder:
                    leftover = _only_engine_files(folder, True)
            except OSError:
                leftover = False
            if leftover:
                shutil.rmtree(name, dir_fd=removing)


@contextmanager
def _folder(parent: int, name: str):
    """A folder of the engine's access area: made as the engine makes it when absent."""
    try:
        os.mkdir(name, 0o700, dir_fd=parent)
    except FileExistsError:
        pass
    with child(parent, name) as fd:
        yield fd


@contextmanager
def opened(root: Path):
    """``(the game's folder, artifacts/, artifacts/.recording-access/)`` of the game at ``root``, opened without
    following links."""
    with capture_staging.open_path(Path(os.path.realpath(root))) as top, child(top, ARTIFACTS) as artifacts:
        with _folder(artifacts, ACCESS) as access:
            for marker in MARKERS:
                _marker(access, marker)
            yield top, artifacts, access


def _marker(folder: int, name: str) -> None:
    try:
        fd = os.open(name, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW | os.O_CLOEXEC, 0o600, dir_fd=folder)
    except FileExistsError:
        return
    with os.fdopen(fd, "wb") as handle:
        handle.write(b"*\n")


def _json(folder: int, name: str, absent):
    """A small JSON file read strictly: ``absent`` when there is none, ValueError when it cannot be read."""
    try:
        handle = finish_run._open(folder, name)
    except FileNotFoundError:
        return absent
    except OSError as error:
        raise ValueError(f"{name}: {error}") from error
    with handle:
        return json.loads(handle.read(finish_run.MAX_MANIFEST_BYTES + 1))


def mappings(artifacts: int) -> list[dict]:
    """Each archive's ``mapping.json``. ValueError for one that cannot be read."""
    found = []
    with child(artifacts, ARCHIVES, missing_ok=True) as archives:
        for name in sorted(set(os.listdir(archives)) - set(MARKERS)) if archives is not None else []:
            with child(archives, name) as archive:
                mapping = _json(archive, "mapping.json", None)
            if not isinstance(mapping, dict):
                raise ValueError(f"{ARCHIVES}/{name} has no readable mapping.json")
            found.append(mapping)
    return found


def state(record_folder: int) -> dict:
    """``playtest.json`` read strictly: no references when there is none, ValueError when it cannot be read."""
    data = _json(record_folder, "playtest.json", {})
    if not isinstance(data, dict):
        raise ValueError("playtest.json is not an object")
    return {
        name: {key: value for key, value in (data.get(name) or {}).items() if isinstance(value, dict)}
        if isinstance(data.get(name), dict)
        else {}
        for name in ("bindings", "results", "verified", "reported")
    }


def _resolved(root: Path, value: str) -> Path | None:
    """The folder ``value`` names in the game where it is now: a recording's folder (relative to the game or
    absolute) or, as older evidence may be, its ``recording.json`` or session id. A path is normalized first; one
    ending in a recording's place (``artifacts/<FOLDERS>/<attempt>``) is read from there in the game, so a path named
    before the game moved (Keep both, a move) follows it. ValueError for a path outside the game that names no
    recording's place."""
    if finish_run.SESSION_ID.match(value):
        return finish_run._folder(root, value)
    try:
        path = Path(os.path.normpath(root / Path(value).expanduser()))
    except RuntimeError as error:
        raise ValueError(f"{value}: {error}") from error
    place = _place(path.parts)
    if place is not None:
        return root.joinpath(ARTIFACTS, *place)
    if not path.is_relative_to(root):
        raise ValueError(f"{value} is outside the game")
    return path


def _place(parts: tuple[str, ...]) -> tuple[str, str] | None:
    """The folder and attempt a path ending in a recording's place names, its folders in any letter case (as a
    case-insensitive disk takes them): the attempt's own folder, whatever it is called, or its ``recording.json``."""
    folded = [part.lower() for part in parts]
    if len(parts) >= 3 and folded[-3] == ARTIFACTS and folded[-2] in FOLDERS:
        return folded[-2], parts[-1]
    if len(parts) >= 4 and folded[-4] == ARTIFACTS and folded[-3] in FOLDERS and parts[-1] == finish_run.MANIFEST:
        return folded[-3], parts[-2]
    return None


def _folder_identity(path: Path) -> tuple[int, int]:
    """The identity of the folder ``path`` names: its own, or its parent's when it is a ``recording.json`` file."""
    info = os.stat(path)
    if path.name == finish_run.MANIFEST and stat.S_ISREG(info.st_mode):
        info = os.stat(path.parent)
    return info.st_dev, info.st_ino


def kept(root: Path, state: dict, mappings: list[dict]) -> set[tuple[int, int]]:
    """The folder identities of the recordings a later step reads: named by a binding, a kept result or an accepted
    report (``_resolved``, ``_folder_identity``), and each archive's original place (a restored attempt). ValueError
    when one cannot be resolved."""
    root = Path(os.path.realpath(root))
    values = [binding.get("recording") for binding in state["bindings"].values()]
    values += [result.get("recordingPath") for result in state["results"].values()]
    values += [item.get("evidence") for item in state["verified"].values()]
    values += [item.get("recordingPath") for item in state["reported"].values()]
    values += [mapping.get("originalPath") for mapping in mappings]
    found = set()
    for value in values:
        folder = _resolved(root, value) if isinstance(value, str) and value else None
        try:
            if folder is not None:
                found.add(_folder_identity(folder))
        except OSError:
            continue
    return found


@contextmanager
def _lock_file(record_folder: int, blocking: bool):
    fd = os.open(LOCK, os.O_RDWR | os.O_CREAT | os.O_NOFOLLOW | os.O_CLOEXEC, 0o600, dir_fd=record_folder)
    try:
        try:
            fcntl.flock(fd, fcntl.LOCK_EX if blocking else fcntl.LOCK_EX | fcntl.LOCK_NB)
            held = True
        except BlockingIOError:
            held = False
        yield held
    finally:
        os.close(fd)


@contextmanager
def lock(root: Path):
    """The game's recordings lock, for a tool that reads or names its recordings, for its whole call: no prune runs
    meanwhile. A game whose record folder cannot be opened has no prune either."""
    with ExitStack() as stack:
        try:
            top = stack.enter_context(capture_staging.open_path(Path(os.path.realpath(root))))
            stack.enter_context(_lock_file(stack.enter_context(child(top, layout.STATE_DIR)), True))
        except OSError:
            pass
        yield


def prune(games, root: str, exclusive: Exclusive) -> dict:
    """Remove the game's recordings nothing keeps. ``outcome``: ``done`` (with ``removed``), ``skipped`` (something
    could not be established or is in use: nothing was deleted, try again later) or ``refused`` (no library game, or
    one without its source, whose chat cannot archive a recording)."""
    real = Path(os.path.realpath(root))
    entry = games.entry_for(str(real))
    known = entry.get("identity") if entry else None
    if not isinstance(known, str) or runs.in_benchmark(real):
        return {"outcome": "refused"}
    if not shutil.rmtree.avoids_symlink_attacks:
        return {"outcome": "skipped"}
    try:
        with ExitStack() as stack:
            stack.enter_context(id_lock(real.parent, known, wait=0))
            stack.enter_context(root_lock(project.game_id(real)))
            if layout.game_identity(real) != known or play.rom_only_record(real) is not None:
                return {"outcome": "refused"}
            if not os.path.lexists(real / ARTIFACTS):
                return {"outcome": "done", "removed": 0}
            top, artifacts, access = stack.enter_context(opened(real))
            record = stack.enter_context(child(top, layout.STATE_DIR))
            if not stack.enter_context(exclusive(access)) or not stack.enter_context(_lock_file(record, False)):
                return {"outcome": "skipped"}
            keep = kept(real, state(record), mappings(artifacts))
            _clear_removing(access)
            return {"outcome": "done", "removed": _remove_unkept(artifacts, access, keep)}
    except (OSError, ValueError, SwapError):
        return {"outcome": "skipped"}


def _remove_unkept(artifacts: int, access: int, keep: set[tuple[int, int]]) -> int:
    removed = 0
    for name in FOLDERS:
        with child(artifacts, name, missing_ok=True) as folder:
            for attempt in sorted(os.listdir(folder)) if folder is not None else []:
                if identity(folder, attempt) not in keep and removable(folder, attempt):
                    remove(folder, attempt, access)
                    removed += 1
    return removed
