"""A batch's files: ``<hermretro home>/benchmark/batch/<date_time>/`` with ``batch.json`` and one folder per model
run, plus the store's ``run.lock`` (who drives a batch holds it) and ``active.json`` (the sessions of the batch that
runs, read by the tool rules). Standard library only.

Every folder is opened relative to its parent's descriptor and never through a link, as store.py opens the store;
``batch.json`` and ``active.json`` change under the store's short lock. A file of a version this code does not know
is refused and never rewritten.
"""

from __future__ import annotations

import fcntl
import json
import os
import re
import stat
import time
from collections import Counter
from collections.abc import Callable, Iterator
from contextlib import contextmanager, suppress
from pathlib import Path

from . import store
from .store import StoreError

BATCHES = "batch"
RUN_LOCK = "run.lock"
ACTIVE = "active.json"
HELD = "held-sessions.json"
RESET_HELD = "reset-sessions.json"  # the chats a factory reset found held or active: every one, for good
MAX_HELD = 200
BATCH = "batch.json"
RUN = "run.json"
RESULT = "result.json"
RATING = "rating.json"
EXPORT = "export.json"
KEPT = "kept.json"
EVENTS = "events.jsonl"
TRANSCRIPT = "transcript.json"
PROMPT = "prompt.txt"
GAME = "game"
VERSION = 1
MAX_BATCHES = 200
MAX_SLUG = 60
MAX_EVENT_BYTES = 2_000
BATCH_ID = re.compile(r"\d{4}-\d\d-\d\d_\d\d-\d\d-\d\d(_\d{1,3})?")
RUN_FOLDER = re.compile(r"\d\d-[a-z0-9-]{1,60}")
BATCH_STATES = ("running", "finished", "stopped", "interrupted")
RUN_STATES = ("waiting", "running", "finished", "incomplete", "failed", "stopped", "not_run", "interrupted")
ENDED = ("finished", "incomplete", "failed", "stopped", "not_run", "interrupted")
_FOLDER_FLAGS = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW


def _unknown() -> StoreError:
    return StoreError("BATCH_UNKNOWN", "That benchmark batch is not here.")


def slug(place: int, provider: str, model: str) -> str:
    """A run's folder: its place in the batch and a short path-safe form of the pair (the pair itself is in the
    records)."""
    words = re.sub(r"[^a-z0-9]+", "-", f"{provider}-{model}".lower()).strip("-")[:MAX_SLUG].strip("-")
    return f"{place:02d}-{words or 'model'}"


def _sub(parent: int, name: str, *, create: bool = False) -> int:
    """The folder ``name`` inside ``parent``: a real folder of this user's, made 0700 when ``create``."""
    try:
        if create:
            with suppress(FileExistsError):
                os.mkdir(name, 0o700, dir_fd=parent)
        fd = os.open(name, _FOLDER_FLAGS, dir_fd=parent)
    except FileNotFoundError as error:
        raise _unknown() from error
    except OSError as error:
        raise store.unavailable() from error
    if os.fstat(fd).st_uid != os.geteuid():
        os.close(fd)
        raise store.unavailable()
    return fd


@contextmanager
def _batch(batch: str, *, create: bool = False) -> Iterator[int]:
    """A batch's folder. ``batch`` is checked against the one form a batch id has before it names anything."""
    if not isinstance(batch, str) or not BATCH_ID.fullmatch(batch):
        raise _unknown()
    home = store.open_folder(create=create)
    if home is None:
        raise _unknown()
    try:
        batches = _sub(home, BATCHES, create=create)
        try:
            fd = _sub(batches, batch, create=create)
        finally:
            os.close(batches)
    finally:
        os.close(home)
    try:
        yield fd
    finally:
        os.close(fd)


@contextmanager
def _run(batch: str, folder: str, *, create: bool = False) -> Iterator[int]:
    if not isinstance(folder, str) or not RUN_FOLDER.fullmatch(folder):
        raise _unknown()
    with _batch(batch) as parent:
        fd = _sub(parent, folder, create=create)
    try:
        yield fd
    finally:
        os.close(fd)


def take_run_lock() -> int | None:
    """The store's one batch lock, taken without waiting: its descriptor (close it to let go), or None while another
    driver holds it."""
    home = store.open_folder(create=True)
    assert home is not None
    try:
        fd = os.open(RUN_LOCK, os.O_RDWR | os.O_CREAT | os.O_NOFOLLOW, 0o600, dir_fd=home)
    except OSError as error:
        raise store.unavailable() from error
    finally:
        os.close(home)
    try:
        if not stat.S_ISREG(os.fstat(fd).st_mode):
            raise store.unavailable()
        fcntl.flock(fd, fcntl.LOCK_EX | fcntl.LOCK_NB)
    except BlockingIOError:
        os.close(fd)
        return None
    except BaseException:
        os.close(fd)
        raise
    return fd


# What a reset leaves in the store: the lock every batch and reset takes, the chats still held to their run's rules,
# and which store this is since its last reset.
RESET_KEEPS = frozenset({RUN_LOCK, RESET_HELD, store.GENERATION})


def _driven() -> StoreError:
    return StoreError("BATCH_RUNNING", "A benchmark batch is running. Stop it, then reset.")


def reset_refusal() -> StoreError | None:
    """Why the factory reset cannot delete the store now (a batch is driven), None when it can. Asking makes no
    folder."""
    try:
        home = store.open_folder(create=False)
    except StoreError:
        return None
    if home is None:
        return None
    os.close(home)
    lock = take_run_lock()
    if lock is None:
        return _driven()
    os.close(lock)
    return None


def reset_places() -> list[Path]:
    """What the factory reset deletes: everything in the store but ``RESET_KEEPS``; a link in the store's place is
    the link itself, never what it leads to. None where there is no store, or the folder is not this user's own."""
    place = store.folder()
    if place.is_symlink():
        return [place]
    try:
        home = store.open_folder(create=False)
    except StoreError:
        return []
    if home is None:
        return []
    try:
        return [place / name for name in sorted(os.listdir(home)) if name not in RESET_KEEPS]
    finally:
        os.close(home)


def _hold_for_good(home: int) -> None:
    """Before the reset deletes what says whose chat is whose: every chat held, and every chat of a batch left
    behind (its driver is gone, the chat may not be), goes into ``RESET_HELD``, which no later hold shortens. The
    caller holds the store's exclusive lock."""
    sessions = dict(held())
    left = active()
    if left is not None and isinstance(left.get("batch"), str):
        sessions.update({session: [left["batch"], folder] for session, folder in left["sessions"].items()})
    if sessions:
        store.write_json(home, RESET_HELD, {"version": VERSION, "sessions": sessions})


@contextmanager
def paused() -> Iterator[list[Path]]:
    """For the factory reset: the places to delete (``reset_places``, read here), and while they go no batch is driven and none starts (the run lock
    is held, and stays in the store), nothing reads or changes the store (its folder lock is held), every chat of a
    batch left behind is held to its run's rules, and the store answers to a new id, so a page that read the old one
    reads again. Raises ``StoreError``: ``BATCH_RUNNING`` while a batch is driven, ``NOT_OURS`` for a file or
    another user's folder in the store's place. Nothing is made where there is no store."""
    if store.folder().is_symlink():
        yield [store.folder()]
        return
    try:
        home = store.open_folder(create=False)
    except StoreError as error:
        raise StoreError("NOT_OURS", "The benchmark folder is not one hermretro made, so it was left.") from error
    if home is None:
        yield []  # a store made from here on is not this reset's
        return
    try:
        lock = take_run_lock()
        if lock is None:
            raise _driven()
        try:
            fcntl.flock(home, fcntl.LOCK_EX)
            _hold_for_good(home)
            store.renew(home)
            yield reset_places()
        finally:
            os.close(lock)
    finally:
        os.close(home)


def _valid_batch(body) -> dict:
    if not store.versioned(body, VERSION) or body["version"] != VERSION or not isinstance(body.get("runs"), list):
        raise store.unavailable()
    return body


def create(request: str, prompt: dict, models: list[dict], effort: str, turns: int) -> dict:
    """Make a new batch's folder and ``batch.json``, every run waiting. The caller holds the run lock."""
    started = time.time()
    stamp = time.strftime("%Y-%m-%d_%H-%M-%S", time.localtime(started))
    with store.locked(change=True) as home:
        assert home is not None
        parent = _sub(home, BATCHES, create=True)
        try:
            for number in range(1, 1000):
                identifier = stamp if number == 1 else f"{stamp}_{number}"
                try:
                    os.mkdir(identifier, 0o700, dir_fd=parent)
                    break
                except FileExistsError:
                    continue
            else:
                raise store.unavailable()
            body = {
                "version": VERSION,
                "id": identifier,
                "request": request,
                "started": started,
                "ended": None,
                "state": "running",
                "stop": False,
                "prompt": prompt,
                "effort": effort,
                "turns": turns,
                "runs": [
                    {
                        "place": place,
                        "folder": slug(place, pair["provider"], pair["model"]),
                        "provider": pair["provider"],
                        "model": pair["model"],
                        "state": "waiting",
                    }
                    for place, pair in enumerate(models, start=1)
                ],
            }
            fd = _sub(parent, identifier)
            try:
                store.write_json(fd, BATCH, body)
            finally:
                os.close(fd)
        finally:
            os.close(parent)
    return body


def _meta(fd: int) -> dict:
    body = store.read_json(fd, BATCH)
    if body is store.ABSENT:
        raise _unknown()
    return _valid_batch(body)


def record(batch: str) -> dict:
    """A batch's ``batch.json`` alone, with no run file read."""
    with _batch(batch) as fd:
        return _meta(fd)


def read(batch: str) -> dict:
    """A batch's ``batch.json``, each run's state taken from its ``result.json`` when it has one (the result file is
    written first, so it wins)."""
    return detail(batch, files=False)


def _file(batch_fd: int, folder, name: str):
    """A run's JSON file, None when the run or the file is not there."""
    if not isinstance(folder, str) or not RUN_FOLDER.fullmatch(folder):
        return None
    try:
        fd = _sub(batch_fd, folder)
    except StoreError:
        return None
    try:
        body = store.read_json(fd, name)
    finally:
        os.close(fd)
    return None if body is store.ABSENT else body


def detail(batch: str, *, files: bool = True) -> dict:
    """A batch with each run's ``run.json``, ``result.json``, ``rating.json`` and ``kept.json`` (None for one not
    written yet). Each result is read once: the run's state and what is answered come from the same read."""
    with _batch(batch) as fd:
        body = _meta(fd)
        for run in body["runs"]:
            result = _file(fd, run.get("folder"), RESULT)
            if isinstance(result, dict) and result.get("state") in ENDED:
                run["state"] = result["state"]
            if files:
                run["run"] = _file(fd, run.get("folder"), RUN)
                run["rating"] = _file(fd, run.get("folder"), RATING)
                run["kept"] = _file(fd, run.get("folder"), KEPT)
                run["result"] = result
    return body


def update(batch: str, change: Callable[[dict], None]) -> dict:
    """Read ``batch.json``, let ``change`` alter it, write it back: one step under the store's lock."""
    with store.locked(change=True), _batch(batch) as fd:
        body = store.read_json(fd, BATCH)
        if body is store.ABSENT:
            raise _unknown()
        body = _valid_batch(body)
        change(body)
        store.write_json(fd, BATCH, body)
    return body


def listing(most: int | None = MAX_BATCHES) -> list[dict]:
    """The batches' ``batch.json``, newest first (``most`` of them; all with None), with no run file read: a run's
    state here is the one the driver wrote as it ended (``detail`` reads the results). One that cannot be read is
    left out."""
    home = store.open_folder(create=False)
    if home is None:
        return []
    try:
        try:
            parent = _sub(home, BATCHES)
        except StoreError:
            return []
    finally:
        os.close(home)
    try:
        names = sorted((name for name in os.listdir(parent) if BATCH_ID.fullmatch(name)), reverse=True)
        found = []
        for name in names[:most]:
            with suppress(StoreError, OSError):
                fd = _sub(parent, name)
                try:
                    found.append(_meta(fd))
                finally:
                    os.close(fd)
    finally:
        os.close(parent)
    return found


def open_game(batch: str, folder: str) -> int | None:
    """A descriptor of a run's ``game/`` folder, reached from the store's own descriptor through no link. None when
    it is not there. The caller closes it."""
    try:
        with _run(batch, folder) as run:
            return _sub(run, GAME)
    except StoreError:
        return None


def open_game_file(batch: str, folder: str, *path: str) -> int | None:
    """A descriptor of one regular file of a run's game (``path`` under ``game/``), every folder on the way opened
    from the store's own descriptor without following a link, and the file under no other name (no hard link). None
    when it is not there or is anything else. The caller closes it."""
    try:
        with _run(batch, folder) as run:
            fd = os.dup(run)
        try:
            for name in (GAME, *path[:-1]):
                below = _sub(fd, name)
                os.close(fd)
                fd = below
            handle = os.open(path[-1], os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=fd)
        finally:
            os.close(fd)
    except (StoreError, OSError):
        return None
    info = os.fstat(handle)
    if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1:  # a hard link is another folder's file under this name
        os.close(handle)
        return None
    return handle


def write_export(batch: str, data: dict) -> Path:
    """Replace the batch's ``export.json`` under the store's lock, and say where it is."""
    with store.locked(change=True), _batch(batch) as fd:
        store.write_json(fd, EXPORT, data)
    return Path(os.path.realpath(store.folder())) / BATCHES / batch / EXPORT


def _note(batch: str, folder: str, name: str, data: dict | None) -> None:
    """Write one of the owner's notes on a run (None takes it away), under the store's lock. The run must be the
    batch's."""
    with store.locked(change=True), _batch(batch) as parent:
        if not any(run.get("folder") == folder for run in _meta(parent)["runs"]):
            raise _unknown()
        fd = _sub(parent, folder)
        try:
            if data is None:
                with suppress(FileNotFoundError):
                    os.unlink(name, dir_fd=fd)
            else:
                store.write_json(fd, name, {"version": VERSION, **data, "at": time.time()})
        finally:
            os.close(fd)


def rate(batch: str, folder: str, stars: int | None) -> None:
    """Keep the owner's rating of a run (None takes it away)."""
    _note(batch, folder, RATING, None if stars is None else {"stars": stars})


def note_kept(batch: str, folder: str, game: str) -> None:
    """Record that a run's game was copied into the user's games as the library's game ``game``."""
    _note(batch, folder, KEPT, {"game": game})


def write_run(batch: str, folder: str, name: str, data: dict) -> None:
    with _run(batch, folder, create=True) as fd:
        store.write_json(fd, name, data)


def read_run(batch: str, folder: str, name: str):
    """A run's JSON file, None when it is not there."""
    try:
        with _run(batch, folder) as fd:
            body = store.read_json(fd, name)
    except StoreError:
        return None
    return None if body is store.ABSENT else body


def write_prompt(batch: str, folder: str, text: str) -> None:
    with _run(batch, folder, create=True) as fd:
        handle = os.open(PROMPT, os.O_WRONLY | os.O_CREAT | os.O_TRUNC | os.O_NOFOLLOW, 0o600, dir_fd=fd)
        with os.fdopen(handle, "w", encoding="utf-8") as writer:
            writer.write(text)


def append_event(batch: str, folder: str, event: dict) -> None:
    """One line of ``events.jsonl``, written whole in one append."""
    line = (json.dumps(event, ensure_ascii=False, separators=(",", ":")) + "\n").encode("utf-8")
    if len(line) > MAX_EVENT_BYTES:
        return
    with _run(batch, folder) as fd:
        handle = os.open(EVENTS, os.O_WRONLY | os.O_CREAT | os.O_APPEND | os.O_NOFOLLOW, 0o600, dir_fd=fd)
        try:
            os.write(handle, line)
        finally:
            os.close(handle)


def events(batch: str, folder: str) -> list[dict]:
    """The lines of a run's ``events.jsonl`` that are whole."""
    try:
        with _run(batch, folder) as fd:
            handle = os.open(EVENTS, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=fd)
    except (StoreError, OSError):
        return []
    with os.fdopen(handle, "rb") as reader:
        if not stat.S_ISREG(os.fstat(reader.fileno()).st_mode):
            return []
        raw = reader.read(store.MAX_FILE_BYTES)
    found = []
    for line in raw.decode("utf-8", "replace").splitlines():
        with suppress(ValueError):
            event = json.loads(line)
            if isinstance(event, dict):
                found.append(event)
    return found


def mistake(event: dict) -> bool:
    """Whether a tool call of ``events.jsonl`` did not end well: every count of a run's mistakes reads it so."""
    return event.get("status") not in (None, "", "ok")


def tool_counts(batch: str, folder: str) -> tuple[dict[str, int], int]:
    """A run's tool calls so far, ``({tool: calls}, mistakes)``, from its ``events.jsonl``."""
    seen = events(batch, folder)
    tools = Counter(event["tool"] for event in seen if isinstance(event.get("tool"), str))
    return dict(tools), sum(1 for event in seen if mistake(event))


def game_path(batch: str, folder: str) -> Path:
    """Where a run's game is made (the engine makes the folder itself, under the run's existing one)."""
    return Path(os.path.realpath(store.folder())) / BATCHES / batch / folder / GAME


def unlinked(batch: str, folder: str) -> bool:
    """Whether a run's ``game/`` is reached through real folders only. A link at the batches' folder, the batch, the
    run or the game itself would make another folder (a library game, say) pass for the run's game."""
    path = Path(os.path.realpath(store.folder()))
    for name in (BATCHES, batch, folder, GAME):
        path = path / name
        try:
            info = path.lstat()
        except FileNotFoundError:
            return True  # nothing below a missing folder: the engine makes game/ itself
        except OSError:
            return False
        if not stat.S_ISDIR(info.st_mode):
            return False
    return True


def active() -> dict | None:
    """``{batch, sessions: {session id: run folder}}`` while a batch runs, else None."""
    home = store.open_folder(create=False)
    if home is None:
        return None
    try:
        body = store.read_json(home, ACTIVE)
    except StoreError:
        return None
    finally:
        os.close(home)
    if body is store.ABSENT or not store.versioned(body, VERSION) or not isinstance(body.get("sessions"), dict):
        return None
    return body


def set_active(batch: str, session: str | None = None, folder: str | None = None) -> None:
    """Name the batch that runs, and add one of its sessions."""
    with store.locked(change=True) as home:
        assert home is not None
        body = store.read_json(home, ACTIVE)
        sessions = body.get("sessions") if isinstance(body, dict) and body.get("batch") == batch else None
        sessions = dict(sessions) if isinstance(sessions, dict) else {}
        if session and folder:
            sessions[session] = folder
        store.write_json(home, ACTIVE, {"version": VERSION, "batch": batch, "sessions": sessions})


def hold_session(batch: str, session: str, folder: str) -> None:
    """Keep a chat under its run's rules after its batch has ended: its prompt was never confirmed gone at Hermes,
    so should it run late it still works on its run's game and nothing else. The newest ``MAX_HELD`` are kept."""
    with store.locked(change=True) as home:
        assert home is not None
        body = store.read_json(home, HELD)
        sessions = body.get("sessions") if isinstance(body, dict) and store.versioned(body, VERSION) else None
        sessions = dict(sessions) if isinstance(sessions, dict) else {}
        sessions.pop(session, None)
        sessions[session] = [batch, folder]
        kept = dict(list(sessions.items())[-MAX_HELD:])
        store.write_json(home, HELD, {"version": VERSION, "sessions": kept})


def held() -> dict:
    """``{session id: [batch, run folder]}`` of the chats ``hold_session`` keeps, and of those a factory reset kept."""
    home = store.open_folder(create=False)
    if home is None:
        return {}
    try:
        found: dict = {}
        for name in (RESET_HELD, HELD):
            try:
                body = store.read_json(home, name)
            except StoreError:
                continue
            if body is not store.ABSENT and store.versioned(body, VERSION) and isinstance(body.get("sessions"), dict):
                found.update(body["sessions"])
        return found
    finally:
        os.close(home)


def clear_active() -> None:
    with store.locked(change=True) as home:
        assert home is not None
        with suppress(FileNotFoundError):
            os.unlink(ACTIVE, dir_fd=home)
