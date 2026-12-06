"""What the Benchmark page reads of a batch: each run's numbers, whether its game can be played, its cover, and its
game in the player. Nothing here writes. A game's files are reached from the store's own descriptor down, through no link
(``batches.open_game_file``): what a model left in its folder never points a read elsewhere."""

from __future__ import annotations

import os
from collections.abc import Callable
from pathlib import Path

from .. import library, player
from ..system import paths
from . import batches, removal, store

BUILD_TOOL = "chromatic_rom_build"
# The two names a game's ROM has (the project's colour mode picks one), and the smallest cartridge there is.
ROMS = ("game.gbc", "game.gb")
MIN_ROM_BYTES = 32 * 1024


STARS = range(1, 6)


def stars(rating) -> int | None:
    """The stars a ``rating.json`` holds, None when it holds none this code knows."""
    value = rating.get("stars") if isinstance(rating, dict) else None
    return value if type(value) is int and value in STARS else None


def _origin(batch: str, folder: str) -> dict:
    """What a run's kept copy is named by in the library: this store's place, the batch and the run."""
    return {"benchmark": store.place_id(), "batch": batch, "run": folder}


def _kept(record, registry, origin: dict) -> bool:
    """Whether the game a ``kept.json`` names is still this run's copy among the user's games. The library's id is
    its folder's, and another game may since have taken a deleted copy's folder: the game there must say it was kept
    from this run."""
    game = record.get("game") if isinstance(record, dict) else None
    entry = registry.get(game) if isinstance(game, str) else None
    return bool(entry) and library.kept_from(Path(entry["projectRoot"])) == origin


def rate(batch: str, folder: str, value) -> dict:
    """Keep ``value`` (one to five stars, or None for none) as the owner's rating of a run."""
    if value is not None and (type(value) is not int or value not in STARS):
        raise store.StoreError("INVALID_ARGUMENTS", "A rating is one to five stars.")
    batches.rate(batch, folder, value)
    return {"rating": value}


def _bytes(batch: str, folder: str, *path: str, most: int) -> bytes | None:
    handle = batches.open_game_file(batch, folder, *path)
    if handle is None:
        return None
    with os.fdopen(handle, "rb") as reader:
        data = reader.read(most + 1)
    return data if len(data) <= most else None


def rom_name(result) -> str | None:
    """Which of the two ROM names the runner recorded for a run, None when it recorded none."""
    game = result.get("game") if isinstance(result, dict) else None
    recorded = game.get("rom") if isinstance(game, dict) else None
    name = os.path.basename(recorded) if isinstance(recorded, str) else None
    return name if name in ROMS else None


def _unsettled() -> set[tuple[str, str]]:
    """The (batch, run folder) pairs whose chat Hermes runs or might still run: the running batch's, and those kept
    because their prompt was never proven gone."""
    active = batches.active()
    found = {(active["batch"], folder) for folder in active["sessions"].values()} if active else set()
    return found | {tuple(pair) for pair in batches.held().values() if isinstance(pair, list) and len(pair) == 2}


def settled(batch: str, folder: str, result, unsettled: set | None = None) -> bool:
    """Whether a run's output can no longer change: its result says it ended and no chat of it is running or held."""
    ended = isinstance(result, dict) and result.get("state") in batches.ENDED
    return ended and (batch, folder) not in (_unsettled() if unsettled is None else unsettled)


def rom(batch: str, folder: str, result) -> bytes | None:
    """A settled run's ROM, read once: the file the runner recorded, a cartridge's size. None when there is none."""
    name = rom_name(result)
    if name is None or not settled(batch, folder, result):
        return None
    data = _bytes(batch, folder, "build", name, most=library.MAX_ROM_BYTES)
    return data if data is not None and len(data) >= MIN_ROM_BYTES else None


def _playable(batch: str, folder: str, result, unsettled: set) -> bool:
    """``rom`` without reading it: this is asked every two seconds while a batch runs."""
    name = rom_name(result)
    if name is None or not settled(batch, folder, result, unsettled):
        return False
    handle = batches.open_game_file(batch, folder, "build", name)
    if handle is None:
        return False
    try:
        return MIN_ROM_BYTES <= os.fstat(handle).st_size <= library.MAX_ROM_BYTES
    finally:
        os.close(handle)


def _counted(numbers: dict) -> dict:
    """A run's numbers with ``builds`` (its ``chromatic_rom_build`` calls) and ``tool_calls`` (all of them) counted."""
    tools = numbers.get("tools") if isinstance(numbers.get("tools"), dict) else {}
    builds = tools.get(BUILD_TOOL, 0)
    return {
        **numbers,
        "builds": builds if type(builds) is int else 0,
        "tool_calls": sum(count for count in tools.values() if type(count) is int),
    }


def _live(batch: str, folder: str, session: str, usage: Callable[[str], dict | None]) -> dict:
    """A running run's numbers so far, in its result's shape: tokens, model calls and cost as Hermes has kept them for
    its chat (None when Hermes could not say), its tool calls from ``events.jsonl``."""
    spent = usage(session) or {}
    tools, mistakes = batches.tool_counts(batch, folder)
    return _counted(
        {
            "tokens": spent.get("tokens"),
            "calls": spent.get("calls"),
            "cost": spent.get("cost"),
            "tools": tools,
            "tool_errors": mistakes,
        }
    )


def view(batch: str, usage: Callable[[str], dict | None] | None = None) -> dict:
    """A batch as the page shows it: each run with ``started``, its ``result`` (without the folders it names, with
    ``builds`` and ``tool_calls`` counted), ``game: {title, made, playable}`` (``made`` when the runner recorded a ROM
    as the run ended, ``playable`` when that ROM can be played now), ``rating`` (the owner's stars, or None),
    ``kept`` (whether a copy of its game is among the user's games), ``chat`` (its Hermes session once the run is
    settled, for opening it: until then the chat is the run's alone), ``watch`` (that session whenever the run has
    one, for reading its messages only) and ``live`` (while it runs and ``usage`` is given: its numbers so far, from
    ``usage(session)`` and its tool calls)."""
    body = batches.detail(batch)
    unsettled = _unsettled()
    registry = library.Registry(paths.library_dir())
    for run in body["runs"]:
        record, result = run.pop("run"), run["result"]
        run["started"] = record.get("started") if isinstance(record, dict) else None
        run["rating"] = stars(run.pop("rating"))
        run["kept"] = _kept(run.pop("kept"), registry, _origin(body["id"], run["folder"]))
        session = record.get("session") if isinstance(record, dict) else None
        run["chat"] = (
            session if isinstance(session, str) and settled(body["id"], run["folder"], result, unsettled) else None
        )
        run["watch"] = session if isinstance(session, str) else None
        running = run["state"] == "running" and result is None and run["watch"] and usage
        run["live"] = _live(body["id"], run["folder"], session, usage) if running else None
        game = result.get("game") if isinstance(result, dict) else None
        run["game"] = {
            "title": game.get("title") if isinstance(game, dict) else None,
            "made": rom_name(result) is not None,
            "playable": _playable(body["id"], run["folder"], result, unsettled),
        }
        if isinstance(result, dict):
            run["result"] = _counted({key: value for key, value in result.items() if key != "game"})
    return body


def cover(batch: str, folder: str) -> str | None:
    """A run's ``cover.png`` as a data URL, None unless it is a cover the shelf would show (the library's own check,
    on the bytes answered)."""
    data = _bytes(batch, folder, library.COVER_FILE, most=library.MAX_COVER_BYTES)
    return library.cover_image(data) if data is not None else None


def play(batch: str, folder: str) -> dict:
    """``{url, romSha256, title}``: a player frame for a settled run's game. Its ROM is read once here and played from
    the player server's memory (``player.guest_url``): the library never learns of it, and nothing of the batch is
    read again. Raises ``StoreError`` ``NO_GAME`` when the run has no game that can be played now."""
    run = next((run for run in batches.detail(batch)["runs"] if run["folder"] == folder), None)
    if run is None:
        raise store.StoreError("BATCH_UNKNOWN", "That benchmark run is not here.")
    result = run["result"]
    data = rom(batch, folder, result)
    if data is None:
        raise store.StoreError("NO_GAME", "This run has no game to play.")
    title = result["game"].get("title")
    title = title if isinstance(title, str) else None
    try:
        frame = player.guest_url(data, rom_name(result) == ROMS[0], title or "")
    except player.PlayerError as error:
        raise store.StoreError("NO_GAME", str(error)) from error
    return {**frame, "title": title}


def keep(batch: str, folder: str) -> dict:
    """Copy a settled run's game into the user's games (``library.keep_project``) and answer ``{game}``, its id
    there. The run keeps its own copy. A keep whose note could not be written is finished by asking again: the copy
    the library already made of this run is noted. Raises ``StoreError``: ``NO_GAME`` when there is nothing to keep now, else the
    library's own refusal."""
    with removal.keeping(batch):  # the batch is not deleted while its game is copied and noted
        return _keep(batch, folder)


def _keep(batch: str, folder: str) -> dict:
    run = next((run for run in batches.detail(batch)["runs"] if run["folder"] == folder), None)
    if run is None:
        raise store.StoreError("BATCH_UNKNOWN", "That benchmark run is not here.")
    result = run["result"]
    registry = library.Registry(paths.library_dir())
    if _kept(run["kept"], registry, _origin(batch, folder)):
        raise store.StoreError("ALREADY_KEPT", "This game is already in your games.")
    game = batches.open_game(batch, folder) if rom_name(result) and settled(batch, folder, result) else None
    if game is None:
        raise store.StoreError("NO_GAME", "This run has no game to keep.")
    where = str(batches.game_path(batch, folder))
    try:
        record = registry.entry_for(where) or {}
        title = result["game"].get("title")
        title = title if isinstance(title, str) else None
        # Named by its run, so a keep whose note was not written finds its own copy again, and no other game.
        kept = library.keep_project(game, where, title, record.get("lastBuild"), _origin(batch, folder))["id"]
    except (library.KeepError, library.SwapError) as error:
        raise store.StoreError(error.code, str(error)) from error
    finally:
        os.close(game)
    batches.note_kept(batch, folder, kept)
    return {"game": kept}
