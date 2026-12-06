from __future__ import annotations

from collections.abc import Callable
from pathlib import Path

from .playtest import engine_answer

TOO_HARD_SURVIVAL = 0.5
TOO_HARD_WINDOW = 2
SEVERITY = {"passed": 0, "error": 1, "failed": 2}
TOO_HARD = (
    "The route found has too little margin: under half its trials survive late inputs, or its narrowest window is "
    "under 2 frames. Widen the gap, slow the hazard or move the pickup."
)


def request(rom: Path, bindings: list[dict], soak: bool) -> dict:
    checks = [{"id": binding["id"], "steps": binding["reach"]} for binding in bindings]
    return {"romPath": str(rom), "checks": checks, **({"soak": True} if soak else {})}


def judged(response: dict, bindings: list[dict], save: Callable[[dict], list[str]]) -> tuple[list[dict], dict, dict]:
    result, structured, error = engine_answer(response)
    if error:
        entries = [_entry(binding, "error", "unjudged", f"emulator_smoke: {error}") for binding in bindings]
        return entries, {}, {"status": "failed", "error": error}
    answers = {check.get("id"): check for check in structured.get("checks") or [] if isinstance(check, dict)}
    entries = [_judged(binding, answers.get(binding["id"])) for binding in bindings]
    sheet = _sheet(structured.get("sheet") or {"status": "none"}, result or {}, save)
    soak = structured.get("soak") or {}
    soaked = {**{key: value for key, value in soak.items() if key != "status"}, "soak": soak["status"]} if soak else {}
    return entries, {"romSha256": structured.get("romSha256")}, {"status": "ran", **soaked, "sheet": sheet}


def _entry(binding: dict, result: str, reason: str | None = None, problem: str | None = None) -> dict:
    entry = {"id": binding["id"], "kind": "reach", "result": result, "problems": [], "notes": []}
    if reason:
        entry["reason"] = reason
    if problem:
        entry["problems"].append(problem)
    return entry


def _judged(binding: dict, answer: dict | None) -> dict:
    if answer is None:
        return _entry(binding, "error", "unjudged", "The engine gave no answer for this check.")
    problem = answer.get("problem")
    if problem == "stale":
        return _entry(binding, "error", "stale", f"{answer.get('error')} Bind the check again with this build's names.")
    if problem == "unavailable":
        return _entry(binding, "error", "unavailable", answer.get("error"))
    if problem is not None:
        return _entry(binding, "error", "unjudged", answer.get("error") or "The goal check failed to run.")
    steps = answer.get("steps") or []
    verdicts = [_step(binding, step, number) for number, step in enumerate(steps, 1)]
    if len(steps) < len(binding["reach"]) and all(verdict["result"] == "passed" for verdict in verdicts):
        verdicts.append(_entry(binding, "error", "unjudged", "The engine stopped before the last step."))
    worst = max(verdicts, key=lambda verdict: SEVERITY[verdict["result"]])
    if worst["result"] == "passed":
        return {
            **_entry(binding, "passed"),
            "frames": sum(step.get("frames", 0) for step in steps),
            **_narrowest(steps),
        }
    return worst


def _step(binding: dict, step: dict, number: int) -> dict:
    outcome = step.get("outcome")
    if outcome == "found":
        return {**_found(binding, step.get("margins")), "step": number}
    if outcome == "avoidAtStart":
        return {
            **_entry(
                binding, "error", "unjudged", f"An avoid already holds where step {number} starts: change the steps."
            ),
            "step": number,
        }
    if outcome == "interrupted":
        again = f'run chromatic_playtest {{"checks":["{binding["id"]}"]}}'
        entry = _entry(binding, "error", "unjudged", f"The run's time limit came first: {again}.")
        return {**entry, "why": "timeLimit", "step": number}
    reason, best, tight = step.get("reason"), step.get("best"), step.get("tightRoutes")
    problem = f"No route was found ({reason}): give the step budget extended or a toward, or verify it yourself."
    if tight:
        problem = f"No route was found ({reason}); {tight} reached the goal but failed the 2-frame reaction probe."
    entry = {**_entry(binding, "error", "unjudged", problem), "why": reason, "step": number}
    return {**entry, **({"tightRoutes": tight} if tight else {}), **({"best": best} if best else {})}


def _found(binding: dict, margins: dict | None) -> dict:
    if margins is None:
        return _entry(binding, "passed")
    if not margins.get("complete"):
        entry = _entry(
            binding, "error", "unjudged", "Its margins were not measured in time: give the step budget extended."
        )
        return {**entry, "why": "margins"}
    shown = _margins(margins)
    window = shown.get("narrowestWindow")
    if shown.get("survivalRate", 1) < TOO_HARD_SURVIVAL or (window is not None and window < TOO_HARD_WINDOW):
        return {**_entry(binding, "failed", "tooHard", TOO_HARD), "margins": shown}
    return {**_entry(binding, "passed"), "margins": shown}


def _margins(margins: dict) -> dict:
    window = margins.get("narrowestWindow")
    shown = {} if margins.get("survivalRate") is None else {"survivalRate": margins["survivalRate"]}
    if window:
        shown.update(narrowestWindow=window.get("frames"), frame=window.get("frame"), scene=window.get("scene"))
    return shown


def _narrowest(steps: list[dict]) -> dict:
    shown = [_margins(step["margins"]) for step in steps if step.get("margins")]
    rates = [margins["survivalRate"] for margins in shown if "survivalRate" in margins]
    windows = [margins["narrowestWindow"] for margins in shown if "narrowestWindow" in margins]
    narrowest = {
        **({"survivalRate": min(rates)} if rates else {}),
        **({"narrowestWindow": min(windows)} if windows else {}),
    }
    return {"margins": narrowest} if narrowest else {}


def _sheet(sheet: dict, result: dict, save: Callable[[dict], list[str]]) -> dict:
    if sheet.get("status") != "rendered":
        return sheet
    try:
        paths = save(result)
    except OSError as problem:
        return {**sheet, "status": "notSaved", "error": str(problem)}
    return {**sheet, "status": "saved", "path": paths[0]} if paths else {**sheet, "status": "notSaved"}
