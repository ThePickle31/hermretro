from __future__ import annotations

import time
from pathlib import Path

from . import plan_checks, playtest

MAX_STEPS = 8
MAX_AVOIDS = 6
MAX_SURVIVES = 36_000
MAX_PIXEL = 2047
STEP_FIELDS = {"goal", "avoid", "toward", "budget"}
COMPARISONS = ("equals", "notEquals", "below", "above", "changes")
SUBJECTS = {"scene": (), "dialogue": (), "variable": COMPARISONS, "player": ("below", "above")}
DIRECTIONS = ("left", "right", "up", "down")
BUDGETS = ("normal", "extended")
STOP_SHAPE = (
    "is {scene}, {dialogue:'shown'}, {variable, and one of equals, notEquals, below, above, changes:true} or "
    "{player:'x'|'y', and below or above}."
)


def bind_many(root: Path, items, *, named: bool = True) -> tuple[list[dict], list[str]]:
    plan = plan_checks.read_plan(root)
    identifiers, problems = playtest.open_items(plan, items, named)
    if not identifiers or plan is None:
        return [], problems
    bound_at = int(time.time() * 1000)
    bindings = []
    for item, identifier in zip(items, identifiers, strict=True):
        steps, found = _steps(item, identifier)
        problems += [playtest.led_by(item, problem, named) for problem in found]
        if identifier is not None:
            bindings.append(_binding(plan, identifier, steps, bound_at))
    if problems:
        return [], problems
    playtest.store(root, bindings)
    return bindings, []


def _binding(plan: plan_checks.Plan, identifier: str, steps: list[dict], bound_at: int) -> dict:
    binding = {
        "id": identifier,
        "check": playtest.definition(plan, plan_checks.check_key(identifier)),
        "kind": "reach",
        "reach": steps,
        "boundAt": bound_at,
    }
    binding["revision"] = playtest.revision(binding)
    return binding


def _steps(item, identifier: str | None) -> tuple[list[dict], list[str]]:
    item = item if isinstance(item, dict) else {}
    problems = [f"a binding has unknown field {name!r}." for name in sorted(set(item) - {"check", "reach"})]
    if identifier is not None and plan_checks.check_key(identifier) == plan_checks.check_key(plan_checks.FINISH_CHECK):
        problems.append(f"{plan_checks.FINISH_CHECK} binds the recording of a finished run, not reach steps.")
    reach = item.get("reach")
    if not isinstance(reach, list) or not 1 <= len(reach) <= MAX_STEPS:
        return [], [*problems, f"reach must list 1 to {MAX_STEPS} steps."]
    steps = []
    for number, step in enumerate(reach, 1):
        found: list[str] = []
        steps.append(_step(step, found))
        problems += [f"step {number}: {problem}" for problem in found]
    return steps, problems


def _step(step, problems: list[str]) -> dict:
    if not isinstance(step, dict):
        problems.append("a step is an object with goal, and avoid, toward or budget.")
        return {}
    problems += [f"unknown field {name!r}." for name in sorted(set(step) - STEP_FIELDS)]
    normal = {"goal": _goal(step.get("goal"), problems)}
    if "avoid" in step:
        avoid = step["avoid"]
        if isinstance(avoid, list) and 1 <= len(avoid) <= MAX_AVOIDS:
            normal["avoid"] = [_stop(stop, "avoid", problems) for stop in avoid]
        else:
            problems.append(f"avoid lists 1 to {MAX_AVOIDS} conditions.")
    if "toward" in step:
        normal["toward"] = _toward(step["toward"], problems)
    if "budget" in step:
        if step["budget"] not in BUDGETS:
            problems.append(f"budget is one of {', '.join(BUDGETS)}.")
        normal["budget"] = step["budget"]
    return normal


def _goal(goal, problems: list[str]) -> dict:
    if isinstance(goal, dict) and set(goal) == {"actor", "touches"}:
        if goal["touches"] is not True or _name(goal["actor"]) is None:
            problems.append("goal {actor, touches} names an actor and sets touches to true.")
            return {}
        return {"actor": _name(goal["actor"]), "touches": True}
    if isinstance(goal, dict) and set(goal) == {"survives"}:
        if not _whole(goal["survives"], 1, MAX_SURVIVES):
            problems.append(f"goal survives 1 to {MAX_SURVIVES} frames.")
        return dict(goal)
    return _stop(goal, "goal", problems)


def _stop(stop, where: str, problems: list[str]) -> dict:
    subjects = [key for key in SUBJECTS if isinstance(stop, dict) and key in stop]
    compared = [key for key in COMPARISONS if isinstance(stop, dict) and key in stop]
    if (
        not isinstance(stop, dict)
        or set(stop) - set(SUBJECTS) - set(COMPARISONS)
        or len(subjects) != 1
        or len(compared) != min(len(SUBJECTS[subjects[0]]), 1)
        or not set(compared) <= set(SUBJECTS[subjects[0]])
    ):
        problems.append(f"{where} {STOP_SHAPE}")
        return {}
    subject, normal = subjects[0], dict(stop)
    if subject in ("scene", "variable"):
        normal[subject] = _name(stop[subject])
        if normal[subject] is None:
            problems.append(f"{where} {subject} is a name of 1 to {playtest.MAX_NAME} characters.")
    if subject == "dialogue" and stop["dialogue"] != "shown":
        problems.append(f"{where} dialogue is 'shown'.")
    if subject == "player" and stop["player"] not in ("x", "y"):
        problems.append(f"{where} player is 'x' or 'y'.")
    for key in compared:
        value = stop[key]
        if key == "changes" and value is not True:
            problems.append(f"{where} changes is true.")
        elif subject == "player" and not _whole(value, 0, MAX_PIXEL):
            problems.append(f"{where} player positions are 0 to {MAX_PIXEL} pixels.")
        elif key != "changes" and not _whole(value, -32768, 32767):
            problems.append(f"{where} {key} is a whole number from -32768 to 32767.")
    return normal


def _toward(toward, problems: list[str]):
    if toward in DIRECTIONS:
        return toward
    if (
        isinstance(toward, dict)
        and set(toward) == {"x", "y"}
        and all(_whole(toward[axis], 0, MAX_PIXEL) for axis in toward)
    ):
        return dict(toward)
    problems.append(f"toward is a direction ({', '.join(DIRECTIONS)}) or a pixel {{x, y}} from 0 to {MAX_PIXEL}.")
    return toward


def _name(value) -> str | None:
    return value.strip() if isinstance(value, str) and 0 < len(value.strip()) <= playtest.MAX_NAME else None


def _whole(value, low: int, high: int) -> bool:
    return type(value) is int and low <= value <= high
