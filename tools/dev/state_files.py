"""The sandbox's states, one file each: `tools/dev/states/NAME.json`.

    {"shows": "three builds: an art edit and a failed build last",
     "from": "first-build", "saved": true,
     "steps": ["say Make the robot brighter. --timeout 900", "wait A brighter robot"],
     "check": "benchmark",
     "remove": ["profiles/hermretro"], "write": {"hermretro/library/games.json": "{"},
     "scripts": [{"match": "make the robot brighter", "steps": [...]}]}

`shows` is the line `studio status` prints. `from` is the saved state it starts from (without it: a new sandbox).
`steps` are `ui run` lines, text first and options last. A `saved` state is kept as a snapshot; the others are
played each time they are asked for. `check` names a check run before the save. `remove` and `write` change the
`from` state's Hermes home before the sandbox starts on it: paths inside that home, what to take away and the new
text of files that are there. `scripts` are what the scripted model answers (their form: script_model.py).

The model answers a message with the first script whose `match` it holds, from any file, so the text a state's
steps send may hold only the `match` of its own scripts (`foreign`, which the commands check each step's text
with): what replays a state is then in its own file, and in its stamp.
"""

from __future__ import annotations

import json
import re
from pathlib import Path

FOLDER = Path(__file__).resolve().parent / "states"
NAME = re.compile(r"[a-z0-9][a-z0-9-]{0,40}")
KEYS = {
    "shows": str,
    "from": str,
    "saved": bool,
    "steps": list,
    "check": str,
    "remove": list,
    "write": dict,
    "scripts": list,
}
ART = re.compile(r"\{ART\}/([\w.-]+)")


class StateError(Exception):
    pass


def read(folder: Path = FOLDER) -> dict[str, dict]:
    """Every state by name, checked: a file that is wrong names itself."""
    states = {path.stem: one(path) for path in sorted(folder.glob("*.json"))}
    for name, state in states.items():
        problem = misplaced(states, name) or missing_art(folder, state)
        if problem:
            raise StateError(f"{folder / state['file']}: {problem}")
    return states


def one(path: Path) -> dict:
    try:
        state = json.loads(path.read_text(encoding="utf-8"))
    except ValueError as error:
        raise StateError(f"{path}: {error}") from error
    problem = misshapen(path.stem, state)
    if problem:
        raise StateError(f"{path}: {problem}")
    return {"saved": False, "steps": [], "remove": [], "write": {}, "scripts": [], **state, "file": path.name}


def misshapen(name: str, state) -> str | None:
    if not NAME.fullmatch(name):
        return "a state's name is lowercase letters, digits and dashes"
    if not isinstance(state, dict) or not isinstance(state.get("shows"), str):
        return "a state is an object with `shows`, the line that says what it shows"
    for key, value in state.items():
        if not isinstance(value, KEYS.get(key, ())):
            return f"`{key}` is not a key of a state, or holds the wrong kind of value"
    if not all(isinstance(step, str) for step in state.get("steps", [])):
        return "each of `steps` is a `ui run` line"
    for script in state.get("scripts", []):
        if not (isinstance(script, dict) and script.get("match") and isinstance(script["match"], str)):
            return "each of `scripts` has `match`, the words that start it"
        if not (isinstance(script.get("steps"), list) and all(isinstance(step, dict) for step in script["steps"])):
            return f"the script {script['match']!r} has no `steps`"
        statuses = [step["status"] for step in script["steps"] if "status" in step]
        if not all(type(status) is int and 400 <= status <= 599 for status in statuses):
            return f"a `status` of the script {script['match']!r} is not an HTTP error's, 400 to 599"
    if not state.get("saved") and "from" not in state:
        return "a state that is not saved starts `from` one that is"
    paths = [*state.get("remove", []), *state.get("write", {})]
    if paths and "from" not in state:
        return "`remove` and `write` change the home of the state it starts `from`"
    for path in paths:
        if not isinstance(path, str) or not inside(path):
            return f"{path!r} is not a path inside the Hermes home: relative and plain, as `profiles/hermretro` is"
    if not all(isinstance(text, str) for text in state.get("write", {}).values()):
        return "each of `write` is a path and the text to write there"
    return None


def inside(path: str) -> bool:
    """One spelling for one place: no `.`, `..`, doubled or trailing slash, so two paths never name one file."""
    parts = path.split("/")
    return not {"", ".", ".."} & set(parts) and "\\" not in path


def misplaced(states: dict[str, dict], name: str) -> str | None:
    seen = [name]
    while "from" in states[seen[-1]]:
        parent = states[seen[-1]]["from"]
        if not states.get(parent, {}).get("saved"):
            return f"`from` names {parent!r}, which is not a saved state"
        if parent in seen:
            return f"its `from` chain comes back to itself ({' from '.join([*seen, parent])})"
        seen.append(parent)
    return None


def foreign(states: dict[str, dict], name: str, sent: str) -> str | None:
    """Whether text the state ``name`` sends would be answered by another state's script, as the model matches."""
    for other, state in states.items():
        for script in state["scripts"]:
            if other != name and script["match"].lower() in sent.lower():
                return f"{sent!r} holds {script['match']!r}, the match of a script in {state['file']}: a state's steps reach only its own scripts"
    return None


def art(state: dict) -> list[str]:
    return sorted(set(ART.findall(json.dumps(state["scripts"]))))


def missing_art(folder: Path, state: dict) -> str | None:
    gone = [name for name in art(state) if not (folder / "art" / name).is_file()]
    return f"its scripts name art that is not in {folder / 'art'}: {', '.join(gone)}" if gone else None


def recipe(states: dict[str, dict], name: str, folder: Path = FOLDER) -> bytes:
    """What replaying a state depends on in its own file: not `shows`, and of the art only what its scripts name."""
    state = states[name]
    replayed = [
        state.get("from"),
        state["steps"],
        state.get("check"),
        state["remove"],
        state["write"],
        state["scripts"],
    ]
    told = json.dumps(replayed, sort_keys=True)
    return told.encode() + b"".join(file.encode() + b"\0" + (folder / "art" / file).read_bytes() for file in art(state))


def scripts(states: dict[str, dict]) -> list[dict]:
    return [{**script, "file": state["file"]} for state in states.values() for script in state["scripts"]]
