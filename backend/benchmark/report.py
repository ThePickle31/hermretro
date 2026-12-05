"""A run's tool calls in the order they happened, and a batch written out as one file. Both are made from what the
batch's folder already holds; the export names no folder of this computer."""

from __future__ import annotations

import os
import re

from ..system import paths
from . import batches, results, store

# The most steps answered; a run's later calls are counted in ``more``.
MAX_STEPS = 500
# How many batches are read side by side.
MAX_COMPARED = 8
EXPORT_VERSION = 1
# What of a run's result is exported: its numbers and what Hermes said, not the folders it names.
RESULT_FIELDS = (
    "state",
    "ended",
    "seconds",
    "recorded",
    "outcome",
    "ending",
    "error",
    "model",
    "provider",
    "tokens",
    "calls",
    "cost",
    "tools",
    "tool_errors",
    "builds",
    "tool_calls",
)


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


def _told(batch: str, folder: str, started) -> dict:
    """``timeline`` for a run known to be the batch's, which started at ``started``."""
    steps = _steps(batches.events(batch, folder), started)
    errors: dict[str, int] = {}
    for step in steps:
        if step["errors"]:
            errors[step["tool"]] = errors.get(step["tool"], 0) + step["errors"]
    return {"steps": steps[:MAX_STEPS], "more": max(0, len(steps) - MAX_STEPS), "errors": errors}


def timeline(batch: str, folder: str) -> dict:
    """``{steps, more, errors}`` for a run of the batch: its tool calls as steps (the first ``MAX_STEPS``; ``more``
    counts the rest) and ``errors``, how many calls of each tool did not end well."""
    return _told(batch, folder, _run_of(batch, folder)["started"])


def _homes() -> list[str]:
    """The folders that name this computer's user: the home folder and hermretro's own, the longest first."""
    found = set()
    for folder in (os.path.expanduser("~"), str(paths.hermretro_home())):
        found |= {folder.rstrip(os.sep), os.path.realpath(folder)}
    return sorted((folder for folder in found if len(folder) > 1), key=len, reverse=True)


# The forms a text names a local file in, each reduced to the file's name. A local URL; a path in quotes, which may
# hold spaces; and a bare path from the root or the home folder with at least one folder, not part of a word or of
# a web address.
LOCAL_PATHS = (
    re.compile(r"""file:/[^\s"'`<>|]*?([^\s/"'`<>|]*)(?=[\s"'`<>|]|$)"""),
    re.compile(r"""(?<=["'`])~?/[^"'`\n]*/([^/"'`\n]*)(?=["'`])"""),
    re.compile(r"""(?<![\w.:/~-])~?/(?:[^\s/"'`<>|]+/)+([^\s/"'`<>|]*)"""),
)


def _shareable(value, homes: list[str]):
    """``value`` with no folder of this computer in any text (a prompt, what Hermes said): those folders are written
    as ``~``, and of a path with folders only the file's name stays (``…/hero.png``)."""
    if isinstance(value, str):
        for folder in homes:
            value = value.replace(folder, "~")
        for form in LOCAL_PATHS:
            value = form.sub(lambda found: "…/" + found.group(1), value)
        return value
    if isinstance(value, dict):
        return {key: _shareable(item, homes) for key, item in value.items()}
    if isinstance(value, list):
        return [_shareable(item, homes) for item in value]
    return value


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
    for each run, its numbers, its tools, the owner's rating and its steps. No transcript and no session is in it,
    a result's own folders are left out, and no text (the prompt, an error) names a folder of this computer: the
    user's home folder and hermretro's are written as ``~`` and any other path keeps its file's name alone."""
    body = results.view(batch)
    runs = []
    for run in body["runs"]:
        told = _told(body["id"], run["folder"], run["started"])
        result = run["result"]
        runs.append(
            {
                **{key: run[key] for key in ("place", "provider", "model", "state", "started", "rating")},
                "game": {"title": run["game"]["title"], "made": run["game"]["made"]},
                "result": {key: result.get(key) for key in RESULT_FIELDS} if isinstance(result, dict) else None,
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
    return {"path": str(batches.write_export(body["id"], _shareable(data, _homes())))}
