"""The benchmark's saved prompts, saved lineups and remembered setup: JSON files in ``<hermretro home>/benchmark/``, which
plugin updates, Hermes updates and gateway restarts leave alone. Standard library only.

The folder is opened once and every read, temporary and replace goes through that descriptor, never following a link.
A change holds the folder's exclusive lock from its read to its write; the combined read holds a shared one. A file
this version cannot use is refused and never rewritten, so a downgrade or a hand edit costs no prompts.
"""

from __future__ import annotations

import fcntl
import hashlib
import json
import os
import re
import secrets
import socket
import stat
import time
from collections.abc import Iterator
from contextlib import contextmanager, suppress
from pathlib import Path

from ..system import paths

PROMPTS = "prompts.json"
LINEUPS = "lineups.json"
SETUP = "last-setup.json"
GENERATION = "generation.json"  # which store this is since its last factory reset (renew)
# Each file's version, raised whenever its shape gains or changes a key: a reader takes every version up to its own
# (filling what an older one lacks) and refuses a newer one without writing.
PROMPTS_VERSION = 1
LINEUPS_VERSION = 1
SETUP_VERSION = 2  # 2: the chosen models and the effort
MAX_NAME = 80
MAX_TEXT = 8_000
MAX_PROMPTS = 100
MAX_LINEUPS = 50
MAX_MODELS = 24  # in the setup, and in one lineup
MAX_PROVIDER = 100
MAX_MODEL = 200
# The effort a batch asks for: the levels the Build page offers (page/pages/build/composer/model-names.js).
EFFORTS = ("none", "minimal", "low", "medium", "high", "xhigh", "max")
DEFAULT_EFFORT = "high"
# The catalog's unnamed endpoint: its slug does not say which endpoint a later run would reach, so it is never kept.
UNNAMED_PROVIDER = "custom"
MAX_FILE_BYTES = 8 * 1024 * 1024
BATCH_ID = re.compile(r"\d{4}-\d\d-\d\d_\d\d-\d\d-\d\d(_\d{1,3})?")
TEMPORARY = ".benchmark-"
ID = re.compile(r"[0-9a-f]{16}")
_FOLDER_FLAGS = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
ABSENT = object()  # a file that is not there (its JSON may itself be null, which is no usable shape)


class StoreError(ValueError):
    """A request the store refuses; ``code`` is what the RPC answers."""

    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


def unavailable() -> StoreError:
    return StoreError("STATE_UNAVAILABLE", "The benchmark's saved prompts could not be read.")


def folder() -> Path:
    return paths.benchmark_dir()


def place_id() -> str:
    """Where this store is: this machine, this user, this folder. What a run's kept copy in the library names its
    run by, whatever was reset since."""
    identity = f"{socket.gethostname()}\0{os.getuid()}\0{folder().resolve()}"
    return hashlib.sha256(identity.encode("utf-8", "surrogatepass")).hexdigest()[:16]


def store_id(fd: int | None = None) -> str:
    """Which store this is: its place, and since which factory reset (the place alone for one never reset). A change
    names the store it was read from, so a draft read from one Hermes, or from before a reset, is never saved into
    another. ``fd``: the folder a caller holds locked, so the id is the one its read or change is made under."""
    if fd is not None:
        return _reset_id(fd)
    try:
        fd = open_folder(create=False)
    except StoreError:
        return place_id()
    if fd is None:
        return place_id()
    try:
        return _reset_id(fd)
    finally:
        os.close(fd)


def _reset_id(fd: int) -> str:
    try:
        body = read_json(fd, GENERATION)
    except StoreError:
        body = None
    token = body.get("id") if isinstance(body, dict) else None
    if not isinstance(token, str):
        return place_id()
    return hashlib.sha256(f"{place_id()}\0{token}".encode()).hexdigest()[:16]


def renew(fd: int) -> None:
    """Make this another store from here on (the factory reset; the caller holds the exclusive lock)."""
    write_json(fd, GENERATION, {"id": secrets.token_hex(8)})


def open_folder(create: bool) -> int | None:
    """The folder's descriptor, None when it is not there and ``create`` is false. It must be a real folder of this
    user's."""
    place = folder()
    try:
        try:
            fd = os.open(place, _FOLDER_FLAGS)
        except FileNotFoundError:
            if not create:
                return None
            place.parent.mkdir(parents=True, exist_ok=True)
            with suppress(FileExistsError):
                os.mkdir(place, 0o700)
            fd = os.open(place, _FOLDER_FLAGS)
    except OSError as error:  # a link or a file in its place
        raise unavailable() from error
    if os.fstat(fd).st_uid != os.geteuid():
        os.close(fd)
        raise unavailable()
    return fd


@contextmanager
def locked(*, change: bool) -> Iterator[int | None]:
    """The folder, locked for a change (made when missing) or for a read (None when missing: nothing is created)."""
    fd = open_folder(create=change)
    if fd is None:
        yield None
        return
    try:
        fcntl.flock(fd, fcntl.LOCK_EX if change else fcntl.LOCK_SH)
        yield fd
    finally:
        os.close(fd)


def read_json(fd: int, name: str):
    """A file's JSON, ``ABSENT`` when it is not there."""
    try:
        handle = os.open(name, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=fd)
    except FileNotFoundError:
        return ABSENT
    except OSError as error:
        raise unavailable() from error
    with os.fdopen(handle, "rb") as reader:
        info = os.fstat(reader.fileno())
        if not stat.S_ISREG(info.st_mode) or info.st_size > MAX_FILE_BYTES:
            raise unavailable()
        raw = reader.read(MAX_FILE_BYTES + 1)
    if len(raw) > MAX_FILE_BYTES:
        raise unavailable()
    try:
        return json.loads(raw.decode("utf-8"))
    except ValueError as error:
        raise unavailable() from error


def write_json(fd: int, name: str, data: dict, *, readable: bool = False) -> None:
    """Replace a file whole. The caller holds the exclusive lock, so a temporary found here is a crashed write's.
    ``readable``: refused (``STORE_FULL``) when ``read_json`` could not read it back."""
    for stray in os.listdir(fd):
        if stray.startswith(TEMPORARY):
            with suppress(OSError):
                os.unlink(stray, dir_fd=fd)
    text = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
    if readable and len(text.encode("utf-8")) > MAX_FILE_BYTES:
        raise StoreError("STORE_FULL", "The benchmark's store is full: that would make a record it cannot read.")
    temporary = TEMPORARY + secrets.token_hex(16)
    handle = os.open(temporary, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600, dir_fd=fd)
    try:
        with os.fdopen(handle, "w", encoding="utf-8") as writer:
            writer.write(text)
            writer.flush()
            os.fsync(writer.fileno())
        os.replace(temporary, name, src_dir_fd=fd, dst_dir_fd=fd)
    finally:
        with suppress(FileNotFoundError):
            os.unlink(temporary, dir_fd=fd)


def versioned(body, newest: int) -> bool:
    return isinstance(body, dict) and type(body.get("version")) is int and 1 <= body["version"] <= newest


def is_text(value, *, least: int, most: int) -> bool:
    if not isinstance(value, str) or not least <= len(value) <= most:
        return False
    try:
        value.encode("utf-8")
    except UnicodeEncodeError:  # a lone surrogate cannot be written
        return False
    return True


def is_name(value) -> bool:
    return is_text(value, least=1, most=MAX_NAME) and value == value.strip()


def is_models(value, *, least: int) -> bool:
    """A list of ``{provider, model}`` pairs as the catalog names them, each once."""
    if not isinstance(value, list) or not least <= len(value) <= MAX_MODELS:
        return False
    for pair in value:
        if not (
            isinstance(pair, dict)
            and is_text(pair.get("provider"), least=1, most=MAX_PROVIDER)
            and is_text(pair.get("model"), least=1, most=MAX_MODEL)
            and pair["provider"] != UNNAMED_PROVIDER
            and (pair["provider"] + pair["model"]).isprintable()
        ):
            return False
    return len({(pair["provider"], pair["model"]) for pair in value}) == len(value)


def pairs(value) -> list[dict]:
    return [{"provider": pair["provider"], "model": pair["model"]} for pair in value]


def _stored_prompts(body) -> list[dict]:
    """The prompts of a ``prompts.json`` body, checked whole; none for a file that is not there."""
    if body is ABSENT:
        return []
    prompts = body.get("prompts") if versioned(body, PROMPTS_VERSION) else None
    if not isinstance(prompts, list) or len(prompts) > MAX_PROMPTS:
        raise unavailable()
    for prompt in prompts:
        if not (
            isinstance(prompt, dict)
            and isinstance(prompt.get("id"), str)
            and ID.fullmatch(prompt["id"])
            and is_name(prompt.get("name"))
            and is_text(prompt.get("text"), least=1, most=MAX_TEXT)
            and type(prompt.get("updated")) in (int, float)
        ):
            raise unavailable()
    if len({prompt["id"] for prompt in prompts}) != len(prompts):
        raise unavailable()
    if len({prompt["name"].casefold() for prompt in prompts}) != len(prompts):
        raise unavailable()
    return [{key: prompt[key] for key in ("id", "name", "text", "updated")} for prompt in prompts]


def _stored_lineups(body) -> list[dict]:
    """The lineups of a ``lineups.json`` body, checked whole; none for a file that is not there."""
    if body is ABSENT:
        return []
    lineups = body.get("lineups") if versioned(body, LINEUPS_VERSION) else None
    if not isinstance(lineups, list) or len(lineups) > MAX_LINEUPS:
        raise unavailable()
    for lineup in lineups:
        if not (
            isinstance(lineup, dict)
            and isinstance(lineup.get("id"), str)
            and ID.fullmatch(lineup["id"])
            and is_name(lineup.get("name"))
            and is_models(lineup.get("models"), least=1)
            and type(lineup.get("updated")) in (int, float)
        ):
            raise unavailable()
    if len({lineup["id"] for lineup in lineups}) != len(lineups):
        raise unavailable()
    if len({lineup["name"].casefold() for lineup in lineups}) != len(lineups):
        raise unavailable()
    return [
        {"id": lineup["id"], "name": lineup["name"], "models": pairs(lineup["models"]), "updated": lineup["updated"]}
        for lineup in lineups
    ]


def _stored_setup(body, prompts: list[dict]) -> dict:
    """The setup of a ``last-setup.json`` body; a prompt that is gone is answered as none, its text kept. A version
    1 body (before the models) reads as no models and the default effort."""
    if body is ABSENT:
        return {"prompt": None, "text": "", "models": [], "effort": DEFAULT_EFFORT}
    if not versioned(body, SETUP_VERSION) or not is_text(body.get("text"), least=0, most=MAX_TEXT):
        raise unavailable()
    chosen = body.get("prompt")
    if chosen is not None and not (isinstance(chosen, str) and ID.fullmatch(chosen)):
        raise unavailable()
    models, effort = [], DEFAULT_EFFORT
    if body["version"] >= 2:
        models, effort = body.get("models"), body.get("effort")
        if not is_models(models, least=0) or effort not in EFFORTS:
            raise unavailable()
    known = any(prompt["id"] == chosen for prompt in prompts)
    return {"prompt": chosen if known else None, "text": body["text"], "models": pairs(models), "effort": effort}


def same_store(store, fd: int | None = None) -> None:
    """Refuse a request read from another store. Asked first without ``fd`` (a refusal makes no folder), and by a
    change again under its lock: a reset that came between is another store too."""
    if store != store_id(fd):
        raise StoreError("STORE_CHANGED", "The saved prompts were read from another Hermes. Read them again.")


def read() -> dict:
    """``store``, the saved ``prompts`` and ``lineups`` and the remembered ``setup``. Creates nothing. ``lineups``
    is None when its file cannot be used: the prompts and the setup are still answered."""
    with locked(change=False) as fd:
        prompts = [] if fd is None else _stored_prompts(read_json(fd, PROMPTS))
        setup = _stored_setup(ABSENT if fd is None else read_json(fd, SETUP), prompts)
        try:
            lineups = [] if fd is None else _stored_lineups(read_json(fd, LINEUPS))
        except StoreError:
            lineups = None
        identity = store_id(fd)
    return {"store": identity, "prompts": prompts, "lineups": lineups, "setup": setup}


def save_prompt(store, identifier, name, text) -> dict:
    """Add a prompt (``identifier`` None) or replace the one with that id. Answers the ``prompts`` and the saved
    one's ``prompt`` id."""
    same_store(store)
    name = name.strip() if isinstance(name, str) else name
    if not is_name(name):
        raise StoreError("INVALID", f"A prompt's name is 1 to {MAX_NAME} characters.")
    if not is_text(text, least=1, most=MAX_TEXT):
        raise StoreError("INVALID", f"A prompt is 1 to {MAX_TEXT:,} characters.")
    if identifier is not None and not (isinstance(identifier, str) and ID.fullmatch(identifier)):
        raise StoreError("INVALID", "That is not a saved prompt.")
    with locked(change=True) as fd:
        same_store(store, fd)
        prompts = _stored_prompts(read_json(fd, PROMPTS))
        if any(prompt["name"].casefold() == name.casefold() and prompt["id"] != identifier for prompt in prompts):
            raise StoreError("INVALID", f"Another prompt is already called {name}.")
        saved = {"id": identifier or secrets.token_hex(8), "name": name, "text": text, "updated": time.time()}
        if identifier is None:
            if len(prompts) >= MAX_PROMPTS:
                raise StoreError("INVALID", f"There are already {MAX_PROMPTS} saved prompts. Delete one first.")
            prompts.append(saved)
        else:
            places = [index for index, prompt in enumerate(prompts) if prompt["id"] == identifier]
            if not places:
                raise StoreError("NOT_FOUND", "That prompt was deleted.")
            prompts[places[0]] = saved
        write_json(fd, PROMPTS, {"version": PROMPTS_VERSION, "prompts": prompts})
    return {"prompts": prompts, "prompt": saved["id"]}


def delete_prompt(store, identifier) -> dict:
    """Remove a saved prompt; one already gone is no error. Answers the ``prompts``."""
    same_store(store)
    with locked(change=True) as fd:
        same_store(store, fd)
        prompts = _stored_prompts(read_json(fd, PROMPTS))
        kept = [prompt for prompt in prompts if prompt["id"] != identifier]
        if len(kept) != len(prompts):
            write_json(fd, PROMPTS, {"version": PROMPTS_VERSION, "prompts": kept})
    return {"prompts": kept}


def save_lineup(store, identifier, name, models) -> dict:
    """Add a lineup (``identifier`` None) or replace the one with that id. Answers the ``lineups`` and the saved
    one's ``lineup`` id."""
    same_store(store)
    name = name.strip() if isinstance(name, str) else name
    if not is_name(name):
        raise StoreError("INVALID", f"A lineup's name is 1 to {MAX_NAME} characters.")
    if not is_models(models, least=1):
        raise StoreError("INVALID", f"A lineup is 1 to {MAX_MODELS} models, each once.")
    if identifier is not None and not (isinstance(identifier, str) and ID.fullmatch(identifier)):
        raise StoreError("INVALID", "That is not a saved lineup.")
    with locked(change=True) as fd:
        same_store(store, fd)
        lineups = _stored_lineups(read_json(fd, LINEUPS))
        if any(lineup["name"].casefold() == name.casefold() and lineup["id"] != identifier for lineup in lineups):
            raise StoreError("INVALID", f"Another lineup is already called {name}.")
        saved = {
            "id": identifier or secrets.token_hex(8),
            "name": name,
            "models": pairs(models),
            "updated": time.time(),
        }
        if identifier is None:
            if len(lineups) >= MAX_LINEUPS:
                raise StoreError("INVALID", f"There are already {MAX_LINEUPS} saved lineups. Delete one first.")
            lineups.append(saved)
        else:
            places = [index for index, lineup in enumerate(lineups) if lineup["id"] == identifier]
            if not places:
                raise StoreError("NOT_FOUND", "That lineup was deleted.")
            lineups[places[0]] = saved
        write_json(fd, LINEUPS, {"version": LINEUPS_VERSION, "lineups": lineups})
    return {"lineups": lineups, "lineup": saved["id"]}


def delete_lineup(store, identifier) -> dict:
    """Remove a saved lineup; one already gone is no error. Answers the ``lineups``."""
    same_store(store)
    with locked(change=True) as fd:
        same_store(store, fd)
        lineups = _stored_lineups(read_json(fd, LINEUPS))
        kept = [lineup for lineup in lineups if lineup["id"] != identifier]
        if len(kept) != len(lineups):
            write_json(fd, LINEUPS, {"version": LINEUPS_VERSION, "lineups": kept})
    return {"lineups": kept}


def save_setup(store, changes) -> dict:
    """Change the groups of the setup that ``changes`` names and keep the others as the file holds them: ``prompt``
    with ``text`` (the chosen prompt, an id or None, and the text in the box), ``models``, ``effort``. A caller
    that does not know a group (an older page) leaves it alone. Answers the whole ``setup`` as now kept."""
    same_store(store)
    changes = changes if isinstance(changes, dict) else {}
    named = {key: changes[key] for key in ("prompt", "text", "models", "effort") if key in changes}
    if ("prompt" in named) != ("text" in named):
        raise StoreError("INVALID", "The prompt and its text are saved together.")
    if "text" in named:
        if not is_text(named["text"], least=0, most=MAX_TEXT):
            raise StoreError("INVALID", f"A prompt is at most {MAX_TEXT:,} characters.")
        if named["prompt"] is not None and not (isinstance(named["prompt"], str) and ID.fullmatch(named["prompt"])):
            raise StoreError("INVALID", "That is not a saved prompt.")
    if "models" in named:
        if not is_models(named["models"], least=0):
            raise StoreError("INVALID", f"A benchmark runs at most {MAX_MODELS} models, each once.")
        named["models"] = pairs(named["models"])
    if "effort" in named and named["effort"] not in EFFORTS:
        raise StoreError("INVALID", "That is not an effort level.")
    with locked(change=True) as fd:
        same_store(store, fd)
        prompts = _stored_prompts(read_json(fd, PROMPTS))
        held = _stored_setup(read_json(fd, SETUP), prompts)  # a file this version cannot use is never replaced
        setup = _stored_setup({"version": SETUP_VERSION, **held, **named}, prompts)
        write_json(fd, SETUP, {"version": SETUP_VERSION, **setup})
    return {"setup": setup}
