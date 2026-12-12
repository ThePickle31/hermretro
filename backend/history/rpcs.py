from __future__ import annotations

from pathlib import Path

from .. import catalog
from ..hermes import host
from ..hermes.declare import rpc
from . import snapshots
from .build_refs import confirm_build_calls

logger = host.logger


def _snapshots_dir() -> Path:
    return host.data_dir() / "snapshots"


@rpc("builds")
def rpc_builds(ctx):
    def builds(params, **_kwargs):
        try:
            params = params if isinstance(params, dict) else {}
            game = str(params.get("game") or "")
            if host.game_root(game) is None:
                return {"ok": False, "code": "NO_GAME", "error": "Only a game in your library has builds."}
            stored = params.get("stored")
            bound = host.bound_game(stored, None) if isinstance(stored, str) and stored else None
            if not bound or bound["id"] != game or bound["session"]["storedId"] != stored:
                stored = None
            identity = catalog.layout.game_identity(host.game_root(game))
            listed = snapshots.list_snapshots(_snapshots_dir(), game, stored=stored, identity=identity)
            if stored:
                confirm_build_calls(host.profile_home() / "state.db", stored, listed)
            return {"ok": True, "builds": listed}
        except Exception as error:
            logger.exception("hermretro builds failed")
            return {"ok": False, "code": "ERROR", "error": f"{type(error).__name__}: {error}"}

    return builds


@rpc("build_restore")
def rpc_build_restore(ctx):
    def build_restore(params, **_kwargs):
        try:
            params = params if isinstance(params, dict) else {}
            game = str(params.get("game") or "")
            root = host.game_root(game)
            if root is None:
                return {"ok": False, "code": "NO_GAME", "error": "Only a game in your library can be restored."}
            identifier = str(params.get("id") or "")
            if not catalog.ownership.chat_allowed(root):
                return {"ok": False, "code": "NO_SOURCE", "error": "This game has no source to restore."}
            with catalog.game_card.folder_lock(root):  # never while an installed game's update replaces its files
                restored = snapshots.restore(
                    _snapshots_dir(),
                    game,
                    root,
                    identifier,
                    build_ref=params.get("buildRef"),
                    build_at=params.get("buildAt"),
                    identity=catalog.layout.game_identity(root),
                )
            if restored.get("problems"):
                return {"ok": False, "code": "PARTIAL", "error": "Some files could not be restored.", **restored}
            return {"ok": True, **restored}
        except snapshots.SnapshotError as error:
            return {"ok": False, "code": error.code, "error": str(error)}
        except Exception as error:
            logger.exception("hermretro build_restore failed")
            return {"ok": False, "code": "ERROR", "error": f"{type(error).__name__}: {error}"}

    return build_restore
