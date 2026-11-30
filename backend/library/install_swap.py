"""Changing an installed game's folder for another version of it, so that nothing the user has is ever lost. Standard
library only.

    with reserve(root, workers):                 the game's id and library path locks, then the broker's hold
        replace(root, staged, registry, slot=)    an update, Take theirs or Reinstall: the new version in its place
        restore(root, registry, build=)           Go back: the previous version in its place
        keep_both(root, registry, ...)            the edited copy becomes a game of its own, the other version in place
    make_own(root, title)                         an installed game becomes a game of its own (Keep both, Rename)

**The reservation** refuses a game another install, update, go back, publish or delete has (its id lock) and a game a
conversation has open (the broker's hold, ``GAME_BUSY``), and changes nothing when it does. Inside it the order is
id lock, library path lock, hold, folder lock (the caller's ``game_card.folder_lock``), games lock.

**The change's folder** (``Change``): each change works in one new folder ``W``,
``<games>/.hermretro-installs/recovered/<folder>-<UTC time>/``, on the same disk as the games. The staged payload
(or, for Go back, the previous version's slot) is renamed into ``W/incoming`` first, and the old version goes to
``W/previous``; so whatever a failure or a stop leaves is in ``recovered/``, and ``RECOVERY_NEEDED`` names it. ``W`` is
removed only once it holds nothing of the user's.

**The rule**: nothing is deleted or overwritten until the new state is in place (move aside, put the new in place,
remove the old last). A failure or a stop leaves at most an extra copy, never a lost file. The one state that is
neither old nor new is the instant between the two renames that swap the folders, where the game is away and both
copies are in ``W``. ``backend/library/README.md`` ("Changing an installed game") has every step and what a stop after
it leaves.
"""

from __future__ import annotations

import os
import re
import shutil
import time
from contextlib import contextmanager
from pathlib import Path

from ..system.capture_staging import cancel_copies
from ..system.capture_lock import capture_changes
from ..system.events import emit
from . import game_card, layout, licence, play, project
from .install_carry import RECORDS, carry, undo
from .install_locks import STATE, SwapError, games_lock, id_lock, root_lock
from .install_previous import slot_folder

MAX_FOLDER_CHARS = 60
RECOVERED = "recovered"


# -- the reservation ---------------------------------------------------------------------------------


@contextmanager
def reserve(root: Path, workers):
    """Reserve a game without waiting: its id lock, library path lock, then the broker's hold.

    A game away between another change's two renames is ``GAME_BUSY`` before any lock or hold is taken.
    """
    root = Path(root)
    identity = layout.game_identity(root)
    if identity is None and not root.is_dir():
        raise SwapError("GAME_BUSY", "Another install, update or publish of this game is running.")
    with (
        id_lock(root.parent, identity or "unknown", wait=0),
        root_lock(project.game_id(root)),
        hold(root, workers),
    ):
        yield


@contextmanager
def hold(root: Path, workers):
    """Hold off the game's conversations after locking the game. Released even when the change fails."""
    try:
        workers.hold(root)
    except Exception as error:
        raise SwapError(getattr(error, "code", "GAME_BUSY"), getattr(error, "message", str(error))) from error
    try:
        yield
    finally:
        try:
            workers.release(root)
        except Exception:  # noqa: BLE001 - a broker that cannot be reached lets the hold end on its own
            pass


# -- the change's folder -----------------------------------------------------------------------------


class Change:
    """One change's folder ``W`` (module docstring), made now: ``incoming`` (the version going in), ``previous`` (the
    version going out) and ``old_slot`` (the previous version an update retires)."""

    def __init__(self, root: Path, what: str):
        self.root, self.games, self.what = Path(root), Path(root).parent, what
        place = self.games / STATE / RECOVERED
        place.mkdir(parents=True, exist_ok=True)
        stamp = time.strftime("%Y%m%dT%H%M%SZ", time.gmtime())
        for number in range(1, 1000):
            folder = place / f"{self.root.name}-{stamp}{'' if number == 1 else f'-{number}'}"
            try:
                folder.mkdir()
                break
            except FileExistsError:
                continue
        self.folder = folder
        self.incoming, self.previous, self.old_slot = folder / "incoming", folder / "previous", folder / "old-slot"

    def take(self, staged: Path) -> None:
        """The staged payload (in its ``.install-*`` folder, on the same disk) as ``incoming``."""
        try:
            os.rename(staged, self.incoming)
        except OSError:
            self.drop()
            raise

    def drop(self) -> None:
        """Remove ``W``: called only once it holds nothing of the user's."""
        shutil.rmtree(self.folder, ignore_errors=True)

    def kept(self, sentence: str, error: Exception | None = None) -> SwapError:
        """``RECOVERY_NEEDED`` naming ``W``: ``sentence``, and where the rest is."""
        failure = SwapError(
            "RECOVERY_NEEDED", f"{sentence} What it left is kept at {self.folder}.", kept=str(self.folder)
        )
        if error is not None:
            failure.__cause__ = error
        return failure


# -- replace: update, Take theirs, Reinstall, Go back --------------------------------------------------


def replace(root: Path, staged: Path, registry, *, slot: dict | None) -> dict:
    """Put the staged version (``staged``, checked, with its install record) in place of the installed game ``root``,
    carrying the user's files: an update or Take theirs keeps the old version as the previous one (``slot``: its
    ``slot.json`` record, ``install_previous.slot_record``), Reinstall (``slot`` None) keeps none. ``{kept}``: the
    user's files kept beside the new version's own as ``<name> (yours)``."""
    kept: list[str] = []
    with capture_changes():
        change = Change(root, "update")
        change.take(staged)
        _swap_folders(change, slot, False, kept)
    return _finish_swap(change, registry, kept, slot=slot)


def restore(root: Path, registry, *, build) -> dict:
    """Go back: the previous version (its slot) in place of the game ``root``, carrying the user's files; the newer
    version is deleted. ``build(root)``: the build record the restored version gets (``install_previous``)."""
    kept: list[str] = []
    with capture_changes():
        change = Change(root, "previous version")
        _take_slot(change)
        _swap_folders(change, None, True, kept)
    return _finish_swap(change, registry, kept, build=build)


def _swap_folders(change: Change, slot: dict | None, from_slot: bool, kept: list[str]) -> None:
    root, moved, swapped = change.root, [], []
    try:
        if slot is not None:  # 0: what the old version holds of the library, before the library forgets it
            layout.write_state(root, layout.SLOT_FILE, slot)
        carry(root, change.incoming, moved, kept)  # 1: the user's files into the new version
        (change.incoming / layout.STATE_DIR).mkdir(exist_ok=True)
        with games_lock(change.games):  # 2: the swap, back to back
            os.rename(root, change.previous)
            swapped.append("aside")
            os.replace(_lock_file(change.previous), _lock_file(change.incoming))  # the lock follows the game
            swapped.append("lock")
            os.rename(change.incoming, root)
    except Exception as error:
        raise _undo_swap(change, moved, swapped, slot is not None, from_slot, error) from error
    try:
        carry(change.previous, root, [], kept)  # 3: anything written into the old folder after step 1
    except Exception as error:
        raise change.kept(f"The {change.what} is in place, but the change could not finish.", error) from error


def _finish_swap(change: Change, registry, kept: list[str], *, slot: dict | None = None, build=None) -> dict:
    root = change.root
    try:
        registry.forget_builds(str(root))  # 4: the library
        registry.upsert(str(root), build=build(root) if build is not None else None)
    except Exception as error:
        raise change.kept(f"The {change.what} is in place, but the change could not finish.", error) from error
    try:
        if slot is not None:  # 5: the old version is the previous one now
            _keep_previous(change, slot["identity"])
        (root / layout.STATE_DIR / layout.SLOT_FILE).unlink(missing_ok=True)  # 6: a restored slot's own record
    except Exception as error:
        raise change.kept(
            f"The {change.what} is in place, but the previous version could not be kept.", error
        ) from error
    change.drop()
    return {"kept": kept}


def _undo_swap(change: Change, moved: list, swapped: list, wrote_slot: bool, from_slot: bool, error) -> SwapError:
    """Put everything back after a failure in steps 0 to 2, in reverse. ``SWAP_FAILED`` (nothing was changed) only
    when every move was undone; otherwise ``RECOVERY_NEEDED`` naming ``W``, which keeps what could not go back."""
    stuck = []
    for step, undo_step in (
        ("lock", lambda: os.replace(_lock_file(change.incoming), _lock_file(change.previous))),
        ("aside", lambda: os.rename(change.previous, change.root)),
    ):
        if step in swapped:
            try:
                undo_step()
            except OSError:
                stuck.append(step)
    stuck += undo(moved)
    if wrote_slot and not stuck:
        (change.root / layout.STATE_DIR / layout.SLOT_FILE).unlink(missing_ok=True)
    if from_slot and not stuck:
        stuck += _put_slot_back(change)
    if stuck:
        return change.kept(
            f"The {change.what} could not be put in place ({error}), and not all of it could be undone.", error
        )
    change.drop()
    return SwapError("SWAP_FAILED", f"The {change.what} could not be put in place ({error}); nothing was changed.")


def _keep_previous(change: Change, identity: str) -> None:
    """Step 5: retire the previous version kept so far (``W/old-slot``, removed with ``W``), then keep the version that
    went out as the previous one, when it is one the shell can play (an update of a game whose ROM was deleted keeps
    none: Go back would bring back a game that cannot play)."""
    slot = slot_folder(change.games, identity)
    if slot.exists():
        os.rename(slot, change.old_slot)
    if play.verified(change.previous) is not None:
        slot.parent.mkdir(parents=True, exist_ok=True)
        os.rename(change.previous, slot)


def _take_slot(change: Change) -> None:
    """Go back's step 0: the slot into ``W/incoming`` before anything moves, so the user's files carried into it are in
    ``W`` (never in a slot a later update deletes)."""
    with games_lock(change.games):
        try:
            os.rename(slot_folder(change.games, layout.game_identity(change.root) or ""), change.incoming)
        except OSError:
            change.drop()
            raise


def _put_slot_back(change: Change) -> list:
    try:
        os.rename(change.incoming, slot_folder(change.games, layout.game_identity(change.root) or ""))
        return []
    except OSError:
        return ["slot"]


def _lock_file(folder: Path) -> Path:
    return folder / layout.STATE_DIR / game_card.LOCK_FILE


# -- Keep both --------------------------------------------------------------------------------------


def keep_both(root: Path, registry, *, staged: Path | None = None, build=None) -> dict:
    """The edited game ``root`` becomes a game of its own in place (a remix: ``layout.new_identity``, its changelog
    kept, its card's title its own, as the user left it, with `` (edited)``, with the install record of the version it
    was edited from as ``imported.json`` and, for a game without its source, its checked ROM as ``kept-rom.json``),
    moves to the folder of that title with its library entry (chat, session, builds) and, through
    ``library.game_moved``, its history; then the other version takes the old place: ``staged`` (an update's), else the
    previous version's slot (a go back's, whose build record ``build(root)`` gives). The records it rewrites are copied
    into ``W/records`` first, and put back from there if it fails before the remix is registered at its new name, or
    when a listener of ``library.game_moved`` fails: then everything moves back (``_undo_transfer``), so the other
    version takes the old place only once the remix's history and image versions are its own. ``{remix}``."""
    stored = game_card.load(root).get("title")  # read before anything moves: a card edited by hand may hold anything
    title = edited_title(stored if isinstance(stored, str) and stored.strip() else root.name)
    with capture_changes():
        change = Change(root, "update" if staged is not None else "previous version")
        if staged is not None:
            change.take(staged)
        else:
            _take_slot(change)
        identity, remix = _move_remix(change, registry, from_slot=staged is None, title=title)
    try:
        registry.upsert(str(root), build=build(root) if build is not None else None)  # 5
        if staged is not None and slot_folder(change.games, identity).exists():
            os.rename(slot_folder(change.games, identity), change.old_slot)  # an update retires the previous version
        (root / layout.STATE_DIR / layout.SLOT_FILE).unlink(missing_ok=True)
    except Exception as error:
        raise change.kept(
            f"Both games are in place ({root} and your edited copy {remix}), but the change could not finish.", error
        ) from error
    change.drop()  # 6
    return {"remix": str(remix)}


def _move_remix(change: Change, registry, *, from_slot: bool, title: str) -> tuple[str | None, Path]:
    root = change.root
    identity = layout.game_identity(root)
    saved = {}
    try:  # 0 and 1: the remix's records first, then its own identity
        saved = _records(change)
        cancel_copies(root / "captures")
        make_own(root, title)  # named apart from the other version on the shelf
    except Exception as error:
        raise _undo_identity(change, saved, from_slot, error) from error
    with games_lock(change.games):
        remix = unique_folder(change.games, title)
        try:
            os.rename(root, remix)  # 2: the remix to its new name
        except Exception as error:
            raise _undo_identity(change, saved, from_slot, error) from error
        try:
            moved = registry.move(str(root), str(remix))  # 3: its library entry follows it
        except Exception as error:
            raise _undo_move(change, remix, saved, from_slot, error) from error
        if moved and emit(  # its build history and image versions, each moved whole or not at all
            "library.game_moved", old=moved[0], new=moved[1], old_root=str(root), new_root=str(remix), identity=identity
        ):
            raise _undo_transfer(change, registry, remix, moved, saved, from_slot)
        try:
            os.rename(change.incoming, root)  # 4: the other version in the old place
        except Exception as error:
            raise change.kept(
                f"Your edited copy is now {remix}, a game of your own, but the other version could not be put in place.",
                error,
            ) from error
    return identity, remix


def make_own(root: Path, title: str) -> None:
    """The installed game ``root`` becomes a game of its own, named ``title`` (a remix: ``layout.new_identity``, its
    changelog kept): the install record of the version it came from kept as ``imported.json`` and, for a game without
    its source, its checked ROM as ``kept-rom.json``. Keep both's step 1, and an install's Rename."""
    kept_rom = play.rom_only_record(root)
    if kept_rom is not None:
        play.keep_rom(root, kept_rom)
    layout.write_state(root, layout.IMPORTED_FILE, layout.state(root, layout.INSTALL_FILE))
    layout.new_identity(root, fresh_changelog=False)
    if game_card.load(root):
        game_card.set_fields(root, {"title": title})


def edited_title(title: str) -> str:
    """The remix's title and folder name: ``<title> (edited)``, within a card title's limit."""
    suffix = " (edited)"
    return title.strip()[: game_card.LIMITS["title"][1] - len(suffix)].rstrip() + suffix


def _undo_identity(change: Change, saved: dict, from_slot: bool, error) -> SwapError:
    """A failure before the remix was registered elsewhere: its records put back, the copy is the old game again (and a
    go back's slot goes back to its place). ``RECOVERY_NEEDED`` naming ``W``, which keeps the records' copies, when
    any of it could not go back."""
    stuck = _put_back(saved)
    if from_slot and not stuck:
        stuck += _put_slot_back(change)
    if stuck:
        return change.kept(
            f"The {change.what} could not be put in place ({error}), and not all of it could be undone.", error
        )
    change.drop()
    return SwapError("SWAP_FAILED", f"The {change.what} could not be put in place ({error}); nothing was changed.")


def _undo_move(change: Change, remix: Path, saved: dict, from_slot: bool, error) -> SwapError:
    """The library could not follow the remix to its new name: it goes back to the place the library names (so no
    other game takes its entry, and with it its chat), and is the old game again."""
    try:
        os.rename(remix, change.root)
    except OSError:
        return change.kept(f"Your edited copy is at {remix}, but the library could not record it there.", error)
    return _undo_identity(change, saved, from_slot, error)


def _undo_transfer(change: Change, registry, remix: Path, moved: tuple, saved: dict, from_slot: bool) -> SwapError:
    """A listener of ``library.game_moved`` failed (step 3): everything goes back in reverse, and it is the old game
    again. The remix to the old place, its records (its identity before its library entry, which takes the identity on
    disk), its library entry; then what the listeners moved, through
    the same event the other way (its history under the old library id and game id, its image versions under the old
    place). ``RECOVERY_NEEDED`` naming where each part is when any of it cannot go back; the other version stays in
    ``W`` either way."""
    error = RuntimeError("its build history or image versions could not move with your edited copy")
    identity = layout.game_identity(remix)
    try:
        os.rename(remix, change.root)
    except OSError as failure:
        return change.kept(
            f"Your edited copy is now {remix}, but its build history or image versions could not move with it.", failure
        )
    stuck = _put_back(saved)
    try:
        registry.move(str(remix), str(change.root))
    except Exception as failure:
        return change.kept(
            f"Your edited copy is back at {change.root}, but the library still names it at {remix}.", failure
        )
    if stuck or emit(
        "library.game_moved",
        old=moved[1],
        new=moved[0],
        old_root=str(remix),
        new_root=str(change.root),
        identity=identity,
    ):
        return change.kept(
            f"The {change.what} could not be put in place ({error}), and not all of it could be undone: your edited "
            f"copy is back at {change.root}, and some of its build history or image versions may still be filed under "
            f"{remix}.",
            error,
        )
    return _undo_identity(change, {}, from_slot, error)


def _records(change: Change) -> dict:
    """The files Keep both's records and ``new_identity`` rewrite (its ``ensure`` can write ``LICENSE``), copied as
    they are now into ``W/records``: ``{file: its copy}``, the copy None for a file that is missing."""
    root, place = change.root, change.folder / "records"
    files = [
        root / game_card.CARD_FILE,
        root / "CHANGELOG.md",
        root / licence.LICENSE_FILE,
        *(root / layout.STATE_DIR / name for name in RECORDS),
    ]
    saved = {}
    for path in files:
        saved[path] = None
        if path.is_file():
            copy = place / path.relative_to(root)
            copy.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(path, copy)
            saved[path] = copy
    return saved


def _put_back(saved: dict) -> list:
    """Each record as it was, its copy renamed over it (one step: never half written) or, missing before, removed.
    What could not go back, by name; its copy stays in ``W``."""
    stuck = []
    for path, copy in saved.items():
        try:
            if copy is None:
                path.unlink(missing_ok=True)
            else:
                os.replace(copy, path)
        except OSError:
            stuck.append(path.name)
    return stuck


# -- the games folder ------------------------------------------------------------------------------


def unique_folder(games: Path, title: str) -> Path:
    """A folder in ``games`` named after the game that does not exist yet (``Name``, ``Name (1)``, ``Name (2)``, …),
    letter case aside (a Mac's disk)."""
    name = (
        re.sub(r"[/\\:\x00-\x1f\x7f]", " ", title or "").strip().strip(".").strip()[:MAX_FOLDER_CHARS].strip() or "Game"
    )
    taken = {entry.casefold() for entry in os.listdir(games)}
    for number in range(1000):
        candidate = name if number == 0 else f"{name} ({number})"
        if candidate.casefold() not in taken:
            return games / candidate
    raise SwapError("NO_FOLDER", f"There are too many games named {name}.")
