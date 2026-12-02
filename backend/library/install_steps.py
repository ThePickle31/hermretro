"""The steps an install and an update share: settling the link, fetching it into a staging folder, taking and checking
the payload of one install mode, and giving it its layout and record. Standard library only; the network is reached
only through ``install_git``.

Installs stage in a hidden ``.install-*`` folder on the same disk as the games. The raw files come from a verified
review or a bounded fetch whose tree is checked before checkout. Then the install takes and checks the files its
mode publishes (``payload``) and gives the game its layout and record (``finish``).
"""

from __future__ import annotations

import functools
import os
import shutil
import tempfile
import time
from contextlib import ExitStack, contextmanager
from dataclasses import dataclass
from pathlib import Path

from ..system import paths
from . import game_card, install_build, install_check, install_git, install_stage, layout, release, shelf
from .games import Registry
from .install_locks import SwapError, changes_open
from .install_source import Source, SourceError, resolve, within

CHOICES = ("keep_mine", "take_theirs", "keep_both")
MODES = release.INSTALL_MODES


class InstallError(Exception):
    """An install or update that did not happen: ``code``, a sentence for the user, and ``details`` (``problems``,
    the games that already have the id, …). Nothing was changed, unless ``details`` says where something was kept."""

    def __init__(self, code: str, message: str, **details):
        super().__init__(message)
        self.code = code
        self.message = message
        self.details = details

    def to_dict(self) -> dict:
        return {"ok": False, "code": self.code, "error": self.message, **self.details}


def quiet(_step: str) -> None:
    """A change's ``step`` callback when nobody follows it (``jobs.Job.step`` when the page does)."""


def settled(link, allow_local: bool) -> Source:
    """The ``Source`` a link (or a ``Source.record()``) names, its branch known."""
    source = guard(lambda: resolve(link, allow_local=allow_local))
    return guard(lambda: install_git.settle(source))


def guard(step):
    """``step()``, a ``SourceError`` or ``SwapError`` raised as the ``InstallError`` of the same code."""
    try:
        return step()
    except (SourceError, SwapError) as error:
        raise InstallError(error.code, error.message, **getattr(error, "details", {})) from error


@contextmanager
def entered(manager):
    """``with manager``: a lock or reservation, its refusal (``SwapError`` as it is entered, ``GAME_BUSY``) raised as
    the ``InstallError`` of the same code."""
    with ExitStack() as stack:
        guard(lambda: stack.enter_context(manager))
        yield


def holding_off_reset(change):
    """``change`` (an install, an update, a go back) with the factory reset held off from its first step to its last
    (``install_locks.changes_open``; ``GAME_BUSY`` while a reset runs): a reset that ran while it settled the link or
    fetched would see its games deleted, then the change put a game back."""

    @functools.wraps(change)
    def held(*args, **kwargs):
        with entered(changes_open()):
            return change(*args, **kwargs)

    return held


def check_params(*, choice=None, commit=None, mode=None) -> None:
    if choice is not None and choice not in CHOICES:
        raise InstallError("BAD_CHOICE", f"Choose one of {', '.join(CHOICES)}.")
    if commit is not None and not install_git.is_commit(commit):
        raise InstallError("BAD_COMMIT", "Install the exact commit that was read (40 hex digits).")
    if mode is not None and mode not in MODES:
        raise InstallError("BAD_MODE", f"Install as one of {', '.join(MODES)}.")


def staging(games: Path) -> Path:
    """A new staging folder in the games folder (``.install-*``): the same disk as the games."""
    games.mkdir(parents=True, exist_ok=True)
    return Path(tempfile.mkdtemp(prefix=".install-", dir=games))


@dataclass(frozen=True)
class Fetched:
    """A private raw payload, its checked card and the tip observation that selected it."""

    folder: Path
    source: Source
    commit: str
    card: dict
    at: float


def checked_tip(source: Source, commit: str | None) -> tuple[str, float]:
    """Observe the tip and refuse a reviewed commit the source has moved past."""
    seen = guard(lambda: install_git.remote_commit(source))
    at = time.time()
    if commit is not None and seen != commit:
        raise InstallError("SOURCE_MOVED", "The game changed since it was read; read it again.", commit=seen)
    return seen, at


def fetch(source: Source, workspace: Path, commit: str | None = None) -> Fetched:
    """Stage the raw files, from a verified review or a checked fresh clone, and read their card. The branch's tip
    is read first (``ls-remote``) and ``at`` is when that answer came, so the update cache can order its observations.
    A requested commit and any fresh clone must match that tip (``SOURCE_MOVED`` otherwise). An unsafe fresh tree
    stops everything before checkout (``NOT_INSTALLABLE``)."""
    seen, at = checked_tip(source, commit)
    if commit is not None and (folder := install_stage.restore(source, commit, workspace)) is not None:
        card, problems = install_check.read_card(folder)
        if not problems:
            return Fetched(folder, source, seen, card, at)
    checkout = workspace / "clone"
    head = guard(lambda: install_git.fetch(source, checkout))
    if head != seen:
        raise InstallError("SOURCE_MOVED", "The game changed while it was fetched; try again.", commit=head)
    entries = guard(lambda: install_git.tree(checkout, source.subdir))
    if not entries:
        raise InstallError(
            "BAD_FOLDER",
            f"The repository has no folder {source.subdir!r}." if source.subdir else "The repository is empty.",
        )
    unsafe = install_git.tree_problems(
        entries, max_files=install_check.MAX_FILES, max_total=install_check.MAX_TOTAL_BYTES
    )
    if unsafe:
        raise InstallError("NOT_INSTALLABLE", "This game cannot be installed.", problems=unsafe, commit=head)
    guard(lambda: install_git.checkout(checkout, source.subdir))
    folder = guard(lambda: within(checkout, source.subdir))
    card, problems = install_check.read_card(folder)
    if problems:
        raise InstallError("NOT_INSTALLABLE", "This game cannot be installed.", problems=problems, commit=head)
    return Fetched(folder, source, head, card, at)


def payload(folder: Path, game: Path, mode: str | None, *, move=os.rename) -> dict:
    """Take what ``mode`` publishes (None: the folder's own mode) from the checked-out ``folder`` into ``game`` and
    check it: ``install_check.check``'s report. A game with its source whose link has none is ``NO_SOURCE``; any other
    problem is ``NOT_INSTALLABLE``."""
    taken, problems = install_check.take_payload(folder, game, mode, move=move)
    if mode == "game+source" and any(problem["code"] == "NO_SOURCE" for problem in problems):
        raise InstallError("NO_SOURCE", "This game's link has no source to install with it. Nothing was changed.")
    report = install_check.check(game, taken) if not problems else {"ok": False, "problems": problems}
    if not report["ok"]:
        raise InstallError("NOT_INSTALLABLE", "This game cannot be installed.", problems=report["problems"])
    return report


def finish(game: Path, source: Source, commit: str, report: dict, mode: str, allow_build: bool = False) -> None:
    """The fetched game as an installed game, still in staging: its layout, its install record (in ``mode``, with
    ``rom.published``: its author's card named the checked ROM's SHA-256) and, for a game with its source the user
    allowed to build, that consent (for this commit)."""
    layout.ensure(game, installing=True)
    rom = {
        "path": report["rom"]["path"],
        "sha256": report["rom"]["sha256"],
        "published": report["card"].get("romSha256") is not None,
    }
    release.record_install(game, source=source.record(), commit=commit, mode=mode, rom=rom)
    if allow_build and mode == "game+source":
        install_build.allow(game)


def built(done: dict, workers) -> dict:
    """``done``, after the one build here of a game with its source the user allowed (``workers.test_build``):
    ``testBuild`` is its record, or ``{built: false, error}`` when it could not run (the game is installed either
    way, and plays the ROM it came with). Called outside every lock: the broker takes the game's folder lock."""
    if not done.get("testBuildDue") or not install_build.allowed(Path(done["root"])):
        return done
    try:
        made = workers.test_build(Path(done["root"]))
    except Exception as error:  # noqa: BLE001 - the install stands; the build is told as not made
        made = {"built": False, "error": getattr(error, "message", None) or str(error)}
    return {**done, "testBuild": made}


def clean(folder: Path) -> None:
    """Remove a staging folder: it holds only what was fetched (the change took the payload into its own folder)."""
    shutil.rmtree(folder, ignore_errors=True)


def done(root: Path, mode: str, commit: str | None, *, changed: bool) -> dict:
    return {
        "ok": True,
        "root": str(root),
        "title": game_card.load(root).get("title"),
        "mode": mode,
        "commit": commit,
        "changed": changed,
        # A game with its source is built once on this computer (with the user's consent, ``install_build``), so its
        # ROM is known to come from that source.
        "testBuildDue": mode == "game+source" and install_build.test_build(root) is None,
    }


def registry_of(registry: Registry | None) -> Registry:
    return registry if registry is not None else Registry(paths.library_dir())


def registered_root(entry: dict | None) -> Path:
    """The library entry's existing folder, or NO_GAME when either is gone."""
    root = shelf.registered_root(entry) if entry is not None else None
    if root is None:
        raise InstallError("NO_GAME", "This game is not in the library any more.")
    return root


def record_of(root: Path) -> dict:
    record = release.installed(root)
    if record is None:
        raise InstallError("NOT_INSTALLED", "This game was made here, not installed from a link.")
    return record
