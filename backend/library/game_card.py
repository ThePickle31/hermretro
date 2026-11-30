"""The game card: every game's ``game.json`` (title, tagline, description, about, genres, tags,
controls, license) and its ``cover.png`` (160x144 pixel art), at the root of the project folder.

The card is what the Games page shows for a game, and what ``chromatic_present_game`` requires before
it shows a game to the user. The project's own sources stay the game's truth; the card describes it.
Both files sit next to the ``.gbsproj`` and are not game sources (``games.sources_newer_than`` skips
them), so writing them never marks a built game as changed.

Unknown keys in ``game.json`` are kept, so later versions can add fields without losing anything.
"""

from __future__ import annotations

import fcntl
import functools
import json
import os
import re
import tempfile
import threading
import time
from contextlib import contextmanager
from pathlib import Path
from stat import S_ISREG

from . import categories, licence, shelf_reads
from .categories import GENRES as GENRES  # public: the tool's schema and the contract
from .categories import MAX_GENRES as MAX_GENRES  # public: the tool's schema
from .game_cover import COVER_FILE, COVER_HEIGHT, COVER_WIDTH, _copy_problem, _cover, check_cover
from .game_cover import copied_asset, cover_path
from .game_cover import MAX_COVER_COLOURS as MAX_COVER_COLOURS  # public to tools.py's schema text
from .game_cover import MAX_COVER_BYTES as MAX_COVER_BYTES  # public to tools.py's schema text
from .game_cover import MIN_COVER_COLOURS as MIN_COVER_COLOURS  # public to tools.py's schema text
from .game_cover import cover_data_url as cover_data_url  # public to the shelf
from .game_cover import cover_problem as cover_problem  # public: backend/library/README.md

CARD_FILE = "game.json"
CARD_FILES = frozenset({CARD_FILE, COVER_FILE})
# The game's own record folder (backend/library/layout.py), which also holds the lock every write to the folder's
# card and layout files takes.
RECORD_DIR = ".hermretro"
LOCK_FILE = "folder.lock"
VERSION = 1

MAX_CARD_BYTES = 64 * 1024

LIMITS = {
    "title": (1, 60),
    "tagline": (8, 90),
    "description": (40, 400),
    "about": (0, 4000),
}
MAX_TAGS = 12
MAX_TAG_CHARS = 24
MAX_CONTROLS = 12
MAX_BUTTON_CHARS = 20
MAX_CONTROL_CHARS = 60
TEXT_FIELDS = ("title", "tagline", "description", "about")
REQUIRED = ("title", "tagline", "description", "genres", "cover")
PLACEHOLDER = re.compile(r"\b(todo|tbd|tbc|lorem ipsum|placeholder|fill (this|me) in|coming soon)\b", re.I)


_held = threading.local()


@contextmanager
def folder_lock(root: Path):
    """Hold the game folder's lock: the gateway and the broker both write a game's card and layout files, and each
    write reads, merges and replaces. Taken again by the same thread, it is already held, also through the folder's
    new name after it was moved (the lock is its lock file, which moves with it: an installed game's update renames
    it)."""
    folder = Path(root) / RECORD_DIR
    folder.mkdir(exist_ok=True)
    held = _held.__dict__.setdefault("locks", set())
    with open(folder / LOCK_FILE, "a+") as handle:
        info = os.fstat(handle.fileno())
        key = (info.st_dev, info.st_ino)
        if key in held:
            yield
            return
        fcntl.flock(handle, fcntl.LOCK_EX)
        held.add(key)
        try:
            yield
        finally:
            held.discard(key)
            fcntl.flock(handle, fcntl.LOCK_UN)


def locked(function):
    """Run ``function(root, ...)`` holding ``folder_lock(root)``."""

    @functools.wraps(function)
    def run(root, *args, **kwargs):
        with folder_lock(root):
            return function(root, *args, **kwargs)

    return run


def card_path(root: Path) -> Path:
    return Path(root) / CARD_FILE


# -- reading and writing ---------------------------------------------------------------


def load(root: Path, *, required: bool = False) -> dict:
    """The card as stored, or an empty dict when absent or invalid. Required reads report I/O failures."""
    path = card_path(root)
    try:
        try:
            info = path.stat()
        except (FileNotFoundError, NotADirectoryError):
            return {}
        if not S_ISREG(info.st_mode) or info.st_size > MAX_CARD_BYTES:
            return {}
        data = json.loads(shelf_reads.read_text(path, info))
    except OSError:
        if required:
            raise
        return {}
    except (ValueError, RecursionError):
        return {}
    return data if isinstance(data, dict) else {}


def card_text(data: dict) -> str:
    """``game.json``'s text for ``data``, as every write of the card makes it."""
    return json.dumps(data, indent=2, ensure_ascii=False) + "\n"


def _write(root: Path, data: dict) -> None:
    path = card_path(root)
    text = card_text(data)
    handle, temporary = tempfile.mkstemp(prefix=".game-", suffix=".json", dir=str(path.parent))
    try:
        with os.fdopen(handle, "w", encoding="utf-8") as stream:
            stream.write(text)
        os.replace(temporary, path)
    except BaseException:
        try:
            os.unlink(temporary)
        except OSError:
            pass
        raise


@locked
def set_fields(root: Path, fields: dict) -> dict:
    """Merge ``fields`` into the stored card and write it, unchecked: the game layout's own fields (``id``,
    ``gameVersion``, ``rom``; ``backend/library/layout.py``), which ``update`` never takes."""
    data = {**load(root), **fields}
    _write(root, data)
    return data


@locked
def scaffold(root: Path, title: str, *, license: str | None = None) -> dict:
    """Write a starter card (the title and ``license`` when given, everything else empty) unless the game has one. A new
    game's card names ``licence.DEFAULT``; a card made for an older game names none, so its author still chooses."""
    root = Path(root)
    existing = load(root)
    if existing or card_path(root).exists():
        return existing
    data = {
        "version": VERSION,
        "title": (title or root.name).strip()[: LIMITS["title"][1]],
        "tagline": "",
        "description": "",
        "about": "",
        "genres": [],
        "tags": [],
        "controls": {},
        "cover": None,
        "createdAt": int(time.time()),
    }
    if license is not None:
        data["license"] = license
    _write(root, data)
    return data


# -- checking a card -----------------------------------------------------------------------


def _text_problem(field: str, value) -> str | None:
    if not isinstance(value, str):
        return f"{field} must be text."
    low, high = LIMITS[field]
    text = value.strip()
    if len(text) < low:
        return f"{field} is empty." if not text else f"{field} is too short (at least {low} characters)."
    if len(text) > high:
        return f"{field} is too long (at most {high} characters, it has {len(text)})."
    if text and PLACEHOLDER.search(text):
        return f"{field} still has placeholder text; write the real thing."
    return None


def _list_problem(field: str, value) -> str | None:
    if not isinstance(value, list) or not all(isinstance(item, str) for item in value):
        return f"{field} must be a list of text."
    if field == "genres":
        unknown = [item for item in value if item not in GENRES]
        if unknown:
            return f"Unknown genre {', '.join(unknown)}; choose from: {', '.join(GENRES)}."
        if len(value) > MAX_GENRES:
            return f"At most {MAX_GENRES} genres."
    else:
        if len(value) > MAX_TAGS:
            return f"At most {MAX_TAGS} tags."
        if any(not item.strip() or len(item.strip()) > MAX_TAG_CHARS for item in value):
            return f"Each tag is 1 to {MAX_TAG_CHARS} characters."
    return None


def _controls_problem(value) -> str | None:
    if not isinstance(value, dict) or not all(isinstance(k, str) and isinstance(v, str) for k, v in value.items()):
        return "controls must map a button to what it does, e.g. {\"A\": \"jump\"}."
    if len(value) > MAX_CONTROLS:
        return f"At most {MAX_CONTROLS} controls."
    if any(
        not k.strip() or not v.strip() or len(k) > MAX_BUTTON_CHARS or len(v) > MAX_CONTROL_CHARS
        for k, v in value.items()
    ):
        return (
            f"Each control is a button name (up to {MAX_BUTTON_CHARS} characters) and what it does "
            f"(up to {MAX_CONTROL_CHARS} characters)."
        )
    return None


def status(root: Path, data: dict | None = None, *, strict: bool = False, cover_candidate: bool | None = None) -> dict:
    """What the card still needs: ``{complete, missing: [field], problems: [text], cover}``. ``strict``
    (presenting) also refuses a cover copied unchanged from the game's assets."""
    root = Path(root)
    data = load(root) if data is None else data
    missing, problems = [], []
    for field in ("title", "tagline", "description"):
        problem = _text_problem(field, data.get(field, ""))
        if problem:
            missing.append(field)
            if data.get(field):
                problems.append(problem)
    genres = data.get("genres")
    if not categories.counts(genres):
        missing.append("genres")
        if genres:
            problems.append(_list_problem("genres", genres))
    cover = _cover(root, strict) if cover_candidate is None else {"ok": True} if cover_candidate else None
    if not cover or not cover["ok"]:
        missing.append("cover")
        if cover:
            problems.append(cover["problem"])
    return {"complete": not missing, "missing": missing, "problems": problems, "cover": cover}


def next_step(missing: list[str]) -> str:
    """What the agent should do about the missing fields, in one instruction."""
    if not missing:
        return "The game card is complete."
    words = [("cover (the PNG path)" if field == "cover" else field) for field in missing]
    draw = (
        f"Draw a {COVER_WIDTH}x{COVER_HEIGHT} pixel-art cover yourself in the game's own palette (its main "
        "character and title on a scene from the game; see hermretro:pixel-art, never Image Generation), "
        "then call"
        if "cover" in missing
        else "Call"
    )
    return f"{draw} chromatic_game_info with " + ", ".join(words) + "."


# -- updating ---------------------------------------------------------------------------


@locked
def update(
    root: Path,
    fields: dict,
    *,
    cover_source: str | None = None,
    build_sha: str | None = None,
    default_title: str | None = None,
    genres_from_user: bool | None = None,
) -> dict:
    """Check and store the given fields (all or nothing). ``{ok, problems?, code?, card, status, was_complete}``:
    ``was_complete`` is the strict completeness before this change, so ``result["status"]["complete"] and not
    result["was_complete"]`` is the moment the card became complete.

    ``genres_from_user`` True says the user named these ``genres``: the card keeps ``genresByUser``, and from then on
    ``genres`` change only with ``genres_from_user`` True again (``code`` ``GENRES_FROM_USER`` otherwise)."""
    root = Path(root)
    choice = categories.choice_problem(load(root), fields, genres_from_user)
    if choice:
        return {"ok": False, **choice}
    problems = []
    for field in TEXT_FIELDS:
        if field in fields:
            value = fields[field]
            problem = _text_problem(field, value) if not (field == "about" and value == "") else None
            if problem:
                problems.append(problem)
    for field in ("genres", "tags"):
        if field in fields:
            problem = _list_problem(field, fields[field])
            if problem:
                problems.append(problem)
    if "controls" in fields:
        problem = _controls_problem(fields["controls"])
        if problem:
            problems.append(problem)
    if "license" in fields and licence.problem(fields["license"]):
        problems.append(licence.problem(fields["license"]))
    cover, source = None, None
    if cover_source is not None:
        source = Path(str(cover_source).removeprefix("file://")).expanduser()
        if not source.is_absolute():
            source = root / source
        cover = check_cover(source)
        if not cover["ok"]:
            problems.append(cover["problem"])
        else:
            copied = copied_asset(root, source)
            if copied:
                problems.append(_copy_problem(copied))
    if problems:
        return {"ok": False, "problems": problems}
    try:  # a damaged old card or cover must never block the update that repairs it
        was_complete = status(root, load(root) or {}, strict=True)["complete"]
    except Exception:
        was_complete = False
    data = load(root) or {"version": VERSION, "createdAt": int(time.time())}
    data.setdefault("title", (default_title or root.name)[: LIMITS["title"][1]])
    for field in TEXT_FIELDS:
        if field in fields:
            data[field] = fields[field].strip()
    if "genres" in fields:
        data["genres"] = list(dict.fromkeys(fields["genres"]))
    if genres_from_user:
        data["genresByUser"] = True
    if "tags" in fields:
        data["tags"] = list(dict.fromkeys(tag.strip() for tag in fields["tags"]))
    if "controls" in fields:
        data["controls"] = {k.strip(): v.strip() for k, v in fields["controls"].items()}
    if "license" in fields:
        data["license"] = fields["license"]
    if cover is not None and source is not None:
        target = cover_path(root)
        if source.resolve() != target.resolve():
            handle, temporary = tempfile.mkstemp(prefix=".cover-", suffix=".png", dir=str(root))
            try:
                with os.fdopen(handle, "wb") as stream:
                    stream.write(source.read_bytes())
                os.replace(temporary, target)
            except BaseException:
                try:
                    os.unlink(temporary)
                except OSError:
                    pass
                raise
        data["cover"] = COVER_FILE
        data["coverSha256"] = cover["sha256"]
        data["coverForBuild"] = build_sha
    if not isinstance(data.get("version"), int) or data["version"] < VERSION:
        data["version"] = VERSION
    data["updatedAt"] = int(time.time())
    state = status(root, data, strict=True)
    _write(root, data)
    return {"ok": True, "card": data, "status": state, "was_complete": was_complete}


# -- for the desktop ---------------------------------------------------------------------


def public(root: Path, *, cover_candidate: bool | None = None) -> dict | None:
    """The card for the Games page, or None when the game has none."""
    data = load(root)
    if not data:
        return None
    state = status(root, data, cover_candidate=cover_candidate)

    def text(key: str) -> str:
        value = data.get(key)
        return value.strip() if isinstance(value, str) else ""

    def strings(key: str, limit: int) -> list[str]:
        values = data.get(key)
        return [value for value in values if isinstance(value, str)][:limit] if isinstance(values, list) else []

    return {
        "title": text("title") or None,
        "tagline": text("tagline") or None,
        "description": text("description") or None,
        "about": text("about") or None,
        "genres": strings("genres", MAX_GENRES),
        "genresByUser": data.get("genresByUser") is True,
        "tags": strings("tags", MAX_TAGS),
        "controls": {k: v for k, v in (data.get("controls") or {}).items() if isinstance(k, str) and isinstance(v, str)}
        if isinstance(data.get("controls"), dict)
        else {},
        "license": licence.chosen(data),
        "complete": state["complete"],
        "missing": state["missing"],
        "hasCover": bool(state["cover"] and state["cover"]["ok"]),
        "coverForBuild": data.get("coverForBuild") if isinstance(data.get("coverForBuild"), str) else None,
    }
