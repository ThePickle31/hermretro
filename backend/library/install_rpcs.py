"""The Games page's RPCs for downloaded games: reading a link, installing, updating, going back, the update check and
the jobs that carry the long ones. Declared in ``rpcs.py``; each answers only in the studio profile (``NOT_STUDIO``
elsewhere), so a job, its history and its chat all live in that profile, and never raises.

    game_inspect {link}                                        what the link holds (``installs.inspect``), synchronous
    game_install {requestId, source, commit, mode, title, identity, holder?, choice?, expect?}   a job
    game_update {requestId, id, choice?, expect?, repair?}                                       a job
    game_go_back {requestId, id, choice?, expect?}                                               a job
    game_updates {}                                            check the downloaded games that are due
    game_jobs {ids?}                                           the jobs this gateway knows
"""

from __future__ import annotations

from ..hermes import host
from . import game_workers, install_steps, install_updates, installs, jobs, layout
from .games import valid_id
from .install_git import is_commit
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
    }

    def run(job):
        options = {"workers": game_workers.BrokerWorkers(), "registry": host._registry(), "step": job.step}
        if holder is None:
            return installs.install(source, commit, mode=mode, identity=identity, **options)
        return installs.update(
            game_root(holder), source=source, commit=commit, mode=mode, choice=choice, expect=expect, **options
        )

    return started(request, intent, run, (lambda: game_root(holder)) if holder is not None else None)


@answered
def rpc_game_update(params: dict) -> dict:
    request, game = request_id(params), game_param(params)
    choice, expect = _choice(params)
    repair = params.get("repair") is True
    intent = {"kind": "update", "game": game, "choice": choice, "expect": expect, "repair": repair}

    def run(job):
        return installs.update(
            game_root(game),
            choice=choice,
            expect=expect,
            repair=repair,
            workers=game_workers.BrokerWorkers(),
            registry=host._registry(),
            step=job.step,
        )

    return started(request, intent, run, lambda: game_root(game))


@answered
def rpc_game_go_back(params: dict) -> dict:
    request, game = request_id(params), game_param(params)
    choice, expect = _choice(params)
    intent = {"kind": "go_back", "game": game, "choice": choice, "expect": expect}

    def run(job):
        return installs.go_back(
            game_root(game),
            choice=choice,
            expect=expect,
            workers=game_workers.BrokerWorkers(),
            registry=host._registry(),
            step=job.step,
        )

    return started(request, intent, run, lambda: game_root(game))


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
