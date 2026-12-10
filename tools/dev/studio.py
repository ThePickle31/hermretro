"""The sandbox: a private Hermes that loads this checkout, a scripted model and a headless browser on its Webapp.

It lives in a slot outside the checkout (tools/dev/studio_slot.py), which this checkout holds until it is removed or
resets it. Nothing in the real Hermes home is changed, no sign-in is copied or borrowed and no window is opened:
the processes get no display and the browser is headless.
"""

from __future__ import annotations

import contextlib
import hashlib
import json
import os
import secrets
import shutil
import signal
import socket
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

import local_hermes as hermes
import state_files
import studio_slot
import studio_sync

TOP = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
SANDBOX = studio_slot.path(TOP)
OLD = TOP / ".dev" / "sandbox"
HOME = SANDBOX / "hermes"
PROFILE = HOME / "profiles" / hermes.STUDIO
CONFIG = SANDBOX / "sandbox.json"
PROCESSES = SANDBOX / "processes.json"
# About 1.2 GB, made on first use: kept when the sandbox's state is cleared or restored, never put in a snapshot.
HEAVY = ("installs", "cache")
# No keys or tokens, and no display, so nothing the sandbox's processes start can open a window.
KEEP_ENV = (
    "PATH",
    "HOME",
    "USER",
    "LOGNAME",
    "LANG",
    "LC_ALL",
    "TERM",
    "TMPDIR",
    "XDG_RUNTIME_DIR",
    "SHELL",
    "HERMRETRO_FLAGS",
)
FLAGS = ("benchmark",)
# Hermes borrows the Claude Code and Codex logins of the machine it runs on, and lists their sessions. The sandbox's
# processes look for both in a folder of the slot that is never made, and Hermes's managed layer switches the
# borrowing off in every profile, one that Setup makes later too: on macOS the Claude Code login is in the Keychain,
# wherever that folder is.
POLICY = "auth:\n  adopt_external_logins: false\n"
# The scripted model is the unnamed `custom` endpoint, and also this named one: the benchmark refuses the unnamed.
ENDPOINT = "sandbox"
MARKERS = {"model": "script_model.py", "gateway": "gateway run", "browser": "studio_browser.mjs"}
# Seconds between two looks at a process that is stopping or starting.
POLL = 0.1


class StudioError(Exception):
    """Something the sandbox cannot do; the message ends with what to run."""


def runtime_dir() -> Path:
    """A short private one when the sandbox's own path is too long for a socket (the plugin's limit)."""
    run = HOME / hermes.PLUGIN / "run"
    if len(os.fsencode(run / "broker.sock")) <= 100:
        return run
    return Path(f"/tmp/hermretro-sandbox-{os.getuid()}-{hashlib.sha256(str(SANDBOX).encode()).hexdigest()[:10]}")


def flags() -> str:
    asked = (name.strip() for name in os.environ.get("HERMRETRO_FLAGS", "").split(","))
    return ",".join(dict.fromkeys([*FLAGS, *(name for name in asked if name)]))


def managed() -> Path:
    """The managed layer, there for every process that is told of it. It is in the slot, not the checkout: a gateway
    outlives the worktree that started it."""
    config = SANDBOX / "managed" / "config.yaml"
    if not config.is_file() or config.read_text(encoding="utf-8") != POLICY:
        config.parent.mkdir(parents=True, exist_ok=True)
        write_whole(config, POLICY)
    return config.parent


def environment(**extra: str) -> dict[str, str]:
    env = {key: os.environ[key] for key in KEEP_ENV if key in os.environ}
    return {
        **env,
        "HERMES_HOME": str(HOME),
        "HERMRETRO_RUNTIME_DIR": str(runtime_dir()),
        "HERMRETRO_FLAGS": flags(),
        "CLAUDE_CONFIG_DIR": str(SANDBOX / "no-logins"),
        "CODEX_HOME": str(SANDBOX / "no-logins"),
        "HERMES_MANAGED_DIR": str(managed()),
        **extra,
    }


def run_hermes(*args: str, home: Path = HOME, timeout: float = 600, check: bool = True) -> str:
    done = subprocess.run(
        ["hermes", *args],
        env=environment(HERMES_HOME=str(home)),
        stdin=subprocess.DEVNULL,
        capture_output=True,
        text=True,
        timeout=timeout,
    )
    if done.returncode and check:
        tail = (done.stderr or done.stdout).strip().splitlines()[-3:]
        raise StudioError(f"`hermes {' '.join(args[:3])}` failed in the sandbox: {' '.join(tail)}")
    return done.stdout + done.stderr


def in_hermes(flag: str) -> None:
    run_hermes("--run-module", "cProfile", "-o", os.devnull, str(HERE / "studio_inside.py"), flag)


def free_port() -> int:
    with socket.socket() as probe:
        probe.bind(("127.0.0.1", 0))
        return probe.getsockname()[1]


def settings() -> dict:
    return json.loads(CONFIG.read_text(encoding="utf-8")) if CONFIG.is_file() else {}


def guard(desktop: Path) -> None:
    if shutil.which("hermes") is None:
        raise StudioError("Hermes is not installed here.\nFIX: install Hermes Agent, then run this again")
    # Hermes also loads its source checkout's .env whatever HERMES_HOME says: keys there would reach the sandbox.
    if (desktop.parents[1] / ".env").is_file():
        raise StudioError(
            f"{desktop.parents[1] / '.env'} would give the sandbox its keys\nFIX: move them to ~/.hermes/.env"
        )


@contextlib.contextmanager
def taken(desktop: Path, first=lambda: None):
    """For the life of a command that may start the sandbox. A slot changes hands with nothing running in it.
    ``first`` runs under the slot's lock and before that: what a command reads or refuses before it touches the
    slot, and what no other command of this checkout may change while this one runs. Its answer is the `as` value."""
    with studio_slot.locked(SANDBOX):
        read = first()
        if studio_slot.holds(SANDBOX, TOP):
            guard(desktop)
        else:
            take(desktop)
        yield read


def take(desktop: Path) -> None:
    """What changed while this command waited for its locks is seen here, with no other slot changing hands."""
    with studio_slot.claiming():
        guard(desktop)
        other = studio_slot.holder(SANDBOX)
        if other:
            raise StudioError(f"{other} took sandbox {SANDBOX.name} just now\nFIX: run the command again")
        if studio_slot.path(TOP) != SANDBOX:
            raise StudioError("the sandbox for this checkout changed just now\nFIX: run the command again")
        down()
        studio_slot.record(SANDBOX, TOP)


@contextlib.contextmanager
def held():
    """For the life of a command that drives the sandbox this checkout holds."""
    mine()
    with studio_slot.locked(SANDBOX):
        mine()
        yield


def mine() -> None:
    if not studio_slot.holds(SANDBOX, TOP):
        raise StudioError("the sandbox is not up\nFIX: python tools/dev studio up")


def create() -> None:
    clear_state()  # what a try that failed left
    print(f"creating sandbox {SANDBOX.name} (once)…", flush=True)
    HOME.mkdir(parents=True, exist_ok=True)
    ports = settings().get("ports") or {"model": free_port(), "webapp": free_port()}
    in_hermes("--finish-profile")
    # Installed in the default profile too, as a user's is: the page asks the profile the app is on first.
    (HOME / "plugins").mkdir(exist_ok=True)
    (HOME / "plugins" / hermes.PLUGIN).symlink_to(TOP, target_is_directory=True)
    run_hermes("plugins", "enable", hermes.PLUGIN)
    for home in (HOME, PROFILE):
        for key, value in (
            ("model.provider", "custom"),
            ("model.default", "script"),
            ("model.base_url", f"http://127.0.0.1:{ports['model']}/v1"),
            ("model.context_length", "128000"),
            ("auxiliary.title_generation.enabled", "false"),
        ):
            run_hermes("config", "set", key, value, home=home)
        with (home / ".env").open("a", encoding="utf-8") as env_file:
            env_file.write("OPENAI_API_KEY=sandbox\n")  # the custom endpoint wants a key; the model ignores it
    name_endpoint(ports["model"])
    for key, value in (("webapp.enabled", "true"), ("webapp.port", str(ports["webapp"])), ("onboarding.run", "false")):
        run_hermes("config", "set", key, value)
    # The toolchain (2.4 GB) is the real one's, read through a link; without one, Setup installs into the sandbox.
    toolchain = hermes.hermes_root() / hermes.PLUGIN / ".cache" / "toolchain"
    (HOME / hermes.PLUGIN / ".cache").mkdir(parents=True, exist_ok=True)
    if toolchain.is_dir():
        (HOME / hermes.PLUGIN / ".cache" / "toolchain").symlink_to(toolchain, target_is_directory=True)
    (SANDBOX / "model.port").write_text(str(ports["model"]), encoding="utf-8")
    write_settings({**settings(), "ports": ports, "token": secrets.token_urlsafe(24), "endpoint": ENDPOINT})


def write_settings(body: dict) -> None:
    write_json(CONFIG, body)


def write_json(path: Path, body: dict) -> None:
    write_whole(path, json.dumps(body, indent=2))


def write_whole(path: Path, text: str) -> None:
    """Moved into place whole: a reader, or a write that was interrupted, never meets half a file."""
    temporary = path.with_name(f".{path.name}.{os.getpid()}")
    temporary.write_text(text, encoding="utf-8")
    os.chmod(temporary, 0o600)
    os.replace(temporary, path)


def name_endpoint(port: int) -> None:
    """At its own address: Hermes folds two endpoints at one address into one."""
    endpoint = f"providers.{ENDPOINT}"
    for home in (HOME, PROFILE):
        for key, value in (
            (f"{endpoint}.api", f"http://127.0.0.1:{port}/benchmark/v1"),
            (f"{endpoint}.api_key", "sandbox"),
            (f"{endpoint}.transport", "chat_completions"),
            (f"{endpoint}.default_model", "script"),
            (f"{endpoint}.context_length", "128000"),
        ):
            run_hermes("config", "set", key, value, home=home)


def process(pid: int) -> tuple[str | None, str]:
    """An exact mark of when ``pid`` started, and its command line now; None and "" when it is gone (an exited child
    nobody reaped yet, a zombie, counts as gone). Linux: the start tick in /proc (ps's lstart is the clock minus the
    uptime there, so one process can read a second apart). macOS: ps's lstart in the C locale, which it reads from the
    process's own start time."""
    proc = Path(f"/proc/{pid}")
    if proc.is_dir():
        try:
            state, *fields = (proc / "stat").read_text().rsplit(")", 1)[1].split()
            command = (proc / "cmdline").read_bytes().replace(b"\0", b" ").decode(errors="replace").strip()
        except (OSError, ValueError):
            return None, ""
        return (f"tick:{fields[18]}", command) if state != "Z" and len(fields) > 18 else (None, "")
    plain = {**os.environ, "LC_ALL": "C"}
    row = subprocess.run(
        ["ps", "-ww", "-o", "lstart=", "-o", "stat=", "-o", "command=", "-p", str(pid)],
        capture_output=True,
        text=True,
        env=plain,
    )
    fields = row.stdout.split()
    if len(fields) < 7 or fields[5].startswith("Z"):
        return None, ""
    return f"lstart:{' '.join(fields[:5])}", " ".join(fields[6:])


def legacy_started(pid: int) -> str:
    """ps's lstart as the sandbox recorded it before marks were exact: in the caller's locale, as printed."""
    return subprocess.run(["ps", "-o", "lstart=", "-p", str(pid)], capture_output=True, text=True).stdout.strip()


def tracked() -> dict:
    return json.loads(PROCESSES.read_text(encoding="utf-8")) if PROCESSES.is_file() else {}


def alive(name: str, entry: dict | None = None) -> bool:
    """A command line may read empty while Node starts (it moves its arguments), which still counts as ours. The `hermes`
    launcher replaces itself, so only the marker is checked, not the whole line."""
    entry = entry if entry is not None else tracked().get(name)
    if not entry or not isinstance(entry.get("started"), str):
        return False
    started, command = process(entry["pid"])
    if started is None or (command and MARKERS[name] not in command):
        return False
    recorded = entry["started"]
    if recorded.startswith(("tick:", "lstart:")):
        return started == recorded
    # A record from before the marks were exact holds ps's lstart text, a second apart at best: compare it the way it
    # was made, and only with the marker actually seen.
    return bool(command) and legacy_started(entry["pid"]) == recorded


def start(name: str, argv: list[str], record: dict | None = None, **extra: str) -> None:
    (SANDBOX / "logs").mkdir(exist_ok=True)
    with open(SANDBOX / "logs" / f"{name}.log", "ab") as log:
        child = subprocess.Popen(
            argv,
            cwd=TOP,
            env=environment(**extra),
            stdin=subprocess.DEVNULL,
            stdout=log,
            stderr=subprocess.STDOUT,
            start_new_session=True,
        )
    entries = tracked()
    entries[name] = {"pid": child.pid, "started": process(child.pid)[0], **(record or {})}
    write_json(PROCESSES, entries)


def note(name: str, **fields: str) -> None:
    entries = tracked()
    if any(entries[name].get(field) != value for field, value in fields.items()):
        entries[name].update(fields)
        write_json(PROCESSES, entries)


def stop(name: str) -> None:
    entry = tracked().get(name)
    if alive(name, entry):
        pid = entry["pid"]
        os.killpg(pid, signal.SIGTERM)
        end = time.monotonic() + 10
        while process(pid)[0] is not None and time.monotonic() < end:
            time.sleep(POLL)
        if alive(name, entry):  # still the same process, not a new one that took its pid
            os.killpg(pid, signal.SIGKILL)
    entries = tracked()
    entries.pop(name, None)
    if SANDBOX.is_dir():
        write_json(PROCESSES, entries)


def stop_older(name: str, code: str) -> None:
    """One started from other code than the checkout's now: `up` starts it again."""
    if alive(name) and tracked()[name].get("code") != code:
        stop(name)


def brokers() -> list[int]:
    """The plugin's broker starts in its own session, so it is found by its command line and run folder."""
    listing = subprocess.run(["ps", "-A", "-ww", "-o", "pid=,command="], capture_output=True, text=True)
    if listing.returncode:
        raise StudioError(f"ps could not list the processes: {listing.stderr.strip()}\nFIX: run `ps -A` and see why")
    found = []
    for row in listing.stdout.splitlines():
        pid, _, command = row.strip().partition(" ")
        if "-m backend.broker " in command and f" --state-dir {runtime_dir()} " in f"{command} ":
            found.append(int(pid))
    return found


def stop_broker(timeout: float = 30) -> None:
    """Until it is gone: it closes its engine workers and removes its socket before it exits, and what follows hands
    its home to another checkout, replaces it or removes it."""
    for pid in brokers():
        with contextlib.suppress(ProcessLookupError):
            os.kill(pid, signal.SIGTERM)
    end = time.monotonic() + timeout
    while running := brokers():
        if time.monotonic() > end:
            pids = " ".join(map(str, running))
            raise StudioError(f"the sandbox's broker did not stop\nFIX: look at it (ps -ww -p {pids}), then run again")
        time.sleep(POLL)


def wait_for(check, what: str, timeout: float = 90) -> None:
    end = time.monotonic() + timeout
    while not check():
        if time.monotonic() > end:
            raise StudioError(f"{what} did not come up within {timeout:.0f} s\nFIX: read {SANDBOX / 'logs'}")
        time.sleep(POLL)


def answers(url: str) -> bool:
    """A gateway that is still starting answers 503, and a page loaded then never becomes the app."""
    try:
        urllib.request.urlopen(url, timeout=2).close()
    except urllib.error.HTTPError as error:
        return error.code < 500
    except OSError:
        return False
    return True


def link_checkout() -> None:
    """A slot's last holder, a snapshot's seeding checkout or a mockup round that stopped early left them elsewhere."""
    for home in (HOME, PROFILE):
        link = home / "plugins" / hermes.PLUGIN
        if link.is_symlink():
            hermes.point(link, TOP)


def build_webapp(desktop: Path) -> None:
    """Hermes builds its Webapp in a few minutes the first time, and takes over a second to say one is current: it is
    asked once for each commit a Hermes folder is at. One changed with no commit: `hermes webapp --build-only`."""
    source = desktop.parents[1]
    commit = studio_sync.git("rev-parse", "HEAD", cwd=source).stdout.strip()
    built = {"hermes": str(source), "commit": commit}
    if commit and settings().get("webapp") == built:
        return
    run_hermes("webapp", "--build-only", timeout=1800)
    if commit:
        write_settings({**settings(), "webapp": built})


def up(desktop: Path, sync: bool = True) -> None:
    moved = studio_sync.sync_checkout() if sync else False
    if (OLD / "sandbox.json").is_file():
        print(f"{OLD} is this checkout's old sandbox, no longer used: remove it once nothing of it runs")
    if "token" not in settings():  # never made, or cleared to be made again
        create()
    link_checkout()
    ports = settings()["ports"]
    if settings().get("endpoint") != ENDPOINT:  # a sandbox made before the named endpoint
        stop("gateway")
        name_endpoint(ports["model"])
        write_settings({**settings(), "endpoint": ENDPOINT})
    build_webapp(desktop)
    backend = studio_sync.stamp(studio_sync.BACKEND, desktop)
    started = tracked().get("gateway") or {}
    serves = {"code": backend, "flags": flags(), "borrows": "nothing"}
    if alive("gateway") and any(started.get(key) != value for key, value in serves.items()):
        print("the backend, Hermes, the flags or what the gateway can reach changed since it started: restarting it")
        stop("gateway")
    model = studio_sync.stamp(("tools/dev/script_model.py", "tools/dev/state_files.py"), desktop)
    stop_older("model", model)
    if not alive("model"):
        names = [
            f"GAMES={HOME / hermes.PLUGIN / 'games'}",
            f"ART={state_files.FOLDER / 'art'}",
            f"ENGINE={TOP / 'engine'}",
        ]
        start(
            "model",
            [
                sys.executable,
                str(HERE / "script_model.py"),
                str(SANDBOX / "model.port"),
                str(state_files.FOLDER),
                *names,
            ],
            record={"code": model},
        )
    if not alive("gateway"):
        stop_broker()  # one an earlier gateway left, however that gateway ended, runs the code of its time
        start("gateway", ["hermes", "gateway", "run", "--external-supervisor"], record=serves)
    wait_for(lambda: answers(f"http://127.0.0.1:{ports['webapp']}/"), "the sandbox's gateway")
    serving = "{pid} {started}".format(**tracked()["gateway"])  # the pid too: macOS's start mark is to the second
    browser = studio_sync.stamp(("tools/dev/studio_browser.mjs",), desktop)
    stop_older("browser", browser)
    port = SANDBOX / "browser.port"
    # The browser's entry names the gateway whose page it shows, so a page of an earlier gateway is reloaded even
    # when the `up` that started this one ended before it got here.
    if alive("browser") and port.is_file() and (moved or tracked()["browser"].get("gateway") != serving):
        try:
            call("reload")
        except (StudioError, OSError):
            stop("browser")  # one that cannot show the page again is replaced by one that signs in anew
    if not (alive("browser") and port.is_file()):
        stop("browser")  # one an interrupted `up` left before it was ready
        port.unlink(missing_ok=True)
        start(
            "browser",
            ["node", str(HERE / "studio_browser.mjs"), str(SANDBOX), str(desktop)],
            record={"code": browser},
            STUDIO_TOKEN=settings()["token"],
        )
        wait_for(lambda: (SANDBOX / "browser.port").is_file() or not alive("browser"), "the sandbox's browser")
        if not alive("browser"):
            log = (SANDBOX / "logs" / "browser.log").read_text(encoding="utf-8", errors="replace")
            raise StudioError(f"the sandbox's browser stopped:\n{log.strip()[-1500:]}")
    note("browser", gateway=serving)
    print(f"sandbox up: Webapp on 127.0.0.1:{ports['webapp']}, model on {ports['model']} ({SANDBOX})")


def down() -> None:
    for name in ("browser", "gateway", "model"):
        stop(name)
    stop_broker()


def reset() -> None:
    down()
    shutil.rmtree(SANDBOX)  # links (the toolchain, the plugin) are removed, never followed
    print(f"sandbox {SANDBOX.name} removed")


def remove(path: Path) -> None:
    if path.is_dir() and not path.is_symlink():
        shutil.rmtree(path)
    else:
        path.unlink()


def clear_state() -> None:
    """The ports stay: the Hermes home in a snapshot saved by hand names them. So does the Webapp Hermes was asked
    for, which is Hermes's and no part of the slot's state."""
    down()
    if CONFIG.is_file():
        write_settings({key: value for key, value in settings().items() if key in ("ports", "webapp")})
    for path in SANDBOX.iterdir():
        if path.name not in {HOME.name, "snapshots", studio_slot.RECORD, CONFIG.name}:
            remove(path)
    if HOME.is_dir():
        for path in HOME.iterdir():
            if path.name not in HEAVY:
                remove(path)


def sealed() -> None:
    """A gateway started before the sandbox kept this machine's logins from it still finds them: nothing drives its
    page until `up` has started it again."""
    if alive("gateway") and tracked()["gateway"].get("borrows") != "nothing":
        raise StudioError("the sandbox's gateway can reach this machine's logins\nFIX: python tools/dev studio up")


def reload() -> None:
    sealed()
    hermes.reload(HOME, "default")
    if PROFILE.is_dir():  # none before Setup has run (the first-run state)
        hermes.reload(HOME, hermes.STUDIO)
    call("reload")


def call(verb: str, **args) -> dict:
    port_file = SANDBOX / "browser.port"
    if not (alive("browser") and port_file.is_file()):
        raise StudioError("the sandbox is not up\nFIX: python tools/dev studio up")
    request = urllib.request.Request(
        f"http://127.0.0.1:{port_file.read_text().strip()}/do",
        data=json.dumps({"verb": verb, **args}).encode("utf-8"),
        headers={"Content-Type": "application/json", "x-studio-token": settings()["token"]},
    )
    try:
        with urllib.request.urlopen(request, timeout=float(args.get("timeout", 600)) + 30) as answer:
            return json.loads(answer.read())
    except urllib.error.HTTPError as error:
        raise StudioError(json.loads(error.read() or b"{}").get("error", str(error))) from error


def release() -> None:
    port = settings()["ports"]["model"]
    urllib.request.urlopen(urllib.request.Request(f"http://127.0.0.1:{port}/control/release", data=b"{}"), timeout=5)
