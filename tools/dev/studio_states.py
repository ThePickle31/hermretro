from __future__ import annotations

import json
import re
import shutil
import tarfile
from pathlib import Path

import studio
import studio_sync

SNAPSHOTS = studio.SANDBOX / "snapshots"
BROWSER_STATE = studio.SANDBOX / "browser-state.json"
SEEDED = SNAPSHOTS / "seed.json"  # what made the snapshots, and the backend and Hermes they were made with
NAME = re.compile(r"[a-z0-9][a-z0-9-]{0,40}")
# The seed: messages sent in order (each matches a script in scripts/), the snapshot saved after them, and text the
# page must then show (so a failed step stops the seed where it happened).
SEED = (
    ("new-game", (), "What are we making?"),
    ("first-build", ("Make a cozy workshop where a little robot fixes toys.",), "Build #1"),
    ("builds", ("Make the robot brighter.", "Add calm background music."), "A brighter robot"),
)
SEEDED_NAMES = (*(name for name, *_ in SEED), "benchmark", "plan")  # every other snapshot was saved by hand
# name -> (snapshot, message sent live after loading it or None, text to wait for, what it shows)
SCENARIOS = {
    "new-game": ("new-game", None, None, "Build's New Game screen, no games yet"),
    "first-build": ("first-build", None, None, "one game, built once and ready to play"),
    "builds": ("builds", None, None, "three builds: an art edit (before/after) and a failed build last"),
    "working": ("builds", "Give the robot a dash.", "Working", "a turn under way (ends with `studio release`)"),
    "question": ("builds", "Add a morning bell.", "When should the bell ring?", "a question card waiting"),
    "benchmark": ("benchmark", None, None, "the Benchmark page with one ended batch of two scripted runs"),
    "plan": ("plan", None, None, "a Plan first game at its style review: three options, the plan panel filled in"),
    "plan-working": (
        "plan",
        "Make the dusk one warmer.",
        "Warming up the dusk look.",
        "a planning turn under way (ends with `studio release`)",
    ),
}
# The benchmark's seed: its prompt (scripts/benchmark.json answers it) run on both of the scripted model's names.
BENCHMARK_PROMPT = "Make a tiny game where a paper plane glides across one room."
BENCHMARK_MODELS = ("Script", "Script 2")
# The planning session's seed: a Plan first game (scripts/plan-*.json answer it) taken to its style review.
PLAN_IDEA = "A frog delivers letters across a pond"


def snapshots() -> list[str]:
    return sorted(path.name.removesuffix(".tar.gz") for path in SNAPSHOTS.glob("*.tar.gz"))


def checked(name: str) -> str:
    if not NAME.fullmatch(name):
        raise studio.StudioError(f"{name!r} is not a snapshot name: lowercase letters, digits and dashes")
    return name


def save(name: str, desktop: Path) -> None:
    """The gateway is stopped first, so its database is settled."""
    checked(name)
    studio.call("save")
    studio.stop("browser")
    studio.stop("gateway")
    studio.stop_broker()
    SNAPSHOTS.mkdir(parents=True, exist_ok=True)
    with tarfile.open(SNAPSHOTS / f"{name}.tar.gz", "w:gz") as archive:
        for path in studio.HOME.iterdir():
            if path.name not in studio.HEAVY:  # links (toolchain, plugin) are stored as links
                archive.add(path, arcname=f"hermes/{path.name}")
        if BROWSER_STATE.is_file():
            archive.add(BROWSER_STATE, arcname=BROWSER_STATE.name)
    studio.up(desktop)
    print(f"saved {name}")


def seeded() -> dict:
    try:
        return json.loads(SEEDED.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}


def current() -> bool:
    return seeded().get("code") == studio_sync.stamp(studio_sync.SEED_INPUTS)


def load(name: str, desktop: Path, sync: bool = True) -> None:
    archive_path = SNAPSHOTS / f"{checked(name)}.tar.gz"
    if name in SEEDED_NAMES and snapshots() and not current():
        print("the snapshots were made by another engine, other seed scripts or other sandbox tools: seeding again")
        seed(desktop)
    if not archive_path.is_file():
        known = ", ".join(snapshots()) or "none yet"
        raise studio.StudioError(f"no snapshot {name!r} (saved: {known})\nFIX: python tools/dev studio seed")
    if "token" not in studio.settings():
        studio.create()  # one a failed creation left: `up` would make it after the restore, over the restored home
    if studio.alive("model"):
        studio.release()  # a held scripted turn (the working scenario) ends instead of waiting forever
    # Unpacked aside first: a damaged snapshot fails here and the current state stays as it is.
    restore = studio.SANDBOX / ".restore"
    shutil.rmtree(restore, ignore_errors=True)
    with tarfile.open(archive_path) as archive:
        archive.extractall(restore, filter="tar")
    if not (restore / "hermes").is_dir():
        raise studio.StudioError(f"{archive_path} holds no Hermes home\nFIX: python tools/dev studio seed")
    studio.stop("browser")
    studio.stop("gateway")
    studio.stop_broker()
    for path in studio.HOME.iterdir():
        if path.name not in studio.HEAVY:
            studio.remove(path)
    for path in (restore / "hermes").iterdir():
        path.replace(studio.HOME / path.name)
    BROWSER_STATE.unlink(missing_ok=True)
    if (restore / BROWSER_STATE.name).is_file():
        (restore / BROWSER_STATE.name).replace(BROWSER_STATE)
    shutil.rmtree(restore)
    studio.link_checkout()
    try:
        studio.in_hermes("--rebind-studio")
    except studio.StudioError as error:
        raise studio.StudioError(f"{error}\nFIX: python tools/dev studio seed") from error
    studio.up(desktop, sync=sync)
    if seeded().get("backend") != studio_sync.stamp(studio_sync.BACKEND, desktop):  # after `up` synced the checkout
        print("the backend or Hermes changed since the snapshots were seeded; they stay as seeded until `studio seed`")


def scenario(name: str, desktop: Path, before_turn=None, sync: bool = True) -> None:
    """A page reload would lose a live turn: ``before_turn`` is where to do one."""
    if name not in SCENARIOS:
        raise studio.StudioError(f"no scenario {name!r}; one of: {', '.join(SCENARIOS)}")
    snapshot, message, wait_for, _ = SCENARIOS[name]
    load(snapshot, desktop, sync=sync)
    if before_turn:
        before_turn()
    if message:
        studio.call("say", text=message, wait=False)
        studio.call("wait", target=wait_for, timeout=120)
    print(f"scenario {name} ready")


def seed_benchmark() -> None:
    print("running a benchmark batch", flush=True)
    studio.call("go", page="benchmark")
    studio.call("wait", target="Add models", timeout=60)  # the page has read its store
    studio.call("type", text=BENCHMARK_PROMPT, target='textarea[aria-label="Prompt"]')
    studio.call("click", target="Add models")
    studio.call("wait", target=studio.ENDPOINT, timeout=60)  # the catalog is read apart from the store
    studio.call("click", target=f'button:has-text("{studio.ENDPOINT}")')
    studio.call("wait", target=BENCHMARK_MODELS[-1], timeout=30)
    for model in BENCHMARK_MODELS:
        studio.call("click", target=f'span.cs-b-mp-label >> text="{model}"')
    studio.call("click", target="Done")
    studio.call("click", target="Run")
    try:
        studio.call("wait", target="Running", timeout=30)
        studio.call("wait", target="Export", timeout=600)  # offered once the batch has ended
    except studio.StudioError as error:
        raise studio.StudioError(f"seeding benchmark: the batch did not end ({error})") from error
    batch = next((studio.HOME / studio.hermes.PLUGIN / "benchmark" / "batch").iterdir())
    runs = json.loads((batch / "batch.json").read_text(encoding="utf-8"))["runs"]
    built = [any((batch / run["folder"] / "game" / "build").glob("game.gb*")) for run in runs]
    if [run["state"] for run in runs] != ["incomplete", "incomplete"] or not all(built):
        # Each run played the script to its build: no test plan, so not finished.
        raise studio.StudioError(f"seeding benchmark: the batch's runs did not both build the scripted game ({runs})")


def seed_plan() -> None:
    print("planning a game", flush=True)
    studio.call("go", page="build")
    studio.call("click", target='[aria-label$="switch game"]')
    studio.call("click", target='[role="menuitem"]:has-text("New game")')
    studio.call("wait", target="What are we making?", timeout=30)
    studio.call("click", target='[data-mode="plan"]')
    studio.call("type", text=PLAN_IDEA, target='[aria-label="Your game idea"]')
    studio.call("click", target="Start planning")
    try:
        studio.call("wait", target="Question 1 of 2", timeout=120)
        studio.call("click", target="Decide for me")
        studio.call("click", target="Decide for me")
        studio.call("wait", target="Here is the brief.", timeout=120)
        studio.call("wait", target="Skip the rest", timeout=30)
        studio.call("click", target="Approve")
        studio.call("wait", target="Three looks for the pond.", timeout=300)
        studio.call("wait", target="Skip the rest", timeout=30)
    except studio.StudioError as error:
        raise studio.StudioError(f"seeding plan: the session did not reach its style review ({error})") from error


def seed(desktop: Path) -> None:
    SEEDED.unlink(missing_ok=True)  # first: a seed that fails leaves nothing a load would take for current
    for name in SEEDED_NAMES:
        (SNAPSHOTS / f"{name}.tar.gz").unlink(missing_ok=True)
    studio.clear_state()
    studio.up(desktop)
    studio.call("storage", key="setup", value={"onboarded": True})
    studio.call("reload")
    for name, messages, shows in SEED:
        for message in messages:
            print(f"sending: {message}", flush=True)
            studio.call("say", text=message, timeout=900)
        try:
            studio.call("wait", target=shows, timeout=30)
        except studio.StudioError as error:
            raise studio.StudioError(f"seeding {name}: the page does not show {shows!r} ({error})") from error
        save(name, desktop)
    seed_benchmark()
    save("benchmark", desktop)
    seed_plan()
    save("plan", desktop)
    stamps = {
        "code": studio_sync.stamp(studio_sync.SEED_INPUTS),
        "backend": studio_sync.stamp(studio_sync.BACKEND, desktop),
    }
    SEEDED.write_text(json.dumps(stamps), encoding="utf-8")
    print(f"seeded: {', '.join(snapshots())}")
