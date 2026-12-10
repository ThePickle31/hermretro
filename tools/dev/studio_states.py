"""The sandbox's states (state_files.py) and its snapshots.

A saved state's snapshot is `snapshots/states/NAME.tar.gz`, with its stamp beside it and written last: an archive
without one was never finished and is made again. A snapshot saved by hand (`studio save NAME`) is
`snapshots/NAME.tar.gz`. The two never share a path, so neither can replace the other.
"""

from __future__ import annotations

import hashlib
import json
import os
import shutil
import tarfile
from pathlib import Path

import state_files
import studio
import studio_sync
import studio_ui

SNAPSHOTS = studio.SANDBOX / "snapshots"
MADE = SNAPSHOTS / "states"
BROWSER_STATE = studio.SANDBOX / "browser-state.json"
# What the seed made before states were files, in the folder snapshots saved by hand are in.
OLD_SEED = ("new-game", "first-build", "builds", "benchmark")
# The saved state the sandbox holds exactly, for the life of a command: set by a restore or a make, cleared when
# anything else may have changed it. A chain made in one command restores nothing between its states.
held: str | None = None


def snapshots() -> list[str]:
    """Those saved by hand."""
    seeded = old_seed()
    return sorted(path.name.removesuffix(".tar.gz") for path in SNAPSHOTS.glob("*.tar.gz") if path not in seeded)


def checked(name: str) -> str:
    if not state_files.NAME.fullmatch(name):
        raise studio.StudioError(f"{name!r} is not a snapshot name: lowercase letters, digits and dashes")
    return name


def states() -> dict[str, dict]:
    """The state files, checked, with what only the sandbox's tools can tell: that each step is a `ui` line, and
    that the text it sends reaches a script of its own file alone."""
    try:
        found = state_files.read()
    except state_files.StateError as error:
        raise studio.StudioError(str(error)) from error
    for name, state in found.items():
        try:
            sent = [words.get("text") or "" for _, words in studio_ui.requests(state["steps"])]
            problem = next(filter(None, (state_files.foreign(found, name, text) for text in sent)), None)
            if state.get("check") not in (None, *CHECKS):
                problem = f"no check {state['check']!r}; one of: {', '.join(CHECKS)}"
            if problem:
                raise studio.StudioError(problem)
        except studio.StudioError as error:
            raise studio.StudioError(f"{state_files.FOLDER / state['file']}: {error}") from error
    return found


def synced() -> dict[str, dict]:
    """The state files as `dev` has them now. A command syncs the checkout once, here, and every start after that
    leaves the checkout alone, so what was read is what is played."""
    studio_sync.sync_checkout()
    return states()


def asked(verb: str, name: str | None) -> dict[str, dict] | None:
    """What `studio seed|load|scenario` reads before the slot changes hands, under its lock: the state files, and
    that what is asked for is there. A snapshot saved by hand loads without them (None): they may not even read.
    Nothing in the slot changes here: the checkout may not hold it yet."""
    if verb == "load" and checked(name) in snapshots():
        return None
    found = synced()
    if verb == "scenario":
        named(found, name)
    if verb == "load":
        saved(found, name)
    return found


def saved(found: dict[str, dict], name: str) -> None:
    if name not in found:
        known = ", ".join([*snapshots(), *(state for state in found if found[state]["saved"])])
        raise studio.StudioError(f"no snapshot {name!r} (there: {known})")
    if not found[name]["saved"]:
        raise studio.StudioError(f"{name} is played, not saved\nFIX: python tools/dev studio scenario {name}")


def old_seed() -> list[Path]:
    """A slot seeded before states were files holds the seed's snapshots where the ones saved by hand are, under one
    stamp written after them all. An archive of one of its names that is newer than the stamp was saved by hand."""
    stamped = written(SNAPSHOTS / "seed.json")
    archives = [SNAPSHOTS / f"{name}.tar.gz" for name in OLD_SEED]
    return [path for path in archives if 0 < written(path) <= stamped]


def written(path: Path) -> int:
    """When, or 0 for what is not there: `studio status` reads while another command may be moving it."""
    try:
        return path.stat().st_mtime_ns
    except OSError:
        return 0


def retire_old_seed() -> None:
    """The old seed's snapshots are kept, out of the way: a load of their names is of the states now. Done by a
    command that holds the slot."""
    for path in old_seed():
        (SNAPSHOTS / "before-states").mkdir(exist_ok=True)
        path.replace(SNAPSHOTS / "before-states" / path.name)
    (SNAPSHOTS / "seed.json").unlink(missing_ok=True)


def named(found: dict[str, dict], name: str) -> dict:
    if name not in found:
        raise studio.StudioError(f"no scenario {name!r}; one of: {', '.join(found)}")
    return found[name]


def base(found: dict[str, dict], name: str) -> str:
    """The saved state a scenario restores: itself, or the one a played state starts from."""
    return name if named(found, name)["saved"] else found[name]["from"]


def stamp(found: dict[str, dict], name: str) -> str:
    """A saved state is as current as its chain: the tools that replay every state, then each recipe down to its own."""
    state = found[name]
    above = stamp(found, state["from"]) if "from" in state else studio_sync.stamp(studio_sync.SEED_INPUTS)
    return hashlib.sha256(above.encode() + state_files.recipe(found, name)).hexdigest()


def recorded(name: str) -> dict:
    try:
        return json.loads((MADE / f"{name}.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}


def current(found: dict[str, dict], name: str) -> bool:
    return (MADE / f"{name}.tar.gz").is_file() and recorded(name).get("code") == stamp(found, name)


def save(name: str, desktop: Path) -> None:
    archive_path = SNAPSHOTS / f"{checked(name)}.tar.gz"
    retire_old_seed()
    pack(archive_path, desktop)
    print(f"saved {name}")


def pack(archive_path: Path, desktop: Path, sync: bool = True) -> None:
    """The gateway is stopped first, so its database is settled. Written beside its name and moved there whole."""
    studio.call("save")
    studio.stop("browser")
    studio.stop("gateway")
    studio.stop_broker()
    archive_path.parent.mkdir(parents=True, exist_ok=True)
    staged = archive_path.with_name(f".{archive_path.name}.{os.getpid()}")
    with tarfile.open(staged, "w:gz") as archive:
        for path in studio.HOME.iterdir():
            if path.name not in studio.HEAVY:  # links (toolchain, plugin) are stored as links
                archive.add(path, arcname=f"hermes/{path.name}")
        if BROWSER_STATE.is_file():
            archive.add(BROWSER_STATE, arcname=BROWSER_STATE.name)
    os.replace(staged, archive_path)
    studio.up(desktop, sync=sync)


def restore(archive_path: Path, desktop: Path, sync: bool = False, state: dict | None = None) -> None:
    """``state`` is one that starts from this archive: its `remove` and `write` are done before Hermes runs."""
    global held
    if "token" not in studio.settings():
        studio.create()  # one a failed creation left: `up` would make it after the restore, over the restored home
    # Unpacked aside first: a damaged snapshot, or a state's change that does not fit it, fails here and the sandbox
    # stays as it is, a turn it holds open too.
    aside = studio.SANDBOX / ".restore"
    shutil.rmtree(aside, ignore_errors=True)
    with tarfile.open(archive_path) as archive:
        archive.extractall(aside, filter="tar")
    if (aside / "hermes").is_symlink() or not (aside / "hermes").is_dir():
        raise studio.StudioError(f"{archive_path} holds no Hermes home\nFIX: python tools/dev studio seed")
    if state:
        rewrite(aside / "hermes", state)
    held = None
    if studio.alive("model"):
        studio.release()  # a held scripted turn (the working scenario) ends instead of waiting forever
    studio.stop("browser")
    studio.stop("gateway")
    studio.stop_broker()
    for path in studio.HOME.iterdir():
        if path.name not in studio.HEAVY:
            studio.remove(path)
    for path in (aside / "hermes").iterdir():
        path.replace(studio.HOME / path.name)
    BROWSER_STATE.unlink(missing_ok=True)
    if (aside / BROWSER_STATE.name).is_file():
        (aside / BROWSER_STATE.name).replace(BROWSER_STATE)
    shutil.rmtree(aside)
    studio.link_checkout()
    try:
        studio.in_hermes("--rebind-studio")
    except studio.StudioError as error:
        raise studio.StudioError(f"{error}\nFIX: python tools/dev studio seed") from error
    studio.up(desktop, sync=sync)


def rewrite(home: Path, state: dict) -> None:
    try:
        for path in state["remove"]:
            studio.remove(placed(home, path))
        for path, text in sorted(state["write"].items()):  # the order the stamp reads them in
            target = placed(home, path)
            if target.is_symlink() or not target.is_file():
                raise studio.StudioError(f"{path}: a link or a folder, not a file to write over")
            target.write_text(text, encoding="utf-8")
    except studio.StudioError as error:
        raise studio.StudioError(f"{state_files.FOLDER / state['file']}: {error}") from error


def placed(home: Path, path: str) -> Path:
    """What a state's `remove` or `write` names in a home unpacked aside: something that is there. A snapshot stores
    the plugin and the toolchain as links out of the sandbox, and nothing is reached through a link."""
    target = home / path
    above = [folder for folder in target.parents if home in folder.parents]
    if any(folder.is_symlink() or not folder.is_dir() for folder in above):
        raise studio.StudioError(f"{path}: the folder it is in is not a folder of the home it starts from")
    if not os.path.lexists(target):
        raise studio.StudioError(f"{path}: not in the home it starts from")
    return target


def begin(found: dict[str, dict], state: dict, desktop: Path) -> None:
    """The sandbox on the saved state ``state`` starts from, that home changed by the state's `remove` and `write`.
    A change that does not fit leaves the sandbox as it was, or on that saved state when it had to be made first."""
    parent = state["from"]
    if not (state["remove"] or state["write"]):
        hold(found, parent, desktop)
        return
    if not current(found, parent):
        make(found, parent, desktop)
    reopen(parent, desktop, state)


def hold(found: dict[str, dict], name: str, desktop: Path) -> None:
    """The sandbox holding the saved state ``name`` exactly, made first when it is missing or stale."""
    global held
    if held == name:
        return
    if not current(found, name):
        make(found, name, desktop)
        return
    reopen(name, desktop)
    held = name


def reopen(name: str, desktop: Path, state: dict | None = None) -> None:
    """The saved state ``name`` restored, for ``state`` (one that starts from it) with its changes to the home."""
    restore(MADE / f"{name}.tar.gz", desktop, state=state)
    if recorded(name).get("backend") != studio_sync.stamp(studio_sync.BACKEND, desktop):
        print(f"the backend or Hermes changed since {name} was made; it stays as made until `studio seed`")


def make(found: dict[str, dict], name: str, desktop: Path) -> None:
    """The one place a state's snapshot is written. The stamp goes first and comes back last: a make that fails
    leaves nothing a later command would take for the state."""
    global held
    state, archive_path, record = found[name], MADE / f"{name}.tar.gz", MADE / f"{name}.json"
    record.unlink(missing_ok=True)
    archive_path.unlink(missing_ok=True)
    code = stamp(found, name)
    if "from" in state:
        begin(found, state, desktop)
    else:
        studio.clear_state()
        studio.up(desktop, sync=False)
    held = None
    print(f"making {name}", flush=True)
    play(state)
    if "check" in state:
        CHECKS[state["check"]]()
    pack(archive_path, desktop, sync=False)
    if stamp(states(), name) != code:
        raise studio.StudioError(f"what makes {name} changed while it was made\nFIX: run the command again")
    studio.write_json(record, {"code": code, "backend": studio_sync.stamp(studio_sync.BACKEND, desktop)})
    held = name


def play(state: dict) -> None:
    try:
        studio_ui.play(state["steps"])
    except studio.StudioError as error:
        raise studio.StudioError(f"{state_files.FOLDER / state['file']}: {error}") from error


def ensure(found: dict[str, dict], names: list[str], desktop: Path) -> None:
    """The saved state under each of ``names`` made when it is missing or stale, and nothing restored."""
    for name in dict.fromkeys(base(found, name) for name in names):
        if not current(found, name):
            make(found, name, desktop)


def seed(found: dict[str, dict], desktop: Path) -> None:
    """Every saved state made again, whatever its stamp says."""
    saved = [name for name, state in found.items() if state["saved"]]
    for name in saved:
        (MADE / f"{name}.json").unlink(missing_ok=True)
    for name in sorted(saved, key=lambda name: depth(found, name)):  # a state right after the one it starts from
        hold(found, name, desktop)
    print(f"seeded: {', '.join(saved)}")


def depth(found: dict[str, dict], name: str) -> int:
    return 1 + depth(found, found[name]["from"]) if "from" in found[name] else 0


def load(found: dict[str, dict] | None, name: str, desktop: Path) -> None:
    """An archive restored and nothing played: one saved by hand under the name (``found`` is None, `asked`), else
    the saved state of that name."""
    retire_old_seed()
    if found is None:
        restore(SNAPSHOTS / f"{name}.tar.gz", desktop, sync=True)
    else:
        hold(found, name, desktop)


def scenario(found: dict[str, dict], name: str, desktop: Path, before_steps=None) -> None:
    """A page reload would lose a live turn: ``before_steps`` is where to do one."""
    global held
    state = named(found, name)
    if state["saved"]:
        hold(found, name, desktop)
    else:
        begin(found, state, desktop)
    held = None  # whoever asked for the scenario goes on to use the sandbox
    if before_steps:
        before_steps()
    if not state["saved"]:
        play(state)
    print(f"scenario {name} ready")


def benchmark_built() -> None:
    """Each run played the script to its build and has no test plan, so it ended incomplete: what the page shows for
    an ended batch is as true of two runs that built nothing."""
    batch = next((studio.HOME / studio.hermes.PLUGIN / "benchmark" / "batch").iterdir())
    runs = json.loads((batch / "batch.json").read_text(encoding="utf-8"))["runs"]
    built = [any((batch / run["folder"] / "game" / "build").glob("game.gb*")) for run in runs]
    if [run["state"] for run in runs] != ["incomplete", "incomplete"] or not all(built):
        raise studio.StudioError(f"the batch's runs did not both build the scripted game ({runs})")


CHECKS = {"benchmark": benchmark_built}
