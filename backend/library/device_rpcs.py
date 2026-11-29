"""The Games page's Install on Chromatic: a button and hermretro's own confirm dialog, asked every time, with no chat
and no agent turn. Declared in ``rpcs.py``; studio profile only (``studio_rpcs``). Every action is synchronous and
reads ``hardware_enabled`` from its own RPC's profile; the broker does the rest (``backend/broker/page_flash.py``),
and only this RPC reaches it, on the user-only socket.

    device_install {action: "devices", game}            a session and the Chromatics found (``NO_DEVICE``)
    device_install {action: "confirm", session, choice}  the game read again: the dialog's facts and its confirmation
    device_install {action: "flash", session, confirm}   the write (``CONFIRM_INVALID``, ``CONFIRM_STALE``, ...)
    device_install {action: "status"}                    the session and every game's newest page flash
    device_install {action: "cancel", session}           end a session that is not writing
    device_install {action: "check", game}               ask again how an ``unknown`` flash ended

The ROM is never named here: the broker reads it from the game's own records (``flash_rules``).
"""

from __future__ import annotations

from ..broker import page_flash_request
from ..hermes import host
from . import flash_rules, layout
from .studio_rpcs import answered_with_ctx, bad, game_param, game_root

ACTIONS = ("devices", "confirm", "flash", "status", "cancel", "check")


def _broker(action: str, **fields) -> dict:
    """The broker's answer to the page flash's ``action``, as an RPC answer."""
    try:
        client = host.ensure_broker()
        with client:
            answer = page_flash_request(client, action, **fields)
    except (host.BrokerUnavailable, OSError, ValueError) as error:
        return {"ok": False, "code": "BROKER", "error": f"hermretro's game tools could not be reached: {error}"}
    denied = answer.get("denied")
    if isinstance(denied, dict):
        return {"ok": False, "code": denied.get("code") or "BROKER", "error": denied.get("message") or "No answer."}
    if answer.get("ok") is not True and "code" not in answer:
        return {"ok": False, "code": "BROKER", "error": answer.get("error") or "No answer."}
    return answer


def _hardware(ctx) -> bool:
    return bool(ctx.get_config("hardware_enabled", False))


@answered_with_ctx
def rpc_device_install(params: dict, ctx) -> dict:
    action = params.get("action")
    if action not in ACTIONS:
        return bad(f"action is one of {', '.join(ACTIONS)}.")
    profile = host._profile_identity()
    if action == "status":
        return _broker("status")
    if action in ("devices", "check"):
        game = game_param(params, "game")
        root = game_root(game)
        if action == "check":
            return _broker("check", identity=layout.game_identity(root))
        if not _hardware(ctx):
            return {
                "ok": False,
                "code": "HARDWARE_DISABLED",
                "error": "Turn on Chromatic hardware in hermretro's settings.",
            }
        entry = host._registry().get(game) or {}
        found = flash_rules.checked(root, entry.get("lastBuild"))
        if not found["ok"]:
            return found
        return _broker("devices", game=game, root=str(root), profile=profile, hardware_enabled=True)
    session = params.get("session")
    if not isinstance(session, str) or not session:
        return bad("session is the install the dialog opened.")
    if action == "cancel":
        return _broker("cancel", session=session)
    if action == "confirm":
        return _broker("confirm", session=session, choice=str(params.get("choice") or ""), profile=profile)
    confirm = params.get("confirm")
    if not isinstance(confirm, str) or not confirm:
        return bad("confirm is the confirmation the dialog was given.")
    return _broker("flash", session=session, confirm=confirm, profile=profile, hardware_enabled=_hardware(ctx))
