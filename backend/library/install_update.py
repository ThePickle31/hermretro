"""Updating a downloaded game, and going back to its previous version. Standard library only.

    update(root, workers=, choice=, source=, commit=, expect=, repair=)   the newest commit, or the one reviewed
    go_back(root, workers=, choice=, expect=)                             the previous version kept for Go back

An update reads the game under the path lock, releases it before running git, and takes it again before changing the
game it was read against:

1. **The baseline**, read under the shared library path lock (``baseline``): the registered root, library id, game id, source,
   branch, mode, commit, and the edit check (``release.local_edits(upgrade=False)``, read only) with its digest.
2. **A choice**: a game edited since it was installed ends at once in ``needsChoice`` with ``expect: {baseline,
   source, commit}``: for the shelf's Update the tip ``git ls-remote`` resolves, for a reviewed update the source and
   commit the user read. The choice's run installs exactly those (``SOURCE_MOVED`` otherwise); ``keep_mine`` changes
   nothing.
3. **Staging**: check the reviewed or freshly fetched files in the recorded mode (``NO_SOURCE`` when a game with its
   source lost it), in a ``.install-*`` folder. A same-source install can hand over its prepared files and recheck the tip.
4. **Reserving**: take the original game id lock, then the library path, broker and folder locks.
5. **Comparing**: the baseline read again under the reservation (and ``expect``): any difference is ``CHANGED``, and
   an untouched game edited meanwhile asks first (``needsChoice``).
6. **The change** (``install_swap``): ``replace`` (an update or Take theirs keeps the old version for Go back),
   ``keep_both``, or, for Reinstall (``repair``, the same commit again for a game whose ROM was deleted), ``replace``
   keeping no previous version. A Reinstall whose branch moved is ``MOVED`` if the installed version still matches.

Every update (and a Reinstall's ``MOVED``) tells the update cache what its fetch saw (``install_updates.observe``).
Go back takes the same reservation and comparison, and restores the slot (``install_previous``).
"""

from __future__ import annotations

import os
import shutil
from contextlib import contextmanager
from dataclasses import dataclass
from pathlib import Path

from . import (
    game_card,
    install_build,
    install_git,
    install_previous,
    install_swap,
    install_updates,
    layout,
    project,
    release,
)
from .install_locks import id_lock, root_lock
from .install_steps import CHOICES, InstallError, guard
from . import install_steps as steps


@dataclass(frozen=True)
class GoBackTarget:
    """The registered path and game identity an admitted Go back job is bound to."""

    library_id: str
    root: Path
    identity: str | None


def go_back_target(registry, library_id: str) -> GoBackTarget:
    """Read the registered game under its shared library path lock."""
    entry = registry.get(library_id)
    root = steps.registered_root(entry)
    if project.game_id(root) != library_id:
        raise _changed()
    identity = layout.game_identity(root, bounded=True)
    recorded = (entry or {}).get("identity")
    if isinstance(recorded, str) and recorded != identity:
        raise _changed()
    return GoBackTarget(library_id, root, identity)


def baseline(root: Path, registry, record: dict) -> dict:
    """What the change is read against: ``{root, libraryId, identity, canonical, ref, mode, commit, edited, digest}``.
    Writes nothing."""
    return {
        **_selection(root, registry, record),
        "edited": release.local_edits(root, upgrade=False) is True,
        "digest": release.installed_digest(root, mode=record["mode"]),
    }


def _selection(root: Path, registry, record: dict) -> dict:
    """The registered game and installed version, without reading its payload."""
    entry = registry.game_for_root(str(root)) or {}
    return {
        "root": str(root),
        "libraryId": entry.get("id"),
        "identity": layout.game_identity(root),
        "canonical": record["source"].get("canonical"),
        "ref": record["source"].get("ref"),
        "mode": record["mode"],
        "commit": record.get("commit"),
    }


@steps.holding_off_reset
def update(
    root: Path,
    *,
    workers,
    choice: str | None = None,
    commit: str | None = None,
    source=None,
    expect: dict | None = None,
    repair: bool = False,
    mode: str | None = None,
    registry=None,
    allow_build: bool = False,
    allow_local: bool = False,
    step=steps.quiet,
    fetched: steps.Fetched | None = None,
) -> dict:
    """Install the newest commit of the game's recorded branch (or ``source``, the one the user reviewed, and exactly
    ``commit``) over the installed game, in its recorded mode (another ``mode`` is ``MODE_DIFFERS``). ``{ok, root,
    mode, commit, changed, testBuildDue, testBuild?, kept?, remix?}``, or ``{needsChoice, choices, expect}`` with
    nothing changed while the user edited the game since it was installed. Consent to build (``allow_build``) is for
    the commit installed, so an update asks for it again."""
    root = Path(root)
    steps.check_params(choice=choice, commit=commit, mode=mode)
    registry = steps.registry_of(registry)
    with steps.entered(root_lock(project.game_id(root), shared=True)):
        record = steps.record_of(root)
        base = baseline(root, registry, record)
        kept = (
            steps.done(root, base["mode"], base["commit"], changed=False)
            if base["edited"] and choice == "keep_mine"
            else None
        )
    if mode is not None and mode != base["mode"]:
        raise InstallError("MODE_DIFFERS", f"This game is installed as {base['mode']}; it updates as it was installed.")
    if expect is not None:
        _bound(expect, base, choice)
        source, commit = expect.get("source"), expect.get("commit")
    source = steps.settled(source if source is not None else record["source"], allow_local)
    if fetched is not None and (fetched.source, fetched.commit) != (source, commit):
        fetched = None
    if base["edited"] and choice is None:
        target = commit or guard(lambda: install_git.remote_commit(source))  # the tip the choice is bound to
        return _ask(root, {"baseline": base, "source": source.record(), "commit": target})
    if kept is not None:
        return kept
    step("fetching")
    staging = steps.staging(root.parent)
    try:
        # The same-source install already prepared these bytes before taking the game id lock.
        # Check the tip again after any wait for that lock, as a standalone update would.
        incoming = fetched if fetched is not None else steps.fetch(source, staging, commit)
        head, card = incoming.commit, incoming.card
        at = steps.checked_tip(source, head)[1] if fetched is not None else incoming.at
        seen = _seen(source, head, card, at)
        if card["id"] != base["identity"]:
            raise InstallError(
                "ANOTHER_GAME", "The source now holds a different game; it was not installed over this one."
            )
        if repair and head != base["commit"]:
            with _current(root, base) as current:
                selected = _selection(root, registry, current)
                if selected != {field: base[field] for field in selected}:
                    raise _changed()
                install_updates.observe(root, seen)
            raise InstallError("MOVED", "This version is no longer at its link. Update it instead.", commit=head)
        target = {"source": source.record(), "commit": head}
        if not repair and head == base["commit"] and not base["edited"] and target["source"] == record["source"]:
            with _current(root, base):
                asked = _compare(root, registry, base, target)
                if asked is not None:
                    return asked
                if allow_build and base["mode"] == "game+source":
                    install_build.allow(root)
                install_updates.observe(root, seen)
                unchanged = steps.done(root, base["mode"], head, changed=False)
            return steps.built(unchanged, workers)  # the same commit, now allowed: built once
        step("checking")
        game = staging / "game"
        move = shutil.move if fetched is not None else os.rename
        report = steps.payload(incoming.folder, game, base["mode"], move=move)
        steps.finish(game, source, head, report, base["mode"], allow_build)
        step("installing")
        with _current(root, base), steps.entered(install_swap.hold(root, workers)), game_card.folder_lock(root):
            asked = _compare(root, registry, base, target)
            if asked is not None:
                return asked
            if base["edited"] and choice == "keep_both":
                swapped = guard(lambda: install_swap.keep_both(root, registry, staged=game))
            else:
                slot = None if repair else install_previous.slot_record(root, _last_build(registry, root))
                swapped = guard(lambda: install_swap.replace(root, game, registry, slot=slot))
            install_updates.observe(root, seen)
            done = {**steps.done(root, base["mode"], head, changed=True), **swapped}
    finally:
        steps.clean(staging)
    return steps.built(done, workers)


@steps.holding_off_reset
def go_back(
    root: Path | GoBackTarget,
    *,
    workers,
    choice: str | None = None,
    expect: dict | None = None,
    registry=None,
    step=steps.quiet,
) -> dict:
    """Put the previous version kept for Go back in place of the installed game: its ROM, its files and its build
    record (``install_previous``), carrying the user's files; the newer version is deleted. An edited game asks first
    (``needsChoice``, ``expect: {baseline, previous}``): Take theirs drops the edits, Keep both makes the edited copy a
    game of its own. ``NO_PREVIOUS`` when there is no previous version it may restore."""
    target = root if isinstance(root, GoBackTarget) else None
    root = target.root if target is not None else Path(root)
    library_id = target.library_id if target is not None else project.game_id(root)
    steps.check_params(choice=choice)
    registry = steps.registry_of(registry)
    with steps.entered(root_lock(library_id, shared=True)):
        if target is not None and go_back_target(registry, library_id) != target:
            raise _changed()
        base = baseline(root, registry, steps.record_of(root))
        kept = install_previous.previous(root)
        if kept is None:
            raise InstallError("NO_PREVIOUS", "There is no previous version of this game to go back to.")
        if expect is not None:
            _bound(expect, base, choice)
            if expect.get("previous") != kept["commit"]:
                raise _changed()
        if base["edited"] and choice is None:
            return _ask(root, {"baseline": base, "previous": kept["commit"]})
        if base["edited"] and choice == "keep_mine":
            return steps.done(root, base["mode"], base["commit"], changed=False)
    step("installing")
    with _current(root, base), steps.entered(install_swap.hold(root, workers)), game_card.folder_lock(root):
        asked = _compare(root, registry, base, {"previous": kept["commit"]})
        if asked is not None:
            return asked
        again = install_previous.previous(root)
        if again is None or again["commit"] != kept["commit"]:
            raise _changed()

        def build(restored):
            return install_previous.restored_build(restored, again["lastBuild"])

        if base["edited"] and choice == "keep_both":
            swapped = guard(lambda: install_swap.keep_both(root, registry, build=build))
        else:
            swapped = guard(lambda: install_swap.restore(root, registry, build=build))
        record = release.installed(root)
        return {**steps.done(root, record["mode"], record.get("commit"), changed=True), **swapped}


def _bound(expect: dict, base: dict, choice: str | None) -> None:
    """A choice's run is bound to the game it was asked about: ``CHANGED`` when the game is not as it was then."""
    if not isinstance(expect, dict) or expect.get("baseline") != base:
        raise _changed()
    if choice not in CHOICES:
        raise InstallError("BAD_CHOICE", f"Choose one of {', '.join(CHOICES)}.")


def _compare(root: Path, registry, base: dict, target: dict) -> dict | None:
    """Under the reservation: the game as it is now against ``base``. ``CHANGED`` for any difference but an edit; an
    untouched game edited meanwhile asks first (its ``needsChoice``, bound to ``target``); None when it is the same."""
    record = release.installed(root)
    if record is None:
        raise _changed()
    now = baseline(root, registry, record)
    if {**now, "edited": None, "digest": None} != {**base, "edited": None, "digest": None}:
        raise _changed()
    if now["digest"] == base["digest"]:
        return None
    if base["edited"]:
        raise _changed()
    return _ask(root, {"baseline": now, **target})


def _ask(root: Path, expect: dict) -> dict:
    return {"ok": False, "needsChoice": True, "root": str(root), "choices": list(CHOICES), "expect": expect}


def _changed() -> InstallError:
    return InstallError("CHANGED", "The game changed while this was prepared. Nothing was changed; look at it again.")


def _seen(source, head: str, card: dict, at: float) -> dict:
    """What a fetch saw of the branch, for the update cache: ``at`` when the remote answered, so a check that saw the
    branch later, while this one checked out and checked its game, keeps what it saw."""
    version = card.get("gameVersion")
    return {
        "canonical": source.canonical,
        "ref": source.ref,
        "commit": head,
        "version": version if isinstance(version, str) and layout.VERSION_PATTERN.match(version) else None,
        "at": at,
    }


@contextmanager
def _current(root: Path, base: dict):
    """Take the original id and path locks and yield the install record of the game still there."""
    if not project.project_exists(root.parent):
        raise _changed()
    with (
        steps.entered(id_lock(root.parent, base["identity"] or "unknown", wait=0)),
        steps.entered(root_lock(project.game_id(root))),
    ):
        if layout.game_identity(root) != base["identity"]:
            raise _changed()
        record = release.installed(root)
        if record is None:
            raise _changed()
        yield record


def _last_build(registry, root: Path) -> dict | None:
    entry = registry.game_for_root(str(root)) or {}
    return entry.get("lastBuild") if isinstance(entry.get("lastBuild"), dict) else None
