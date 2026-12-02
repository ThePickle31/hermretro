"""The Games page's RPCs for downloaded games: reading a link, installing, updating, going back, the update check and
the jobs that carry the long ones. Declared in ``rpcs.py``; each answers only in the studio profile (``NOT_STUDIO``
elsewhere), so a job, its history and its chat all live in that profile, and never raises.

    game_inspect {link}                                        what the link holds (``installs.inspect``), synchronous
    game_install {requestId, source, commit, mode, title, identity, holder?, choice?, expect?, conflict?}   a job
    game_update {requestId, id, choice?, expect?, repair?}                                       a job
    game_go_back {requestId, id, choice?, expect?}                                               a job
    game_updates {}                                            check the downloaded games that are due
    game_jobs {ids?}                                           the jobs this gateway knows
"""

from __future__ import annotations

from pathlib import Path

from ..hermes import host
from ..system import paths
from . import (
    delete_rpcs,
    deletion,
    game_card,
    game_workers,
    install_conflict,
    install_steps,
    install_update,
    install_updates,
    installs,
    jobs,
    layout,
)
from .games import valid_id
from .install_conflict import Conflict
from .install_git import is_commit
from .install_locks import root_lock
from .installs import InstallError
from .studio_rpcs import answered, bad, broadcast, game_param, game_root, request_id, started

MAX_LINK_CHARS = 2048


# -- reading a link --------------------------------------------------------------------------------


@answered
def rpc_game_inspect(params: dict) -> dict:
    link = params.get("link")
    if not isinstance(link, str) or not link.strip() or len(link) > MAX_LINK_CHARS:
        return bad("Give the game's link.")
    return installs.inspect(link.strip(), registry=host._registry())


# -- the jobs --------------------------------------------------------------------------------------


@answered
def rpc_game_install(params: dict) -> dict:
    request = request_id(params)
    source, commit, mode = params.get("source"), params.get("commit"), params.get("mode")
    title, identity, holder = params.get("title"), params.get("identity"), params.get("holder")
    if not isinstance(source, dict) or not isinstance(title, str) or not title.strip():
        return bad("Install the source and title the link was read as.")
    if not is_commit(commit):
        return bad("Install the exact commit that was read (40 hex digits).", "BAD_COMMIT")
    if mode not in install_steps.MODES:
        return bad(f"Install as one of {', '.join(install_steps.MODES)}.", "BAD_MODE")
    if not (isinstance(identity, str) and layout.ID_PATTERN.match(identity)):
        return bad("Install the game id the link was read as.")
    if holder is not None and not valid_id(holder):
        return bad("holder is the library id of the installed game.")
    choice, expect = _choice(params)
    conflict = _conflict(params)
    if conflict is not None and holder is not None:
        return bad("An update has no conflict to choose about.")
    intent = {
        "kind": "install" if holder is None else "update",
        "game": identity if holder is None else holder,
        "title": title.strip(),
        "source": source,
        "commit": commit,
        "mode": mode,
        "holder": holder,
        "choice": choice,
        "expect": expect,
        "conflict": params.get("conflict"),
    }

    def run(job):
        options = {"workers": game_workers.BrokerWorkers(), "registry": host._registry(), "step": job.step}
        if holder is None:
            return installs.install(source, commit, mode=mode, identity=identity, conflict=conflict, **options)
        return installs.update(
            _update_root(holder), source=source, commit=commit, mode=mode, choice=choice, expect=expect, **options
        )

    return started(request, intent, run, (lambda: _update_root(holder)) if holder is not None else None)


@answered
def rpc_game_update(params: dict) -> dict:
    request, game = request_id(params), game_param(params)
    choice, expect = _choice(params)
    repair = params.get("repair") is True
    intent = {"kind": "update", "game": game, "choice": choice, "expect": expect, "repair": repair}

    def run(job):
        return installs.update(
            _update_root(game),
            choice=choice,
            expect=expect,
            repair=repair,
            workers=game_workers.BrokerWorkers(),
            registry=host._registry(),
            step=job.step,
        )

    return started(request, intent, run, lambda: _update_root(game))


def _update_root(game: str) -> Path:
    """A swap can temporarily hide the folder or, for Keep both, the registry entry."""
    try:
        return game_root(game)
    except InstallError as error:
        if error.code != "NO_GAME":
            raise
    with install_steps.entered(root_lock(game, shared=True, create=False)):
        return game_root(game)


@answered
def rpc_game_go_back(params: dict) -> dict:
    request, game = request_id(params), game_param(params)
    choice, expect = _choice(params)
    intent = {"kind": "go_back", "game": game, "choice": choice, "expect": expect}
    registry = host._registry()
    target: install_update.GoBackTarget

    def check():
        nonlocal target
        _update_root(game)  # A missing game should not leave a new path lock file.
        with install_steps.entered(root_lock(game, shared=True)):
            target = install_update.go_back_target(registry, game)

    def run(job):
        return installs.go_back(
            target,
            choice=choice,
            expect=expect,
            workers=game_workers.BrokerWorkers(),
            registry=registry,
            step=job.step,
        )

    return started(request, intent, run, check)


@answered
def rpc_game_updates(_params: dict) -> dict:
    return install_updates.start(host._registry(), broadcast=broadcast)


@answered
def rpc_game_jobs(params: dict) -> dict:
    ids = params.get("ids")
    if ids is not None and not (isinstance(ids, list) and all(isinstance(item, str) for item in ids)):
        return bad("ids is a list of request ids.")
    return {"ok": True, "jobs": jobs.status(set(ids) if ids is not None else None)}


def _choice(params: dict) -> tuple[str | None, dict | None]:
    choice, expect = params.get("choice"), params.get("expect")
    if choice is not None and choice not in install_steps.CHOICES:
        raise InstallError("BAD_CHOICE", f"Choose one of {', '.join(install_steps.CHOICES)}.")
    if expect is not None and not isinstance(expect, dict):
        raise InstallError("BAD_PARAMS", "expect is what the choice was asked about.")
    if choice is not None and choice != "keep_mine" and expect is None:
        raise InstallError("BAD_PARAMS", "A choice is sent with the expect it was asked with.")
    return choice, expect


def _conflict(params: dict) -> Conflict | None:
    """The user's choice about the game they already have from another source: ``conflict`` is ``{choice: "rename",
    holder, title?}`` (``title``: the one the user chose) or ``{choice: "overwrite", holder, revision}``
    (``revision``: the Delete plan of ``holder`` the user confirmed, so a game that changed since is refused)."""
    asked = params.get("conflict")
    if asked is None:
        return None
    if not isinstance(asked, dict) or asked.get("choice") not in install_conflict.CHOICES:
        raise InstallError("BAD_PARAMS", f"conflict's choice is one of {', '.join(install_conflict.CHOICES)}.")
    holder = asked.get("holder")
    if not valid_id(holder):
        raise InstallError("BAD_PARAMS", "conflict's holder is the library id of the game you have.")
    if asked["choice"] == "rename":
        return Conflict("rename", holder, title=_rename_title(asked.get("title")))
    revision = asked.get("revision")
    if not isinstance(revision, str) or not revision:
        raise InstallError("BAD_PARAMS", "Overwrite what the plan showed: its revision.")

    def trash(root, step):
        return deletion.delete(
            holder,
            root,
            "everything",
            revision,
            registry=host._registry(),
            workers=game_workers.BrokerWorkers(),
            games=paths.games_dir(),
            home_of=delete_rpcs.home_of,
            step=step,
        )

    return Conflict("overwrite", holder, trash=trash)


def _rename_title(title) -> str | None:
    low, high = game_card.LIMITS["title"]
    if title is None:
        return None
    if not isinstance(title, str) or not low <= len(title.strip()) <= high:
        raise InstallError("BAD_PARAMS", f"Rename's title is {low} to {high} characters.")
    return title.strip()


# -- what the shelf shows of them -----------------------------------------------------------------


def with_jobs(listed: list[dict], unavailable: list[str], entries: dict) -> None:
    """Give each game of the ``games`` answer its ``job`` (``jobs.for_games``), and list under ``unavailable`` a
    registered game whose folder is away while a job changes it (so a page does not take it for removed)."""
    by_game = jobs.for_games()
    for game in listed:
        game["job"] = by_game.get(game["id"])
    shown = {game["id"] for game in listed} | set(unavailable)
    for identifier in entries:
        if identifier not in shown and (by_game.get(identifier) or {}).get("state") == "running":
            unavailable.append(identifier)
