"""What the Games page's studio-only RPCs share (``install_rpcs.py``, ``delete_rpcs.py``, ``device_rpcs.py``): each
answers only in the studio profile (``NOT_STUDIO`` elsewhere), so a job, its history and its chat all live in that
profile; takes its params as an object; and never raises. The long ones are jobs (``jobs.py``) under a request id the
page chose.
"""

from __future__ import annotations

import re
from pathlib import Path

from ..hermes import api, host
from . import jobs, shelf
from .games import valid_id
from .installs import InstallError

REQUEST_ID = re.compile(r"^[A-Za-z0-9_-]{8,80}$")
NOT_STUDIO = {"ok": False, "code": "NOT_STUDIO", "error": "Games are changed in the hermretro profile only."}


def bad(message: str, code: str = "BAD_PARAMS") -> dict:
    return {"ok": False, "code": code, "error": message}


def answered(handler):
    """The RPC factory (``rpc_<name>(ctx)``, which ``rpcs.py`` declares) of ``handler(params)`` (or
    ``handler(params, ctx)`` with ``with_ctx``): the studio profile only, params a dict, and every failure an answer
    (an expected failure's own ``to_dict()``, a disk failure ``IO_ERROR``, anything else ``INTERNAL``)."""
    return _answer(handler, with_ctx=False)


def answered_with_ctx(handler):
    """``answered`` for a handler that reads the RPC's context too (``handler(params, ctx)``)."""
    return _answer(handler, with_ctx=True)


def _answer(handler, *, with_ctx: bool):
    def answer(ctx):
        def rpc(params, **_kwargs):
            if not host.serves_studio(ctx):
                return NOT_STUDIO
            if not isinstance(params, dict):
                return bad("The params must be an object.")
            try:
                return handler(params, ctx) if with_ctx else handler(params)
            except Exception as error:  # noqa: BLE001 - an RPC answers; the page shows the sentence as it is
                return jobs.failure(error)

        return rpc

    return answer


def broadcast(event: str, payload: dict) -> None:
    api.broadcast(event, payload)


def request_id(params: dict) -> str:
    request = params.get("requestId")
    if not isinstance(request, str) or not REQUEST_ID.match(request):
        raise InstallError("BAD_PARAMS", "Each change needs its own requestId.")
    return request


def game_param(params: dict, key: str = "id") -> str:
    game = params.get(key)
    if not valid_id(game):
        raise InstallError("BAD_PARAMS", f"{key} is the game's library id.")
    return game


def game_root(game: str) -> Path:
    """The folder of the library game ``game``: ``NO_GAME`` when the library has none, or its folder is gone."""
    entry = host._registry().get(game)
    root = shelf.registered_root(entry) if entry else None
    if root is None:
        raise InstallError("NO_GAME", "This game is not in the library any more.")
    return root


def title_of(game: str) -> str | None:
    entry = host._registry().get(game) or {}
    return entry.get("title") if isinstance(entry.get("title"), str) else None


def started(request: str, intent: dict, run, check) -> dict:
    """Start the job ``request`` (``jobs.start``) and answer its record."""
    title = intent.get("title") or title_of(intent["game"])
    return {"ok": True, "job": jobs.start(request, intent, run, title=title, check=check, broadcast=broadcast)}
