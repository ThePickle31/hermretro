"""The helpers every feature's Hermes side shares, and the engine tool handler.

Shared helpers (the data folder, the profile, the library registry, the chat's project, the broker client,
subagent tracking, ``engine_call`` for a plugin tool that calls the engine, and for a post_tool_call hook an engine tool's result payload and its library game) live here; feature modules call them as ``host.<name>`` at call time, so one
``mock.patch.object(host, ...)`` reaches every module. The approval hook is declared in hooks.py, the engine
tools in tools.py, the prompt section and skills in prompt.py. Each feature declares its own RPCs, tools and
hooks in its folder (backend/hermes/declare.py).

Handlers run wherever Hermes dispatches tools (gateway, plugin host or an isolated
turn process). They hold no state of their own: every call goes to the broker.
"""

from __future__ import annotations

import json
import logging
import os
import secrets
import threading
import time
from pathlib import Path

from .. import benchmark, library
from ..system import paths, profiles
from . import api as hermes_api, chat_state, contracts, results

# try_connect is used by the feature modules as host.try_connect, so a test's patch here reaches them.
from ..broker import (  # noqa: F401 - used as host.try_connect (above)
    BrokerRestarting,
    BrokerUnavailable,
    OtherCopyBusy,
    ensure_broker,
    try_connect,
)

logger = logging.getLogger(__name__)

_APPROVAL_TOOLS = {"chromatic_flash", "chromatic_play", "chromatic_setup", "chromatic_device_capture"}
# Asks for every push, hardware or not (_publish_approval).
PUBLISH_TOOL = "chromatic_game_publish"
# The capture actions that open the physical device's feed; the others read or close what is already open.
_CAPTURE_APPROVAL_ACTIONS = {"connect", "start_recording"}

# Runtime session ids of delegated subagents alive in this process. The subagent_start hook and
# the child's tool calls run in the same process, so this is host-observed, not model-supplied.
_child_sessions: dict[str, float] = {}
_child_lock = threading.Lock()


def _data_dir() -> Path:
    return hermes_api.plugin_data_dir(paths.PLUGIN_ID)


def _profile_identity() -> str:
    """Canonical identity of the active Hermes profile: its plugin data directory."""
    return str(_data_dir().resolve())


def serving_profile(ctx) -> str:
    """The name of the profile a plugin context serves (``ctx.profile_name``; an older Hermes without it: the profile
    whose folder holds the plugin's data folder)."""
    try:
        return ctx.profile_name
    except Exception:  # noqa: BLE001 - an older Hermes without it: the plugin's data folder names the profile
        return profiles.profile_name(_data_dir().parents[1])


def serves_studio(ctx) -> bool:
    """Whether a plugin context serves the studio profile (``profiles.is_studio``): the only one where the agent half
    registers and the studio-only RPCs answer."""
    return profiles.is_studio(serving_profile(ctx))


def _attach_images() -> bool:
    """Whether the active model route takes images inside tool results.

    Hermes has no public helper for this yet; core tools share this private gate. Any failure
    means "do not attach", and the saved files still carry the images."""
    return hermes_api.tool_results_take_images()


def _is_child(session_id: str) -> bool:
    with _child_lock:
        return bool(session_id) and session_id in _child_sessions


def on_subagent_start(child_session_id=None, **_kwargs):
    if child_session_id:
        with _child_lock:
            _child_sessions[str(child_session_id)] = time.time()
            for stale in sorted(_child_sessions, key=lambda key: _child_sessions[key])[:-512]:
                del _child_sessions[stale]


def on_subagent_stop(child_session_id=None, **_kwargs):
    if child_session_id:
        with _child_lock:
            _child_sessions.pop(str(child_session_id), None)


def _deliver(response: dict, name: str, context: str | None = None, extra: dict | None = None):
    """Shape a broker response for the model, with ``context`` (``chat_state``'s note after a compaction) and
    ``extra`` (``results.encode``). By now the tool has already run, so a failure here (for example the frames folder
    cannot be written) must not read as "the tool did not run"."""
    try:
        return results.encode(response, name, _data_dir() / "frames", _attach_images(), context, extra)
    except Exception as error:
        logger.exception("Chromatic tool %s ran but its result could not be fully delivered", name)
        problem = f"{type(error).__name__}: {error}"
    try:
        plain = results.encode(response, name, None, False, context, extra)  # the same, without saving images
        payload = json.loads(plain) if isinstance(plain, str) else None
        if isinstance(payload, dict):
            payload["deliveryProblem"] = (
                "The tool ran. Its images could not be saved or attached "
                f"({problem}); the rest of the result is complete."
            )
            return json.dumps(payload)
        return plain
    except Exception:
        logger.exception("Chromatic tool %s: plain delivery failed too", name)
        if response.get("denied") or not (response.get("ok") or response.get("dispatched")):
            return json.dumps(
                {
                    "error": f"hermretro could not report why this call did not run ({problem}).",
                    "code": "ADAPTER_ERROR",
                    "dispatched": False,
                    "nextStep": results.ADAPTER_ERROR_NEXT_STEP,
                }
            )
        return json.dumps(
            {
                "error": f"The tool ran, but hermretro could not deliver its result ({problem}).",
                "code": "RESULT_NOT_DELIVERED",
                "dispatched": True,
                "nextStep": "The operation was sent to the engine. Inspect current state before deciding what to "
                "do; do not simply repeat it.",
            }
        )


# How many numbered folders a new game tries when other chats keep taking the free one.
NAME_ATTEMPTS = 5

# How long, in all, a tool call waits for a broker of older code to finish its work after an update (it then stops,
# and this call starts the new one), and how often it asks.
RESTART_WAIT = 120.0
RESTART_POLL = 1.0


def _broker_for_call():
    """The broker for an engine tool call. While one of older code finishes its work and makes way, this waits for the
    next one, up to RESTART_WAIT in all; a connection lost meanwhile is part of that handoff."""
    deadline = time.monotonic() + RESTART_WAIT
    restarting = None
    while True:
        try:
            return ensure_broker(deadline=deadline)
        except OtherCopyBusy:
            raise
        except BrokerRestarting as error:
            if not error.waits:
                raise
            restarting = error
        except BrokerUnavailable:
            if restarting is None:
                raise
        if deadline - time.monotonic() <= RESTART_POLL:
            raise restarting
        time.sleep(RESTART_POLL)


def _destination_taken(response: dict) -> bool:
    result = response.get("result") if response.get("ok") else None
    structured = (result or {}).get("structuredContent")
    return bool(result and result.get("isError") and isinstance(structured, dict)) and (
        structured.get("code") == "PROJECT_ALREADY_EXISTS"
    )


_STAY_IN_TOOLS = (
    "Do not build, play or edit the game outside the chromatic tools while they are unavailable, and do not "
    "save a workaround as a skill."
)


def _broker_activity(ids: list[str]) -> dict:
    if not ids:
        return {}
    client, _ = try_connect(paths.runtime_dir())
    if client is None:
        return {}
    try:
        with client:
            return client.request({"op": "activity", "profile": _profile_identity(), "ids": ids, "limit": 1})
    except (BrokerUnavailable, ValueError):
        return {}


def other_copy_busy(error: OtherCopyBusy, conversation_id: str, session_id: str) -> dict:
    """The answer when another copy of the plugin's broker still runs games: whether one of them is this very
    chat's (hermretro's folder changed while the chat was working), only other chats', or, when that copy cannot
    be asked (an older version), unknown."""
    own = None
    ids = [value for value in (conversation_id, session_id) if value]
    answer = _broker_activity(ids)
    if answer.get("ok"):
        own = answer.get("matched") == "chat" and bool((answer.get("lane") or {}).get("alive"))
    where = f" ({error.plugin_root})" if error.plugin_root else ""
    if own:
        message = (
            f"This chat's game is still open in another copy of hermretro{where}: hermretro's plugin folder changed "
            "while this chat was working, and that copy keeps the chat's game until it has been idle for a while "
            "(longer while its player is open). Nothing was run."
        )
        next_step = "Tell the user the game tools are paused for that reason, and stop. " + _STAY_IN_TOOLS
    elif own is False:
        message = str(error) + " Nothing was run."
        next_step = (
            "Tell the user another copy of hermretro is running games in other chats and that the game tools work "
            "here once that copy has let go of them, some minutes after those games are closed, and stop: do not "
            "wait or sleep for it, and call the tool again only when the user asks. " + _STAY_IN_TOOLS
        )
    else:
        message = (
            str(error) + " One of those may be this chat's own game, if hermretro's plugin folder changed while it "
            "was working. Nothing was run."
        )
        next_step = (
            "Tell the user the game tools are paused until that copy of hermretro has let go of its games, some "
            "minutes after they are closed, and stop: do not wait or sleep for it. " + _STAY_IN_TOOLS
        )
    return {"error": message, "code": "UNAVAILABLE", "dispatched": False, "nextStep": next_step}


def engine_call(tool: str, args: dict, kwargs: dict, policy: dict | None = None) -> tuple[dict, str | None]:
    """Send one engine tool call (``tool``, its engine name) to the broker as the chat that Hermes's tool ``kwargs``
    name, and fold the answer into the chat's state: ``(the broker's response, chat_state's note for the result)``.
    ``policy`` holds the plugin settings the broker applies (hardware, the live player, the scratch folder); a plugin
    tool calling engine tools that use none of them passes none. Raises OtherCopyBusy, BrokerRestarting and
    BrokerUnavailable."""
    conversation_id = str(kwargs.get("conversation_id") or "")
    session_id = str(kwargs.get("session_id") or "")
    owner = {"profile": _profile_identity(), "conversation_id": conversation_id} if conversation_id else None
    origin = {
        "session_id": session_id,
        "task_id": str(kwargs.get("task_id") or ""),
        "delegated": _is_child(session_id),
    }
    ids = [conversation_id, session_id]
    refused = benchmark.hardware_refusal(ids, tool)
    if refused is not None:
        return {"denied": {"code": refused[0], "message": refused[1]}}, None
    # A benchmark run's game is made in its run's folder, whatever the model asked for.
    run_game = benchmark.destination(ids) if tool in contracts.CREATORS else None
    if run_game is not None:
        args = {**args, "destinationPath": run_game}
    # New games live in the Studio's games folder unless the user asked for another place.
    automatic = tool in contracts.CREATORS and not args.get("destinationPath")
    with _broker_for_call() as client:
        for _attempt in range(NAME_ATTEMPTS):
            if automatic:
                paths.games_dir(create=True)
                args = {**args, "destinationPath": contracts.default_destination(args.get("name"))}
            response = client.call(owner, tool, args, origin=origin, policy=policy or {})
            # Two chats making games of the same name can both pick the same free folder; the
            # engine refuses the second, which then takes the next free number.
            if not (automatic and _destination_taken(response)):
                break
    if conversation_id and session_id and session_id != conversation_id and not origin["delegated"]:
        try:  # a game's conversation keeps its game when compression rotates the session id
            _registry().note_alias(_profile_identity(), conversation_id, session_id)
        except Exception:
            logger.debug("hermretro: could not record the session alias", exc_info=True)
    context = chat_state.engine_result(
        tool,
        args,
        response,
        session_id=session_id,
        conversation_id=conversation_id,
        project=lambda: _chat_project(conversation_id, session_id),
    )
    return response, context


def make_tool_handler(ctx, tool: dict):
    original = tool["name"]
    name = contracts.hermes_name(original)

    def handler(args: dict, **kwargs) -> object:
        conversation_id = str(kwargs.get("conversation_id") or "")
        session_id = str(kwargs.get("session_id") or "")
        try:
            policy = {
                "hardware_enabled": bool(ctx.get_config("hardware_enabled", False)),
                "live_player": bool(ctx.get_config("live_player", True)),
            }
            args = args if isinstance(args, dict) else {}
            if original == "scene_apply" and "operationsPath" in args:
                # The broker reads an operations file only from the project or this profile's scratch folder.
                scratch = hermes_api.scratch_dir()
                policy["scratch_dir"] = str(scratch) if scratch else None
            response, context = engine_call(original, args, kwargs, policy)
            extra = _build_extra(response, args, conversation_id, session_id) if original == "rom_build" else None
            return _deliver(response, name, context, extra)
        except OtherCopyBusy as error:
            return json.dumps(other_copy_busy(error, conversation_id, session_id))
        except BrokerRestarting as error:
            return json.dumps(broker_restarting(error))
        except BrokerUnavailable as error:
            return json.dumps(broker_unavailable(error))
        except Exception as error:  # a handler must never raise
            logger.exception("Chromatic tool %s failed in the host adapter", name)
            return json.dumps(
                {
                    "error": f"hermretro adapter error: {type(error).__name__}: {error}",
                    "code": "ADAPTER_ERROR",
                    "nextStep": results.ADAPTER_ERROR_NEXT_STEP,
                }
            )

    return handler


def _build_extra(response: dict, args: dict, conversation_id: str, session_id: str) -> dict | None:
    """After a successful build of the game's ROM, the checks of its test plan whose results it left on an earlier
    ROM (``library.after_build``, given the build's arguments and the ROM it made), as the result's ``testPlan``.
    Never raises: the build has already run."""
    try:
        result = response.get("result") if response.get("ok") else None
        structured = (result or {}).get("structuredContent")
        if not isinstance(structured, dict) or result.get("isError") or structured.get("success") is not True:
            return None
        root = structured.get("projectRoot") or _chat_project(conversation_id, session_id)
        built = library.built_rom_sha256(structured)
        left = library.after_build(Path(root), args, built) if isinstance(root, str) and root else None
        return {"testPlan": left} if left else None
    except Exception:
        logger.debug("hermretro: could not read the test plan after a build", exc_info=True)
        return None


def broker_restarting(error: BrokerRestarting) -> dict:
    """The answer while a broker of older code makes way for this one after an update."""
    again = "in a minute" if error.waits else "in a few minutes; if it still answers this, tell the user"
    return {
        "error": f"{error} Nothing was run.",
        "code": "RESTARTING",
        "dispatched": False,
        "nextStep": f"Call it again {again}. Do not stop or restart hermretro's background processes yourself. "
        + _STAY_IN_TOOLS,
    }


def broker_unavailable(error: BrokerUnavailable) -> dict:
    """The answer when the broker cannot run engine tools on this machine."""
    return {
        "error": str(error),
        "code": "UNAVAILABLE",
        "dispatched": False,
        "nextStep": "Load the skill hermretro:setup for how to prepare this machine. " + _STAY_IN_TOOLS,
    }


# -- the games library, shared by the RPC and tool modules ---------------------------


def _registry() -> library.Registry:
    return library.Registry(paths.library_dir())


def _game_root(identifier) -> Path | None:
    entry = _registry().get(identifier) if library.valid_id(identifier) else None
    root = Path(entry["projectRoot"]) if entry else None
    return root if root is not None and root.is_dir() else None


def _chat_binding(conversation_id: str, session_id: str) -> tuple[str | None, dict | None]:
    """What this chat is on the Build page: ``("game", entry)``, ``("pending", record)`` (a New Game conversation
    whose project does not exist yet) or ``(None, None)``."""
    ids = [value for value in (conversation_id, session_id) if value]
    return _registry().binding_for(_profile_identity(), ids) if ids else (None, None)


def _bound_game(conversation_id: str, session_id: str) -> dict | None:
    """The library entry of the game whose Build conversation this chat is, or None (not a game's chat)."""
    kind, entry = _chat_binding(conversation_id, session_id)
    return entry if kind == "game" and isinstance(entry, dict) else None


def _chat_project(conversation_id: str, session_id: str) -> str | None:
    """The project this chat works on: the game whose Build conversation it is, else its broker lane's
    selection (memory only, never starts the broker or a worker), else the library game whose chat link is
    this conversation. A game's own chat always answers its game, so no other game can stand in for it."""
    ids = [value for value in (conversation_id, session_id) if value]
    if not ids:
        return None
    bound = _bound_game(conversation_id, session_id)
    if bound is not None and isinstance(bound.get("projectRoot"), str):
        return bound["projectRoot"]
    answer = _broker_activity(ids)
    if answer.get("ok") and answer.get("matched") == "chat":
        root = (answer.get("lane") or {}).get("project_root")
        if isinstance(root, str) and root:
            return root
    here = _profile_identity()
    linked = [
        entry
        for entry in _registry().load()["games"].values()
        if isinstance(entry, dict)
        and isinstance(entry.get("chat"), dict)
        and entry["chat"].get("profile") in (None, here)
        and (entry["chat"].get("conversationId") in ids or entry["chat"].get("sessionId") in ids)
    ]
    linked.sort(key=lambda entry: -(entry.get("updatedAt") or 0))
    return linked[0]["projectRoot"] if linked and isinstance(linked[0].get("projectRoot"), str) else None


# -- what a post_tool_call hook reads: an engine tool's result and the library game it touched ---------


def tool_result_payload(result) -> dict | None:
    """A tool result as the model saw it, as a dict: the JSON text parsed, or the multimodal envelope's text
    summary parsed; None when it is neither (a hook gets ``result`` exactly as Hermes delivered it)."""
    if isinstance(result, dict) and result.get("_multimodal"):
        result = result.get("text_summary")
    if isinstance(result, str):
        try:
            result = json.loads(result)
        except ValueError:
            return None
    return result if isinstance(result, dict) else None


def library_game_for(candidates) -> tuple[str, Path] | None:
    """``(game id, real project root)`` of the library game whose project is, or most closely contains, the first of
    ``candidates`` that is in one (paths from the result, the arguments, the chat; non-strings are skipped), or None.
    The deepest root wins, so a project inside another game's folder is never taken for that game."""
    roots = []
    for entry in _registry().load()["games"].values():
        if isinstance(entry, dict) and isinstance(entry.get("projectRoot"), str):
            try:
                roots.append(Path(os.path.realpath(entry["projectRoot"])))
            except (OSError, ValueError):
                continue
    for candidate in candidates:
        if not isinstance(candidate, str) or not candidate:
            continue
        try:
            real = Path(os.path.realpath(candidate))
        except (OSError, ValueError):
            continue
        holding = [root for root in roots if (real == root or root in real.parents) and root.is_dir()]
        if holding:
            root = max(holding, key=lambda path: len(path.parts))
            return library.game_id(root), root
    return None


# -- hooks -------------------------------------------------------------------------


def make_pre_tool_call(ctx):
    def pre_tool_call(tool_name=None, args=None, **_kwargs):
        """Send every publish to GitHub and every hardware-changing call through Hermes's own human-approval gate.
        Denial, timeout or nobody to ask all leave the tool unrun. (The vendor download's approval is setup's:
        setup/hooks.py.)"""
        if tool_name == PUBLISH_TOOL:
            return _publish_approval(args if isinstance(args, dict) else {}, _kwargs)
        if tool_name not in _APPROVAL_TOOLS or not ctx.get_config("hardware_enabled", False):
            return None  # disabled hardware is refused by the broker; nothing to approve
        args = args or {}
        if tool_name == "chromatic_device_capture":
            return _capture_approval(args)
        if tool_name == "chromatic_flash":
            message = (
                "Write a ROM to the cartridge in the connected Chromatic. Existing cartridge game data is "
                f"erased, saves may be lost and no backup is made. ROM: {args.get('romPath')} "
                f"({args.get('expectedSizeBytes')} bytes, SHA-256 {args.get('expectedSha256')})."
            )
        elif tool_name == "chromatic_play":
            message = (
                "Stream a host-emulated demo to the connected Chromatic. This loads a streaming image into "
                f"the device; it does not write the cartridge. ROM: {args.get('romPath')}."
            )
        else:
            message = (
                "Chromatic device setup: " + str(args.get("command")) + ". Installing drivers changes "
                "system USB access; cartridge detection reconfigures the device."
            )
        # A unique rule key per request, so one approval can never cover a later or different operation.
        detail = json.dumps(
            [args.get(key) for key in ("requestId", "command", "romPath", "expectedSizeBytes", "expectedSha256")],
            default=str,
        )  # unambiguous: a path may itself contain a separator
        return {"action": "approve", "message": message, "rule_key": f"hermretro:{tool_name}:{detail}"}

    return pre_tool_call


def _publish_approval(args: dict, kwargs: dict):
    """A push to GitHub asks every time, whatever ``hardware_enabled`` says: the message names what goes out (read
    from the chat's game, ``library.publish_preview``), and the rule key is this tool call's own, so neither "session"
    nor "always" covers another push. ``check`` changes nothing on GitHub and does not ask."""
    if args.get("action") != "push":
        return None
    bound = None
    try:
        bound = _bound_game(str(kwargs.get("conversation_id") or ""), str(kwargs.get("session_id") or ""))
        root = Path(bound["projectRoot"]) if bound and isinstance(bound.get("projectRoot"), str) else None
        planned = library.publish_preview(root, args) if root is not None and root.is_dir() else {}
    except Exception:  # the prompt still asks; the tool refuses what it cannot read
        logger.debug("hermretro: could not read the publish for its approval", exc_info=True)
        planned = {}
    title = (bound or {}).get("title") or "this chat's game"
    message = (
        f"Publish {title} with its source to GitHub, as public files anyone can read. "
        f"Repository: {planned.get('repo') or args.get('repo') or 'not named'}; "
        f"version: {planned.get('version') or 'unknown'}; licence: {planned.get('licence') or args.get('license')}; "
        f"changelog: {json.dumps(str(args.get('changes') or ''))}; files: {planned.get('files', 'unknown')}."
    )
    call = str(kwargs.get("tool_call_id") or "") or secrets.token_hex(16)
    return {"action": "approve", "message": message, "rule_key": f"hermretro:{PUBLISH_TOOL}:{call}"}


def _capture_approval(args):
    """Watching or recording the device writes nothing to it, but still asks every time. A fresh rule key keeps
    Hermes's session and permanent approval choices from covering a later capture."""
    action = args.get("action")
    if not isinstance(action, str) or action not in _CAPTURE_APPROVAL_ACTIONS:
        return None  # a malformed action is the engine's to refuse
    if action == "connect":
        selection = args.get("selection") if isinstance(args.get("selection"), dict) else {}
        feed = "video and audio" if selection.get("audioId") else "video"
        message = f"Watch the connected Chromatic's USB {feed} feed ({selection.get('videoLabel')})."
    else:
        duration = args.get("durationMs")
        if isinstance(duration, bool) or not isinstance(duration, (int, float)):
            duration = 180_000  # the engine's default is 3 minutes
        message = (
            f"Record the connected Chromatic's USB feed (video, and audio when connected) for up to "
            f"{duration / 1000:g} s."
        )
    return {
        "action": "approve",
        "message": message,
        "rule_key": f"hermretro:chromatic_device_capture:request:{secrets.token_hex(16)}",
    }
