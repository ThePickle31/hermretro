"""``chromatic_playtest``: bind the game's test-plan checks to recorded attempts and replay every bound check on the
game's ROM as it is now (``playtest.py``, ``playtest_run.py``). Taken into ``tools.py``'s TOOLS."""

from __future__ import annotations

import base64
import json
from pathlib import Path

from ..hermes import contracts, host, results
from ..hermes.declare import Tool
from . import finish_run, plan_checks, playtest, playtest_goals, playtest_run
from .tool_args import tool_error, tool_project

logger = host.logger

ACTIONS = ("run", "bind", "unbind")
BOUND = (
    "chromatic_playtest {} replays every bound check on the game's ROM as it is now: run it after every rebuild "
    "instead of replaying by hand."
)

# One check's ID in the test plan, and where in a recording it passed and how its replay is judged: a bind takes
# them at its top level for one check, or as each item of bindings.
CHECK = {
    "type": "string",
    "minLength": 1,
    "maxLength": plan_checks.MAX_CHECK_ID,
    "description": "The check's ID in the test plan, e.g. 'T3'.",
}
BRANCH = {
    "type": "string",
    "pattern": "^branch-[0-9]{4,}$",
    "description": "The attempt's branch to replay; default its current branch.",
}
TO_ACTION_INDEX = {
    "type": "integer",
    "minimum": 0,
    "description": "Replay the attempt's actions up to this one, the recordingSpan's toActionIndex where the check "
    "passed; default all of them. Leave it out for F1, which replays the whole run.",
}
EXPECT = {
    "type": "object",
    "additionalProperties": False,
    "description": "What the replay must end in.",
    "properties": {
        "frames": {
            "type": "string",
            "enum": list(playtest.FRAMES),
            "description": "match: every frame as recorded (the default without scene or variables).",
        },
        "scene": {
            "type": "string",
            "minLength": 1,
            "maxLength": playtest.MAX_NAME,
            "description": "The scene's name where the inputs end.",
        },
        "variables": {
            "type": "object",
            "maxProperties": playtest.MAX_VARIABLES,
            "additionalProperties": {"type": "integer", "minimum": -32768, "maximum": 65535},
            "description": "Variable names (or symbols) and their values where the inputs end.",
        },
    },
}
REACH_PARAMETERS = next(
    schema["parameters"] for schema in contracts.hermes_schemas() if schema["name"] == "chromatic_emulator_reach"
)
REACH = {
    "type": "array",
    "minItems": 1,
    "maxItems": playtest_goals.MAX_STEPS,
    "description": "Instead of a recording: chromatic_emulator_reach requests played in order from power-on and "
    "searched again on every build.",
    "items": {
        "type": "object",
        "additionalProperties": False,
        "required": ["goal"],
        "properties": {
            **{name: REACH_PARAMETERS["properties"][name] for name in sorted(playtest_goals.STEP_FIELDS)},
            "budget": {
                **REACH_PARAMETERS["properties"]["budget"],
                "description": "Search length in emulated frames: normal 360000 (default), extended 1440000.",
            },
        },
    },
}

PLAYTEST_TOOL = {
    "name": "chromatic_playtest",
    "description": (
        "Run the game's test plan (docs/game/TEST-PLAN.md) on its ROM as it is now. Each check can be bound to a "
        "recorded attempt that shows it passing: action 'bind' with check, the recording (its recordingPath or "
        "session id, from a fresh boot with recording:{}), toActionIndex (the recordingSpan's toActionIndex of the "
        "step where the check passed; required while the recording is still being made) and expect: frames 'match' "
        "(the default: every frame as recorded) or a scene and variable values where the inputs end (read in source "
        "debug mode, so frames may change). To bind several checks one recording passed, give bindings instead of "
        "check and its fields: one item per check with its own branchId and toActionIndex (the recordingSpan's of "
        "the step where it passed) and expect, all bound at once or none. F1 binds a whole run stopped with outcome "
        "passed. A check whose Then is a state binds reach instead of a recording: the chromatic_emulator_reach steps "
        "(goal, avoid, toward, budget) that reached it from a fresh boot, searched again on every build, so a moved "
        "level does not break it; a run answers its reason (tooHard; unjudged, stale, unavailable), step and "
        "margins, and one contact sheet of the routes. Binding again replaces the check's binding and its result. "
        "Action 'run' (the default) replays every bound check with chromatic_emulator_replay and answers passed, "
        "sampled (frames matched where the recording kept them), failed or error (it could not be judged) for each, "
        "with the first differing frame, the state it ended in and the saved images; F1's replay is recorded and "
        "finished in the same call, and finishRun names it when it passed or failed. Run it after every rebuild "
        "instead of replaying by hand; chromatic_build_report holds its checks to the last results on this ROM. "
        "Replaying a recorded check ends the emulator session (endedSession names it) and leaves the last replay's "
        "open; goal checks run in an emulator of their own. It never touches a device."
    ),
    "parameters": {
        "type": "object",
        "properties": {
            "action": {"type": "string", "enum": list(ACTIONS), "description": "run (default), bind or unbind."},
            "check": {**CHECK, "description": "bind, unbind: the check's ID in the test plan, e.g. 'T3'."},
            "recording": {
                "type": "string",
                "minLength": 1,
                "maxLength": 4096,
                "description": "bind: the recordingPath (or session id) of the attempt that passed the checks.",
            },
            "branchId": {**BRANCH, "description": "bind: " + BRANCH["description"]},
            "toActionIndex": {**TO_ACTION_INDEX, "description": "bind: " + TO_ACTION_INDEX["description"]},
            "expect": {**EXPECT, "description": "bind: " + EXPECT["description"]},
            "reach": {**REACH, "description": "bind: " + REACH["description"]},
            "bindings": {
                "type": "array",
                "minItems": 1,
                "maxItems": plan_checks.MAX_CHECKS,
                "description": "bind, instead of check and its fields: the checks the recording passed, each with its own.",
                "items": {
                    "type": "object",
                    "additionalProperties": False,
                    "required": ["check"],
                    "properties": {
                        "check": CHECK,
                        "branchId": BRANCH,
                        "toActionIndex": TO_ACTION_INDEX,
                        "expect": EXPECT,
                        "reach": REACH,
                    },
                },
            },
            "checks": {
                "type": "array",
                "maxItems": plan_checks.MAX_CHECKS,
                "items": {"type": "string", "minLength": 1, "maxLength": plan_checks.MAX_CHECK_ID},
                "description": "run: only these bound checks; default every bound check.",
            },
            "project": {
                "type": "string",
                "maxLength": 4096,
                "description": "Optional absolute project folder. Default: this chat's current project.",
            },
        },
        "additionalProperties": False,
    },
}
FIELDS = {
    "run": {"action", "checks", "project"},
    "bind": {"action", "recording", "bindings", "reach", "project", *playtest.ITEM_FIELDS},
    "unbind": {"action", "check", "project"},
}


def _saved(result: dict) -> list[str]:
    """The replay's images, saved where every engine result's images are."""
    return [image["path"] for image in results.save_images(result, host._data_dir() / "frames")]


class _Engine:
    """Engine calls as this chat, keeping what the answer must carry from them: the broker's notices and, after a
    compaction, where the chat stands (the first engine result after it carries that note)."""

    def __init__(self, kwargs: dict):
        self.kwargs = kwargs
        self.context: str | None = None
        self.notices: list[str] = []

    def __call__(self, tool: str, arguments: dict) -> dict:
        response, context = host.engine_call(tool, arguments, self.kwargs)
        self.context = context or self.context
        if response.get("notice") and response["notice"] not in self.notices:
            self.notices.append(response["notice"])
        return response

    def answer(self, payload: dict) -> str:
        """``payload`` as the tool answers it: the note first, as an engine result has it, and the notices."""
        leading = {results.CONTEXT_KEY: self.context} if self.context else {}
        notices = {"notice": " ".join(self.notices)} if self.notices else {}
        return json.dumps({**leading, **payload, **notices})


def _run(root: str, args: dict, engine: _Engine) -> str:
    only = args.get("checks")
    if only is not None and not (isinstance(only, list) and all(isinstance(value, str) for value in only)):
        return tool_error("checks must be a list of check IDs.", "INVALID_ARGUMENTS")
    answer, why = playtest_run.run(Path(root), engine, _saved, only)
    if why:
        return engine.answer(
            {
                "ok": False,
                "error": why,
                "code": "NOT_RUN",
                "nextStep": "Nothing was kept. Do what the error says, then call chromatic_playtest again.",
            }
        )
    sheet = (answer.get("smoke") or {}).get("sheet") or {}
    if sheet.get("status") != "saved" or not host._attach_images():
        return engine.answer(answer)
    data = base64.b64encode(Path(sheet["path"]).read_bytes()).decode("ascii")
    sheet["status"] = "attached"
    return results.multimodal(engine.answer(answer), [{"mimeType": "image/png", "_data": data}], PLAYTEST_TOOL["name"])


def _bind(root: str, args: dict, engine: _Engine) -> str:
    """Bind one check (its fields at the top level) or several (``bindings``)."""
    several = "bindings" in args
    fields = (*playtest.ITEM_FIELDS, "reach")
    if several and any(name in args for name in fields):
        return tool_error("bind takes check and its fields, or bindings, not both.", "INVALID_ARGUMENTS")
    items = args["bindings"] if several else [{name: args[name] for name in fields if name in args}]
    if "recording" not in args and (several or "reach" in args):
        bindings, problems = playtest_goals.bind_many(Path(root), items, named=several)
    else:
        bindings, problems = playtest.bind_many(Path(root), engine, args.get("recording"), items, named=several)
    if problems:
        return engine.answer(
            {
                "ok": False,
                "code": "INVALID_BINDING",
                "problems": problems,
                "error": "Nothing was bound. " + " ".join(problems),
                "nextStep": "Fix every listed problem and call chromatic_playtest with action bind again.",
            }
        )
    plan = plan_checks.read_plan(Path(root))
    cover = playtest.coverage(plan, playtest.read(Path(root))) if plan else {}
    shown = [playtest.public(Path(root), binding) for binding in bindings]
    bound = {"bindings": shown} if several else {"binding": shown[0]}
    return engine.answer({"ok": True, **bound, **cover, "nextStep": BOUND})


def _unbind(root: str, args: dict) -> str:
    """Unbind a check; a failed or unjudged result on this ROM it takes away is named (``cleared``), with what the
    build report still owes for it."""
    plan = plan_checks.read_plan(Path(root))
    check = args.get("check")
    key = plan_checks.check_key(check.strip()) if isinstance(check, str) else None
    known = playtest.current(plan, playtest.read(Path(root)), finish_run.current_rom(Path(root))[1]) if plan else {}
    lost = (known.get(key) or {}).get("result")
    removed = playtest.unbind(Path(root), check)
    cover = playtest.coverage(plan, playtest.read(Path(root))) if plan else {}
    answer = {"ok": True, "removed": removed, **cover}
    if removed and lost in ("failed", "error"):
        answer["cleared"] = {"check": check.strip(), "result": lost}
        answer["nextStep"] = (
            f"{check.strip()} {'failed' if lost == 'failed' else 'could not be judged'} on this ROM, and that result "
            "went with the binding: verify it by hand and report its true result in chromatic_build_report."
        )
    return json.dumps(answer)


def playtest_handler(args: dict, **kwargs) -> str:
    """``chromatic_playtest``: bind, unbind or run the game's bound test-plan checks."""
    try:
        args = args if isinstance(args, dict) else {}
        action = args.get("action", "run")
        if action not in ACTIONS:
            return tool_error(f"action must be one of {', '.join(ACTIONS)}.", "INVALID_ARGUMENTS")
        unknown = sorted(set(args) - FIELDS[action])
        if unknown:
            return tool_error(f"{action} takes no {', '.join(unknown)}.", "INVALID_ARGUMENTS")
        # Every action changes the game's test-plan state or drives its emulator: the main conversation's work.
        if host._is_child(str(kwargs.get("session_id") or "")):
            return tool_error("Only the main conversation binds or runs the test plan.", "PARENT_ONLY")
        root, refused = tool_project("chromatic_playtest", args, kwargs)
        if refused or root is None:  # narrows root to str for pyright: tool_project gives one or the other
            return refused or tool_error("chromatic_playtest: no project folder.", "NO_PROJECT")
        if action == "unbind":
            return _unbind(root, args)
        engine = _Engine(kwargs)
        return _bind(root, args, engine) if action == "bind" else _run(root, args, engine)
    except host.OtherCopyBusy as error:
        return json.dumps(
            host.other_copy_busy(error, str(kwargs.get("conversation_id") or ""), str(kwargs.get("session_id") or ""))
        )
    except host.BrokerRestarting as error:
        return json.dumps(host.broker_restarting(error))
    except host.BrokerUnavailable as error:
        return json.dumps(host.broker_unavailable(error))
    except Exception as error:  # a handler must never raise
        logger.exception("chromatic_playtest failed")
        return tool_error(f"hermretro adapter error: {type(error).__name__}: {error}", "ADAPTER_ERROR")


TOOLS = (Tool(PLAYTEST_TOOL, playtest_handler, step_words=("Running the test plan", "Ran the test plan")),)
