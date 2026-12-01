"""Installing a game the library already has from another source: the user's Overwrite or Rename (an install's
``conflict``).

    Conflict(choice, holder, title=, trash=)         what the user chose about the library game ``holder``
    holder_of(conflict, holders)                     the holder chosen about (``ALREADY_HAVE`` when nothing was chosen)
    preview(existing, staged, ...)                   what Overwrite would do to the files, for the review card
    changes(existing, incoming)                      ``{deleted, replaced, added}`` between two game folders
    rename_offer(title, registry, games)             what Rename suggests: ``{title, taken}``, for the review card
    fold(title)                                      a title with letter case aside, as Rename compares (and the page)
    settle(game, conflict, holder, ...)              the staged game made ready to go in: ``(title, extra)``
    copy_title(title, taken)                         Rename's suggestion: ``Title (1)``, ``Title (2)``, …

**Overwrite** moves the game it replaces to the system trash as Delete does (``deletion.delete``, everything: its folder,
its previous version, its records and its chats), with the plan's ``revision`` the user confirmed. It runs once the
incoming game is fetched, checked and staged, so a fetch or a check that fails leaves the old game as it was.
**Rename** makes the staged game a game of its own (``install_swap.make_own``: a new id, ``remixOf``), titled as the
user chose (a title another library game has is ``TITLE_TAKEN``) or, with none chosen, apart from every library game
and games folder; as a game of its own, it does not follow its link for updates.
"""

from __future__ import annotations

import filecmp
import itertools
import os
from collections.abc import Callable
from dataclasses import dataclass
from pathlib import Path

from . import game_card, install_steps, layout
from .deletion import DeleteError
from .install_steps import InstallError, guard
from .install_swap import make_own

CHOICES = ("overwrite", "rename")
ALREADY_HAVE = "You already have this game."
TITLE_TAKEN = "A game in your library already has that title."
# Delete's endings that come after the old game is in the trash: the install goes on, and says what was left.
LEFT_BEHIND = ("DELETE_UNFINISHED", "CHATS_LEFT")


@dataclass(frozen=True)
class Conflict:
    """``choice`` (``overwrite`` or ``rename``) about the library game ``holder`` (its library id). ``title``, for
    Rename: the title the user chose (None: ``copy_title``'s). ``trash(root, step)``, for Overwrite: Delete of that
    game (``deletion.delete``'s answer), with the plan's revision the user confirmed."""

    choice: str
    holder: str
    title: str | None = None
    trash: Callable[[Path, Callable[[str], None]], object] | None = None


def holder_of(conflict: Conflict | None, holders: list[dict]) -> dict:
    """The holder (``installs._holders``) the user chose about. Nothing chosen is ``ALREADY_HAVE``; a holder that is no
    longer there (deleted, or another game since) is ``CHANGED``."""
    if conflict is None:
        raise InstallError("ALREADY_HAVE", ALREADY_HAVE, alreadyInstalled=holders)
    holder = next((holder for holder in holders if holder["id"] == conflict.holder), None)
    if holder is None:
        raise InstallError("CHANGED", "The game you have changed since you chose. Read the link again.")
    return holder


# -- what Overwrite does to the files ----------------------------------------------------------------


def preview(existing: Path, staged: Path, source, commit: str, report: dict, mode: str) -> dict:
    """What Overwrite would do to the files of ``existing``: ``changes`` against ``staged``, a payload ``inspect``
    took in its temporary folder, first given the layout and records an install gives it (``install_steps.finish``),
    so the files an install writes count as the game's."""
    install_steps.finish(staged, source, commit, report, mode)
    return changes(existing, staged)


def changes(existing: Path, incoming: Path) -> dict:
    """``{deleted, replaced, added}``: the paths (relative, ``/``-separated, a folder with a trailing ``/``) only in
    ``existing``, in both with other contents, and only in ``incoming``. A folder only one side has is named once,
    not file by file. The game's records (``.hermretro/``) are left out: they are the install's own."""
    found = {"deleted": [], "replaced": [], "added": []}
    _compare(Path(existing), Path(incoming), "", found)
    return found


def _compare(old: Path, new: Path, prefix: str, found: dict) -> None:
    before, after = _names(old), _names(new)
    for name in sorted(before | after):
        if not prefix and name == layout.STATE_DIR:
            continue
        path, was, now = prefix + name, old / name, new / name
        if name not in after:
            found["deleted"].append(_shown(path, was))
        elif name not in before:
            found["added"].append(_shown(path, now))
        elif _folder(was) and _folder(now):
            _compare(was, now, f"{path}/", found)
        elif _folder(was) or _folder(now):
            found["deleted"].append(_shown(path, was))
            found["added"].append(_shown(path, now))
        elif not _same(was, now):
            found["replaced"].append(path)


def _names(folder: Path) -> set[str]:
    return set(os.listdir(folder)) if _folder(folder) else set()


def _folder(path: Path) -> bool:
    return path.is_dir() and not path.is_symlink()


def _shown(path: str, entry: Path) -> str:
    return f"{path}/" if _folder(entry) else path


def _same(one: Path, other: Path) -> bool:
    if one.is_symlink() or other.is_symlink():
        return one.is_symlink() and other.is_symlink() and os.readlink(one) == os.readlink(other)
    return filecmp.cmp(one, other, shallow=False)


# -- Rename's title ------------------------------------------------------------------------------------


def rename_offer(title: str, registry, games: Path) -> dict:
    """What Rename suggests for a game titled ``title``: ``{title, taken}``, ``copy_title``'s suggestion and the
    library's games (``{id, title}``, by title), whose titles Rename refuses."""
    library = _library_games(registry)
    taken = [{"id": key, "title": name} for key, name in sorted(library.items(), key=lambda item: item[1])]
    return {"title": copy_title(title, set(library.values()) | _folders(games)), "taken": taken}


def fold(title: str) -> str:
    """``title`` with letter case aside, as Rename compares titles: lower case, upper, then lower again (``ß`` and
    ``ẞ`` are ``ss``, ``ı`` is ``i``), the same Unicode mappings the page's ``toLowerCase().toUpperCase()
    .toLowerCase()`` makes."""
    return title.lower().upper().lower()


def copy_title(title: str, taken: set[str]) -> str:
    """``title (n)``, with the lowest ``n`` from 1 that is not in ``taken`` (letter case aside), within a card
    title's limit."""
    taken = {fold(name) for name in taken}
    limit = game_card.LIMITS["title"][1]
    for number in itertools.count(1):
        suffix = f" ({number})"
        candidate = title.strip()[: limit - len(suffix)].rstrip() + suffix
        if fold(candidate) not in taken:
            break
    return candidate


def _library_games(registry) -> dict[str, str]:
    """The library's games by library id: their titles."""
    titles = {}
    for key, entry in registry.load()["games"].items():
        stored = entry.get("projectRoot") if isinstance(entry, dict) else None
        title = game_card.load(Path(stored)).get("title") if isinstance(stored, str) and os.path.isdir(stored) else None
        if isinstance(title, str):
            titles[key] = title
    return titles


def _folders(games: Path) -> set[str]:
    return set(os.listdir(games)) if os.path.isdir(games) else set()


# -- the choice ---------------------------------------------------------------------------------------


def settle(game: Path, conflict: Conflict, holder: dict, *, registry, games: Path, step) -> tuple[str, dict]:
    """The staged ``game`` made ready to go into the games folder, the user's choice about ``holder`` carried out:
    ``(the title it goes in as, what the install's answer adds)``. Rename gives it its own id and a title no library
    game has: the user's (``Conflict.title``), or ``copy_title``'s, apart from the games folders too. Overwrite moves
    ``holder`` to the trash (``Conflict.trash``) and adds ``replaced`` (``{id, deleted}``: its library id and the
    chats deleted with it); a refusal there is the install's (nothing changed), and one after the move is the
    answer's ``warning``."""
    title = game_card.load(game).get("title") or game.name
    if conflict.choice == "rename":
        title = _renamed(title, conflict.title, registry, games)
        make_own(game, title)
        return title, {}
    try:
        done = guard(lambda: conflict.trash(Path(holder["root"]), step))
    except DeleteError as error:
        if error.code not in LEFT_BEHIND:
            raise InstallError(error.code, error.message) from error
        return title, {"replaced": _replaced(holder, error.details), "warning": error.message}
    return title, {"replaced": _replaced(holder, done)}


def _renamed(title: str, chosen: str | None, registry, games: Path) -> str:
    titles = set(_library_games(registry).values())
    if chosen is None:
        return copy_title(title, titles | _folders(games))
    if fold(chosen) in {fold(name) for name in titles}:
        raise InstallError("TITLE_TAKEN", TITLE_TAKEN)
    return chosen


def _replaced(holder: dict, deleted: dict) -> dict:
    return {"id": holder["id"], "deleted": deleted.get("deleted", [])}
