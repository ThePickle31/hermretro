"""The Games page's Delete (``deletion.py``). Declared in ``rpcs.py``; studio profile only (``studio_rpcs``).

game_delete {action: "plan", id}                                 what each choice would do, synchronous
game_delete {action: "delete", requestId, id, part, revision}    a job (kind ``delete``)
"""

from __future__ import annotations

from pathlib import Path

from ..hermes import host
from ..system import paths
from . import deletion, game_workers
from .studio_rpcs import answered, bad, game_param, game_root, request_id, started


def _home_of(profile) -> Path:
    """The profile home of a binding's profile identity (its plugin data folder); this profile's for none."""
    identity = Path(profile) if isinstance(profile, str) and profile else host._data_dir()
    return identity.parents[1]


@answered
def rpc_game_delete(params: dict) -> dict:
    action, game = params.get("action"), game_param(params)
    if action == "plan":
        root = game_root(game)
        registry = host._registry()
        return {"ok": True, **deletion.plan(game, root, registry.load(), games=paths.games_dir(), home_of=_home_of)}
    if action != "delete":
        return bad("action is plan or delete.")
    request, part, revision = request_id(params), params.get("part"), params.get("revision")
    if part not in deletion.PARTS:
        return bad(f"part is one of {', '.join(deletion.PARTS)}.")
    if not isinstance(revision, str) or not revision:
        return bad("Delete what the plan showed: its revision.")
    intent = {"kind": "delete", "game": game, "part": part, "revision": revision}

    def run(job):
        return deletion.delete(
            game,
            game_root(game),
            part,
            revision,
            registry=host._registry(),
            workers=game_workers.BrokerWorkers(),
            games=paths.games_dir(),
            home_of=_home_of,
            step=job.step,
        )

    return started(request, intent, run, lambda: game_root(game))
