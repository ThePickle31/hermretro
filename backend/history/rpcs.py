"""The Build page's build history: the builds and build_restore RPCs over the snapshots in snapshots.py, and
the compactions RPC over the chat's stored rows (compactions.py)."""

from __future__ import annotations

from pathlib import Path

from .. import library
from ..hermes import host
from ..hermes.declare import rpc
from . import snapshots
from .build_refs import confirm_build_calls
from .compactions import compactions

logger = host.logger  # one logger for the Hermes side of the backend


def _snapshots_dir() -> Path:
    return host._data_dir() / "snapshots"


@rpc("builds")
def rpc_builds(ctx):
    """The Build page's build history for one library game: ``{game, stored?}`` → its snapshots, newest first."""

    def builds(params, **_kwargs):
        try:
            params = params if isinstance(params, dict) else {}
            game = str(params.get("game") or "")
            if host._game_root(game) is None:
                return {"ok": False, "code": "NO_GAME", "error": "Only a game in your library has builds."}
            stored = params.get("stored")
            bound = host._bound_game(stored, None) if isinstance(stored, str) and stored else None
            if not bound or bound["id"] != game or bound["session"]["storedId"] != stored:
                stored = None
            identity = library.game_identity(host._game_root(game))
            listed = snapshots.list_snapshots(_snapshots_dir(), game, stored=stored, identity=identity)
            if stored:
                confirm_build_calls(host._data_dir().parents[1] / "state.db", stored, listed)
            return {"ok": True, "builds": listed}
        except Exception as error:
            logger.exception("hermretro builds failed")
            return {"ok": False, "code": "ERROR", "error": f"{type(error).__name__}: {error}"}

    return builds


@rpc("compactions")
def rpc_compactions(ctx):
    """What each compaction of a game's Build chat put in the earlier messages' place: ``{game, stored}`` →
    ``{at, text}`` each, oldest first. Only the chat bound to the game is read."""

    def listed(params, **_kwargs):
        try:
            params = params if isinstance(params, dict) else {}
            game = str(params.get("game") or "")
            stored = params.get("stored")
            bound = host._bound_game(stored, None) if isinstance(stored, str) and stored else None
            if not bound or bound["id"] != game or bound["session"]["storedId"] != stored:
                return {"ok": False, "code": "NO_CHAT", "error": "Only a game's own Build chat can be read."}
            return {"ok": True, "compactions": compactions(host._data_dir().parents[1] / "state.db", stored)}
        except Exception as error:
            logger.exception("hermretro compactions failed")
            return {"ok": False, "code": "ERROR", "error": f"{type(error).__name__}: {error}"}

    return listed


@rpc("build_restore")
def rpc_build_restore(ctx):
    """Put a game's files back as they were at one build (``{game, id}``). The current files are kept
    first as a ``before-restore`` snapshot; the page then asks the agent to rebuild."""

    def build_restore(params, **_kwargs):
        try:
            params = params if isinstance(params, dict) else {}
            game = str(params.get("game") or "")
            root = host._game_root(game)
            if root is None:
                return {"ok": False, "code": "NO_GAME", "error": "Only a game in your library can be restored."}
            identifier = str(params.get("id") or "")
            if not library.chat_allowed(root):
                return {"ok": False, "code": "NO_SOURCE", "error": "This game has no source to restore."}
            with library.folder_lock(root):  # never while an installed game's update replaces its files
                restored = snapshots.restore(
                    _snapshots_dir(),
                    game,
                    root,
                    identifier,
                    build_ref=params.get("buildRef"),
                    build_at=params.get("buildAt"),
                    identity=library.game_identity(root),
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
