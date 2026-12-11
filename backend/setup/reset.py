"""The studio chats are deleted with Hermes's own `hermes sessions delete`; the studio profile is Hermes's, so the page
deletes it through Hermes itself. The caller holds the broker stopped (`broker_stop.broker_stopped`) for every part but
the settings, so nothing runs from the folders meanwhile.

``data`` is this profile's plugin data folder (``host._data_dir()``: build history, kept image versions, saved
frames), ``homes`` the profile folders whose hermretro settings go back to their defaults."""

from __future__ import annotations

import os
import sqlite3
from contextlib import closing, suppress
from pathlib import Path

from .. import benchmark
from ..hermes import api as hermes_api
from ..library import UPDATE_FILES, Registry, SwapError, changes_paused, clear_install_reviews, install_review_bytes
from ..player import DEMO_ID, captures_paused
from ..system import paths
from ..system.capture_staging import cancel_copies, directory_identity
from . import downloads, studio_profile, trees

# `links` is no choice of its own: after the studio profile (and its chats) is deleted, the games let go of them.
PARTS = ("games", "benchmark", "history", "chats", "settings", "toolchain", "logs", "links")

# What a game's folder keeps besides its source: everything an emulator or device capture wrote.
CAPTURES = "captures"
# The broker's own logs in its run folder (its socket, token and lock stay).
LOGS = ("broker.stderr.log", "broker.stderr.log.1", "trace.jsonl", "trace.jsonl.1")
# What the library folder holds of the games (a folder the user configured may hold more): the thumbnails, the
# battery saves and the update cache, and the registry, which keeps the kinds of the studio's chats (`_forget_games`;
# its lock stays, since a chat's turn may hold it). Its captures/ (the demo cartridge's) belong to Logs & captures.
LIBRARY = ("thumbs", "saves", *UPDATE_FILES)
# Where Hermes keeps the plugin's settings: `settings`, and `config` (the older place it still reads a setting from).
SETTINGS_KEYS = ("settings", "config")


def _bytes(*places: Path) -> int:
    return sum(trees.folder_bytes(place) for place in places if place.exists() or place.is_symlink())


def _remove(place: Path) -> None:
    """Delete a file, a link (never followed) or a folder tree; nothing when it is not there. What cannot be deleted
    stays, and the caller says so."""
    try:
        if place.is_symlink() or place.is_file():
            place.unlink(missing_ok=True)
        elif place.is_dir():
            trees.remove_tree(place)
    except OSError:
        pass


def _real_folder(folder: Path) -> Path | None:
    """``folder`` when it is a folder of its own; None when a link stands in for it (never followed)."""
    return None if folder.is_symlink() else folder


def _children(folder: Path) -> list[Path]:
    return list(folder.iterdir()) if folder.is_dir() and not folder.is_symlink() else []


def _in_library(*names: str) -> list[Path]:
    library = _real_folder(paths.library_dir())
    return [library / name for name in names] if library else []


class Refused(Exception):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


def _game_roots(strict: bool = False) -> list[Path]:
    """The library's games' folders. Only from the library's own file: a library folder or ``games.json`` that is a
    link (someone else's library) lists none. Unreadable, it lists none, or with ``strict`` raises Refused."""
    library = _real_folder(paths.library_dir())
    try:
        if library is None or (library / "games.json").is_symlink():
            raise ValueError("the library is a link to another")
        games = Registry(library).load()["games"]
    except Exception as error:  # an unreadable library has no games to list
        if strict:
            raise Refused("LIBRARY_UNREADABLE", f"The game library could not be read ({error}).") from error
        return []
    return [
        Path(entry["projectRoot"])
        for entry in games.values()
        if isinstance(entry, dict) and isinstance(entry.get("projectRoot"), str)
    ]


def _own_games(strict: bool = False) -> list[Path]:
    """The library's games in hermretro's games folder: the ones a reset deletes, with their captures (a game opened
    from a folder of the user's own leaves the library, never the disk). Only a folder recorded at its real path: one
    a link now stands in for is left alone."""
    if _real_folder(paths.games_dir()) is None:
        return []
    games = paths.games_dir().resolve()
    return [
        root for root in _game_roots(strict) if root.resolve() == root and root.is_relative_to(games) and root != games
    ]


def _log_files() -> list[Path]:
    run = paths.default_runtime_dir()
    return [run / name for name in LOGS]


def _capture_folders(data: Path) -> list[Path]:
    # The library's captures/ holds the demo cartridge's (player.demo_captures_root), and only that folder is ours.
    demo = [folder / DEMO_ID for folder in _in_library(CAPTURES) if _real_folder(folder)]
    return [data / "frames", *demo, *(root / CAPTURES for root in _own_games())]


def _cancel_log_copies(place: Path) -> None:
    library = paths.library_dir()
    if place != library / CAPTURES / DEMO_ID:
        cancel_copies(place)
        return
    # Keep the configured path for removal. Resolve its parent only for receipt cleanup once the demo is reachable.
    parent = directory_identity(place.parent)
    if parent is not None and directory_identity(place) is not None:
        canonical = Path(os.path.realpath(library.parent, strict=True)) / library.name
        cancel_copies(canonical / CAPTURES / DEMO_ID, root_identity=parent)


def _chat_ids() -> list[str]:
    """The studio profile's chats (a chat's delegates go with it), read-only from its session database; none when
    there is no studio profile. Raises sqlite3.Error when the database cannot be read, or is a link (another
    profile's store: never its chats)."""
    database = studio_profile.studio_dir() / "state.db"
    if database.is_symlink():
        raise sqlite3.DatabaseError("its session database is a link to another")
    if not database.is_file():
        return []
    with closing(sqlite3.connect(database.as_uri() + "?mode=ro", uri=True, timeout=1.0)) as db:
        return [row[0] for row in db.execute("SELECT id FROM sessions WHERE parent_session_id IS NULL")]


def _chat_count() -> int:
    """The studio chats as Hermes lists them: each conversation and each fork of one (marked `_branched_from`), never
    a delegate or a compacted conversation's next part. Raises sqlite3.Error as _chat_ids does."""
    database = studio_profile.studio_dir() / "state.db"
    if database.is_symlink():
        raise sqlite3.DatabaseError("its session database is a link to another")
    if not database.is_file():
        return 0
    with closing(sqlite3.connect(database.as_uri() + "?mode=ro", uri=True, timeout=1.0)) as db:
        query = "SELECT COUNT(*) FROM sessions WHERE parent_session_id IS NULL OR model_config LIKE '%_branched_from%'"
        return db.execute(query).fetchone()[0]


def _forget_chats(kept: set[str] | None = None) -> None:
    """No game points at a chat that is gone (Open its chat, the Build page's conversation); `kept`: the sessions still
    there. Only in the library's own file, never one a link stands in for."""
    if _in_library("games.json") and not (paths.library_dir() / "games.json").is_symlink():
        Registry(paths.library_dir()).forget_chats(kept)


def _registry_bytes() -> int:
    """What deleting Games frees from the library's registry (``_forget_games``)."""
    for place in _in_library("games.json"):
        if place.is_symlink():
            return _bytes(place)
        if place.exists():
            return Registry(paths.library_dir()).games_bytes()
    return 0


def _forget_games() -> int:
    """The library's own registry lets go of the games; one a link stands in for goes, never followed. Returns the
    bytes that freed; raises OSError when it could not be deleted or rewritten."""
    for place in _in_library("games.json"):
        if place.is_symlink():
            size = _bytes(place)
            place.unlink()
            return size
        if place.exists():
            return Registry(paths.library_dir()).forget_games()
    return 0


def _session_ids() -> set[str]:
    """Every session still in the studio's database (a chat, its delegates and its forks)."""
    database = studio_profile.studio_dir() / "state.db"
    if database.is_symlink() or not database.is_file():
        return set()
    with closing(sqlite3.connect(database.as_uri() + "?mode=ro", uri=True, timeout=1.0)) as db:
        return {row[0] for row in db.execute("SELECT id FROM sessions")}


def _delete_chats() -> dict:
    """Delete every studio chat the way ``hermes sessions delete`` does (its transcripts and media with it). Only in
    the profile this plugin made: a profile of the user's own with the same name is never touched."""
    if not studio_profile.studio_is_ours():
        return {
            "ok": False,
            "code": "NOT_OURS",
            "error": "The hermretro profile is not one hermretro made.",
        }
    try:
        last = None
        deleted, previous = 0, None
        # In rounds: a deleted chat's forks become chats of their own, deleted in the next one, until a round changes
        # nothing.
        while True:
            ids = _chat_ids()
            if not ids or ids == previous:
                break
            previous = ids
            for session in ids:
                try:
                    studio_profile.run_hermes(
                        studio_profile.studio_dir(),
                        "sessions",
                        "delete",
                        session,
                        "--yes",
                    )
                    deleted += 1
                except studio_profile.StudioProfileError as error:
                    last = str(error)
        left = _chat_count()
        # The games let go of the chats that went, whether or not every one could.
        _forget_chats(_session_ids())
    except sqlite3.Error as error:
        return {
            "ok": False,
            "code": "CHATS_UNREADABLE",
            "error": f"The studio chats could not be read ({error}).",
        }
    if left:
        return {
            "ok": False,
            "code": "CHATS_LEFT",
            "error": f"{left} studio chats could not be deleted ({last}).",
            "partly": deleted > 0,
        }
    return {"ok": True, "removed_bytes": 0}


def _profile_holds_data() -> bool:
    """Whether deleting the studio profile would take more than it says: hermretro's own folders or a library game
    configured or made inside it (its workspace, say)."""
    studio = studio_profile.studio_dir().resolve()
    folders = (
        paths.hermretro_home(),
        paths.games_dir(),
        paths.library_dir(),
        paths.DEPS_ROOT,
        paths.setup_root(),
        *_game_roots(),
    )
    return any(folder.resolve().is_relative_to(studio) for folder in folders)


def plan(data: Path) -> dict:
    """``custom`` when the toolchain is in a folder the user configured, which the reset leaves alone."""
    try:
        chats = _chat_count() if studio_profile.studio_is_ours() else 0
    except sqlite3.Error:
        chats = None
    custom = bool(os.environ.get("HERMRETRO_DEPS_ROOT") or os.environ.get("GB_STUDIO_SETUP_ROOT"))
    return {
        "ok": True,
        "parts": {
            "games": {
                "bytes": _bytes(*_places("games", data)) + _registry_bytes() + install_review_bytes(),
                "count": len(_game_roots()),
            },
            # The Benchmark page's saved prompts and lineups and every batch with its games (zero when never used).
            "benchmark": {"bytes": _bytes(*_places("benchmark", data))},
            "history": {"bytes": _bytes(*_places("history", data))},
            "chats": {"count": chats},
            # Whether the hermretro profile is the one this plugin made: only then may its chats or itself go. `holds`:
            # hermretro's own folders are inside it (configured there), so deleting it would take them too.
            "profile": {
                "ours": studio_profile.studio_is_ours(),
                "holds": _profile_holds_data(),
            },
            "settings": {},
            "toolchain": {
                "bytes": 0 if custom else _bytes(paths.DEPS_ROOT),
                "custom": custom,
            },
            "logs": {"bytes": _bytes(*_places("logs", data))},
        },
    }


def refusal(part: str) -> dict | None:
    """Why ``part`` cannot go as things stand, asked before the broker is stopped: a batch that runs keeps its
    workers. ``clear`` holds the batches itself, so one that starts after this is refused there."""
    refused = benchmark.reset_refusal() if part == "benchmark" else None  # any other name has none
    return {"ok": False, "code": refused.code, "error": str(refused)} if refused else None


def _stages(part: str, data: Path) -> list[list[Path]] | None:
    """What deleting ``part`` removes, in stages: a stage goes only once the one before it is gone entirely, so the
    library (which lists the games) outlives any game folder that could not be deleted. None for a part there is not."""
    if part == "history":
        # Every kept version: of builds (snapshots) and of the games' images. Both live in this profile's plugin data,
        # so deleting the studio profile takes them too.
        return [[data / "snapshots", data / "asset-versions", data / "asset-version-locks"]]
    if part == "logs":
        return [[*_log_files(), *_capture_folders(data)]]
    if part == "benchmark":
        return [benchmark.reset_places()]  # its chats are the studio's: they go with the chats
    if part == "games":
        games = _real_folder(paths.games_dir())
        # A games folder the user configured holds more than hermretro's games: only those leave it.
        if games is None:
            own = []
        elif os.environ.get("HERMRETRO_GAMES_DIR") is None:
            own = _children(games)
        else:
            own = [*_own_games(strict=True), games / ".hermretro-installs"]
        return [own, _in_library(*LIBRARY)]
    return None


def _places(part: str, data: Path) -> list[Path]:
    """Every place of every stage, for the plan's sizes (none when the part would be refused)."""
    try:
        return [place for stage in _stages(part, data) or [] for place in stage]
    except Refused:
        return []


def clear(part: str, data: Path, homes: list[Path]) -> dict:
    """Delete one part. Answers ``{ok: true, removed_bytes}``; the toolchain answers as Setup's removal does."""
    if part == "toolchain":
        removed = downloads.remove_downloads()
        return {
            **removed,
            "partly": not removed.get("ok") and removed.get("removed_bytes", 0) > 0,
        }
    if part == "chats":
        return _delete_chats()
    if part == "links":
        _forget_chats()
        return {"ok": True, "removed_bytes": 0}
    if part == "settings":
        linked, cleared = [], False
        for home in homes:
            entry = ((hermes_api.read_profile_config(home).get("plugins") or {}).get("entries") or {}).get(
                paths.PLUGIN_ID
            )
            # Never through a link: Hermes would write its target, maybe another profile's config. Said, since the
            # settings there stay as they are.
            if (home / "config.yaml").is_symlink():
                if isinstance(entry, dict) and any(entry.get(key) for key in SETTINGS_KEYS):
                    linked.append(home.name)
                continue
            for key in SETTINGS_KEYS:
                if isinstance(entry, dict) and entry.get(key):
                    hermes_api.write_profile_config_key(home, f"plugins.entries.{paths.PLUGIN_ID}.{key}", {})
                    cleared = True
        if linked:
            return {
                "ok": False,
                "code": "CONFIG_LINKED",
                "error": f"The {', '.join(linked)} profile's config.yaml is a link, so its hermretro settings were left.",
                "removed_bytes": 0,
                "partly": cleared,
            }
        return {"ok": True, "removed_bytes": 0}
    if part == "games":
        # No install, update, go back, publish or update check runs while the games go, and none starts.
        try:
            with changes_paused():
                with captures_paused(saves=True):
                    result = _clear_stages(part, data)
                if not result["ok"]:
                    return result
                removed = result["removed_bytes"]
                try:
                    removed += _forget_games()
                except OSError:
                    return _partly_removed(_in_library("games.json"), removed, partly=removed > 0)
                reviewed_bytes, left = clear_install_reviews()
                removed += reviewed_bytes
                return (
                    _partly_removed(left, removed, partly=removed > 0) if left else {**result, "removed_bytes": removed}
                )
        except SwapError as busy:
            return {"ok": False, "code": busy.code, "error": busy.message}
    if part == "logs":
        with captures_paused():
            return _clear_stages(part, data)
    if part == "benchmark":
        try:
            # Never under a batch that runs, and none starts meanwhile. What stays is the benchmark's to say.
            with benchmark.batches_paused() as places:
                return _remove_stages(part, [places])
        except benchmark.StoreError as refused:
            return {"ok": False, "code": refused.code, "error": str(refused)}
    return _clear_stages(part, data)


def _clear_stages(part: str, data: Path) -> dict:
    try:
        stages = _stages(part, data)
    except Refused as refused:
        return {"ok": False, "code": refused.code, "error": str(refused)}
    if stages is None:
        return {
            "ok": False,
            "code": "UNKNOWN_PART",
            "error": f"There is no part {part!r} to reset.",
        }
    return _remove_stages(part, stages)


def _remove_stages(part: str, stages: list[list[Path]]) -> dict:
    removed = 0
    for stage in stages:
        before = _bytes(*stage)
        for place in stage:
            # Keep going if a copy cannot be cancelled. Removal below accounts for what remains.
            with suppress(OSError):
                if part == "logs":
                    _cancel_log_copies(place)
                elif part == "games" and stage is stages[0]:
                    cancel_copies(place / CAPTURES)
            _remove(place)
        # A file the system refused to delete (read-only, in use) is said, never counted as gone.
        left = [place for place in stage if place.exists() or place.is_symlink()]
        removed += before - _bytes(*left)
        if left:
            return _partly_removed(left, removed, partly=removed > 0 or len(left) < len(stage))
    return {"ok": True, "removed_bytes": removed}


def _partly_removed(left: list[Path], removed: int, *, partly: bool) -> dict:
    return {
        "ok": False,
        "code": "PARTLY_REMOVED",
        "error": f"{len(left)} of its files or folders could not be deleted, such as {left[0]}.",
        "removed_bytes": removed,
        "partly": partly,
    }
