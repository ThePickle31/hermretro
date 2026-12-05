"""A run's tool calls in the order they happened, and a batch written out as one file. Both are made from what the
batch's folder already holds; the export names no folder of this computer."""

from __future__ import annotations

from ..system import paths
from . import batches, results, store

# The most steps answered; a run's later calls are counted in ``more``.
MAX_STEPS = 500
# How many batches are read side by side.
MAX_COMPARED = 8
EXPORT_VERSION = 1


def _run_of(batch: str, folder: str) -> dict:
    body = results.view(batch)
    run = next((run for run in body["runs"] if run["folder"] == folder), None)
    if run is None:
        raise store.StoreError("BATCH_UNKNOWN", "That benchmark run is not here.")
    return run


def _steps(events: list[dict], started) -> list[dict]:
    """Calls of one tool that follow each other are one step: ``{at, tool, calls, errors, seconds}``, ``at`` the
    seconds from the run's start to the step's first call ending."""
    steps: list[dict] = []
    for event in events:
        tool, at, took = event.get("tool"), event.get("at"), event.get("seconds")
        if not isinstance(tool, str):
            continue
        if not steps or steps[-1]["tool"] != tool:
            since = at - started if isinstance(at, int | float) and isinstance(started, int | float) else None
            steps.append(
                {
                    "at": round(max(0.0, since), 1) if since is not None else None,
                    "tool": tool,
                    "calls": 0,
                    "errors": 0,
                    "seconds": 0.0,
                }
            )
        step = steps[-1]
        step["calls"] += 1
        step["errors"] += event.get("status") not in (None, "", "ok")  # as the driver counts a mistake
        step["seconds"] = round(step["seconds"] + (took if isinstance(took, int | float) else 0), 3)
    return steps


def timeline(batch: str, folder: str) -> dict:
    """``{steps, more, errors}`` for a run of the batch: its tool calls as steps (the first ``MAX_STEPS``; ``more``
    counts the rest) and ``errors``, how many calls of each tool did not end well."""
    run = _run_of(batch, folder)
    steps = _steps(batches.events(batch, folder), run["started"])
    errors: dict[str, int] = {}
    for step in steps:
        if step["errors"]:
            errors[step["tool"]] = errors.get(step["tool"], 0) + step["errors"]
    return {"steps": steps[:MAX_STEPS], "more": max(0, len(steps) - MAX_STEPS), "errors": errors}


def compare(ids) -> dict:
    """``{batches}``: two to ``MAX_COMPARED`` batches, each as ``results.view`` answers it, in the order asked."""
    if (
        not isinstance(ids, list)
        or not 2 <= len(ids) <= MAX_COMPARED
        or len(set(map(str, ids))) != len(ids)
        or not all(isinstance(batch, str) for batch in ids)
    ):
        raise store.StoreError("INVALID_ARGUMENTS", f"Two to {MAX_COMPARED} different batches are compared.")
    return {"batches": [results.view(batch) for batch in ids]}


def export(batch: str) -> dict:
    """Write the batch out as ``export.json`` in its own folder and answer ``{path}``: the prompt, the settings and,
    for each run, its numbers, its tools, the owner's rating and its steps. No transcript, no session and no folder
    of this computer is in it."""
    body = results.view(batch)
    runs = []
    for run in body["runs"]:
        told = timeline(batch, run["folder"])
        runs.append(
            {
                **{key: run[key] for key in ("place", "provider", "model", "state", "started", "rating")},
                "game": {"title": run["game"]["title"], "made": run["game"]["made"]},
                "result": run["result"],
                "steps": told["steps"],
                "steps_not_listed": told["more"],
                "errors": told["errors"],
            }
        )
    data = {
        "version": EXPORT_VERSION,
        "hermretro": paths.PLUGIN_VERSION,
        **{key: body.get(key) for key in ("id", "started", "ended", "state", "prompt", "effort", "turns")},
        "runs": runs,
    }
    return {"path": str(batches.write_export(body["id"], data))}
