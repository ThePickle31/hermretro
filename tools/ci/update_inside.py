from __future__ import annotations

import base64
import json
import os
import shutil
import socket
import subprocess
import sys
import threading
import time
from pathlib import Path

from clean_install_check import environment


def inside_command(args, phase: str, out: Path) -> list[str]:
    script = str(Path(__file__).resolve().with_name("clean_install_check.py"))
    if args.hermes_python:
        command = [args.hermes_python, "-I", script]
    else:  # the `hermes` launcher runs only modules in its environment; cProfile is one that runs a script
        command = ["hermes", "--run-module", "cProfile", "-o", os.devnull, script]
    return [*command, "--inside", phase, str(out)]


def inside_environment(tmp: Path, root: Path) -> dict:
    # A broker this leaves behind (a failed run) stops by itself within a minute.
    return environment(tmp, root, {"HERMRETRO_BROKER_IDLE_SECONDS": "60"})


def settle_default_plugins(args, tmp: Path, root: Path) -> None:
    out = tmp / "defaults.json"
    out.unlink(missing_ok=True)
    done = subprocess.run(
        inside_command(args, "defaults", out),
        env=environment(tmp, root),
        cwd=tmp,
        stdin=subprocess.DEVNULL,
        capture_output=True,
        text=True,
        timeout=1200,
    )
    found = json.loads(out.read_text()) if out.is_file() else {"fatal": (done.stdout + done.stderr)[-FATAL_CHARS:]}
    print(f"$ Hermes's own default plugins, waited for  [{root.name}] -> {found}", flush=True)
    if "fatal" in found:
        raise SystemExit(
            found["fatal"] + "\nFIX: Hermes's default plugin install did not end in a clean Hermes home; "
            "_settle_default_plugins in tools/ci/update_inside.py calls hermes_cli.default_plugins.install_and_record"
        )


PNG = (
    "data:image/png;base64,"
    + base64.b64encode(
        bytes.fromhex(
            "89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c489"
            "0000000d4944415478da63f8cfc0f01f0005000201a5f7a1a40000000049454e44ae426082"
        )
    ).decode()
)


FATAL_CHARS = 3000
SOUL = Path("profile") / "SOUL.md"


def doctor_failed(failed: SystemExit) -> dict:
    """It may have started a broker first, so the one that answers is named, and the check stops it too."""
    return {"fatal": str(failed)[-FATAL_CHARS:], "broker_pid": answering_broker()[0]}


def inside(phase: str, out: str) -> int:
    # Every outcome goes into `out`: the cProfile launcher swallows SystemExit, and with it the exit code.
    try:
        alone = {"kept": _keep_the_old_code, "defaults": _settle_default_plugins}.get(phase)
        result = alone() if alone else _use_the_plugin(phase, Path(out))
    except BaseException as error:
        import traceback

        result = {"fatal": "".join(traceback.format_exception(error))[-FATAL_CHARS:]}
    Path(out).write_text(json.dumps(result))
    return 0


# Where each module the check drives lives, newest layout first.
LAYOUTS = {
    "paths": (".backend.system.paths",),
    "fingerprint": (".backend.system.fingerprint", ".backend.system.paths"),
    "client": (".backend.broker.client",),
    "host": (".backend.hermes.host",),
    "install_swap": (".backend.library.install.install_swap", ".backend.library.install_swap"),
    "asset_versions": (".backend.assets.versions",),
    "history": (".backend.history.rpcs",),
    "studio_profile": (".backend.setup.profile.studio_profile", ".backend.setup.studio_profile"),
}


def rpc(name: str, params: dict | None = None) -> dict:
    from hermes_cli.plugin_rpc import plugin_rpc_handler  # type: ignore[import-not-found]

    handler = plugin_rpc_handler(f"plugin.hermretro.{name}")
    if handler is None:
        raise SystemExit(f"the plugin registered no {name} RPC in this profile")
    answer = handler(dict(params or {}), session_id=None)
    if not isinstance(answer, dict) or not answer.get("ok"):
        raise SystemExit(f"plugin.hermretro.{name} {params or ''} answered {answer}")
    return answer


def module(role: str):
    for suffix in LAYOUTS[role]:
        found = [m for name, m in list(sys.modules.items()) if name.endswith(suffix)]
        if found:
            return found[0]
    raise SystemExit(f"the installed version has none of {LAYOUTS[role]}: add its layout to LAYOUTS")


def _settle_default_plugins() -> dict:
    """Hermes's own coordinator of that install: it waits for a detached one to end, installs what is left and
    records the outcome, so no later start begins another."""
    from hermes_cli.default_plugins import install_and_record  # type: ignore[import-not-found]

    outcome = install_and_record()
    return {"installed": outcome.get("installed", []), "owed": outcome["owed"]}


def _keep_the_old_code() -> dict:
    """It must keep the broker the new version's drive started, not shut it down for its own each time."""
    rpc("status")  # loads the plugin
    rpc("doctor")  # what the page calls, with the old broker, so its code is loaded too
    print(READY, flush=True)
    if sys.stdin.readline().strip() != GO:  # the caller updates the plugin folder and runs the new drive first
        raise SystemExit("the check ended before the old gateway's turn")
    try:
        rpc("doctor")
    except SystemExit as failed:
        return doctor_failed(failed)
    pid, error = answering_broker()
    if pid is None:
        raise SystemExit(f"no broker answers the old gateway after its doctor RPC: {error}")
    try:
        _check_keep_both()
    except (Exception, SystemExit) as error:
        return {"broker_pid": pid, "fatal": f"Keep both in the old gateway failed after the update: {error}"}
    return {"broker_pid": pid}


def _check_keep_both() -> None:
    """Registration loaded the released gateway. Its first event now imports the updated listeners from disk.
    Check the transfers too: released gateways log a listener import failure and carry on without that listener."""
    paths = module("paths")
    if tuple(map(int, paths.PLUGIN_VERSION.split("."))) < (0, 0, 13):
        return  # Keep both first shipped in v0.0.13.
    swap, versions, history = module("install_swap"), module("asset_versions"), module("history")
    host = module("host")
    registry = host.registry() if hasattr(host, "registry") else host._registry()
    games = paths.games_dir(create=True).resolve()
    root, staged = games / "gateway-check", games / ".install-check" / "game"
    root.mkdir()
    (root / "gateway-check.gbsproj").write_text(json.dumps({"name": "Gateway Check"}))
    swap.layout.ensure(root)
    swap.layout.write_state(root, swap.layout.INSTALL_FILE, {"source": {}, "mode": "game+source"})
    shutil.copytree(root, staged)
    image = root / "edited.png"
    image.write_bytes(base64.b64decode(PNG.split(",")[1]))
    old = registry.upsert(str(root))["id"]
    versions._keep_version(image, root)
    base = history._snapshots_dir()
    snapshot = history.snapshots.take(base, old, root, identity=swap.layout.game_identity(root))

    backend = paths.__name__.removesuffix(".system.paths")
    if any(f"{backend}.{feature}.listeners" in sys.modules for feature in ("history", "assets")):
        raise SystemExit("the gateway loaded event listeners before Keep both could exercise the first event")
    remix = Path(swap.keep_both(root, registry, staged=staged)["remix"])
    if image.exists() or not (remix / image.name).is_file():
        raise SystemExit("the edited copy and the staged update were not kept separately")
    kept = versions._kept_versions(versions._versions_dir(remix / image.name, remix))
    if len(kept) != 1 or kept[0].read_bytes() != (remix / image.name).read_bytes():
        raise SystemExit("the edited copy lost its image versions")
    new = swap.project.game_id(remix)
    builds = history.snapshots.list_snapshots(base, new, identity=swap.layout.game_identity(remix))
    if [build["id"] for build in builds] != [snapshot["id"]] or history.snapshots.list_snapshots(base, old):
        raise SystemExit("the edited copy lost its build history")


def answering_broker() -> tuple[int | None, str]:
    client, error = module("client").try_connect(module("paths").runtime_dir())
    if client is None:
        return None, str(error)
    with client:
        return client.hello.get("pid"), ""


def _use_the_plugin(phase: str, out: Path) -> dict:
    rpc("status")  # loads the plugin
    result: dict = {"problems": []}
    paths, client_module, fingerprint = module("paths"), module("client"), module("fingerprint")
    if phase == "old":
        host = module("host")
        # The page's studio_profile RPC without its Hermes config commands (the caller enables the plugin). The
        # page creates the profile with the plugin's description, which the CLI cannot set: mark it as ours.
        studio_profile = module("studio_profile")
        marker = studio_profile.studio_dir() / studio_profile.MARKER
        marker.parent.mkdir(parents=True, exist_ok=True)
        marker.write_text("{}")
        studio_profile.finish(Path(os.environ["HERMES_HOME"]), enabled=[], run=lambda *_: None)
        # As a profile this version made has it: the new version must put its own in its place.
        shutil.copyfile(paths.PLUGIN_ROOT / SOUL, studio_profile.studio_dir() / "SOUL.md")
        project = paths.games_dir(create=True) / "update-check"
        project.mkdir()
        (project / "update-check.gbsproj").write_text(json.dumps({"name": "Update Check"}))
        registry = host.registry if hasattr(host, "registry") else host._registry  # older releases
        entry = registry().upsert(str(project))
        rpc("game_thumb", {"id": entry["id"], "png": PNG})
        rpc("build", {"action": "start", "stored": "update-check-chat", "name": "Second Game"})
        paths.DEPS_ROOT.mkdir(parents=True, exist_ok=True)
        (paths.DEPS_ROOT / "update-check.txt").write_text("downloads stay")
    else:
        if old_soul_kept(module("studio_profile"), paths.PLUGIN_ROOT):
            result["problems"].append("the hermretro profile still has the SOUL.md the old version shipped")
            result["fix"] = (
                "add the hash of the new profile/SOUL.md at the end of SHIPPED_SOULS in "
                "backend/setup/profile/studio_profile.py, keeping every hash before it"
            )
        for kept in (paths.library_dir() / "thumbs", paths.DEPS_ROOT / "update-check.txt"):
            if not (any(kept.iterdir()) if kept.is_dir() else kept.is_file()):
                result["problems"].append(f"{kept} is gone after the update")
                result["fix"] = "the user's folder (games, library, downloads) must survive an update"
    games = rpc("games")
    result["games"] = [{"id": game["id"], "title": game.get("title")} for game in games["games"]]
    result["pending"] = [item.get("storedId") for item in games.get("pending", [])]
    result["hermretro_home"] = str(paths.hermretro_home())
    try:
        rpc("doctor")  # the first call that needs the broker: starts one, or replaces one running other code
    except SystemExit as failed:
        return doctor_failed(failed)
    client, error = client_module.try_connect(paths.runtime_dir())
    if client is None:
        raise SystemExit(f"no broker answers after the doctor RPC: {error}")
    with client:
        result["broker_socket"] = str(paths.runtime_dir() / "broker.sock")
        result["broker_pid"] = client.hello.get("pid")
        result["broker_code"] = client.hello.get("code_fingerprint")
        result["code"] = fingerprint.code_fingerprint() if hasattr(fingerprint, "code_fingerprint") else None
        if phase == "new" and client.hello.get("code_fingerprint") != fingerprint.code_fingerprint():
            result["problems"].append(f"the broker answering runs other code: {client.hello}")
            result["fix"] = "backend/broker/client.ensure_broker must replace a broker from another build"
    old_run = json.loads((out.parent / "old.json").read_text()) if phase == "new" else {}
    if phase == "new" and old_run.get("broker_code") != result["code"]:
        old_pid = old_run["broker_pid"]
        for _ in range(50):  # the replaced broker exits on the shutdown, with the caller's held connection open
            if not alive(old_pid):
                break
            time.sleep(0.1)
        else:
            result["problems"].append(f"the old version's broker (pid {old_pid}) is still running")
            result["fix"] = "a broker from another build must exit when asked to shut down while idle"
    return result


def old_soul_kept(studio_profile, plugin: Path) -> bool:
    home = studio_profile.studio_dir()
    studio_profile.refresh_soul(home)
    return (home / "SOUL.md").read_bytes() != (plugin / SOUL).read_bytes()


READY, GO = "the old gateway is running", "go"


class OldGateway:
    def __init__(self, args, tmp: Path, root: Path, fix: str):
        self.fix = fix
        self.out = tmp / "kept.json"
        self.broker_pid: int | None = None
        self.process = subprocess.Popen(
            inside_command(args, "kept", self.out),
            env=inside_environment(tmp, root),
            cwd=tmp,
            stdin=subprocess.PIPE,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
        )
        self.said: list[str] = []
        self.ready = threading.Event()
        self.ended = threading.Event()  # its output is read to the end by a thread, so no line waits in a buffer
        self.reader = threading.Thread(target=self._read, daemon=True)
        self.reader.start()

    def _read(self) -> None:
        for line in self.process.stdout:
            self.said.append(line)
            if line.strip() == READY:
                self.ready.set()
        self.ended.set()
        self.ready.set()

    def wait_ready(self) -> None:
        if not self.ready.wait(300) or self.ended.is_set():
            self.stop()
            raise SystemExit(
                f"the old version's gateway did not start: {self._failure()}\nFIX: reproduce with "
                f"python tools/ci/clean_install_check.py{self.fix}"
            )

    def problems(self, after: dict) -> list[str]:
        try:
            self.process.stdin.write(GO + "\n")
            self.process.stdin.close()
            self.process.wait(timeout=300)
        except (OSError, subprocess.TimeoutExpired):
            self.stop()
        self.reader.join(5)
        found = json.loads(self.out.read_text()) if self.out.is_file() else {"fatal": self._failure()}
        self.broker_pid = found.get("broker_pid")
        if "fatal" in found:
            return [
                found["fatal"] + "\nFIX: a gateway of the old version, still running after the update, must work "
                "with the new broker and any listeners first loaded after the update; reproduce with "
                f"python tools/ci/clean_install_check.py{self.fix}"
            ]
        if found.get("broker_pid") != after.get("broker_pid"):
            return [
                f"the old version's gateway replaced the new broker (pid {after.get('broker_pid')}) with pid "
                f"{found.get('broker_pid')}: the two name the same code differently\nFIX: the broker's "
                "loaded_fingerprint must follow the released clients' rule (fingerprint.release_fingerprint); "
                f"reproduce with python tools/ci/clean_install_check.py{self.fix}"
            ]
        return []

    def stop(self) -> None:
        if self.process.poll() is None:
            self.process.kill()
            self.process.wait()

    def _failure(self) -> str:
        found = json.loads(self.out.read_text()).get("fatal", "") if self.out.is_file() else ""
        return ("".join(self.said)[-2000:] + found) or "(no output)"


def hold_open(socket_path: str) -> socket.socket:
    """A connection to the broker that sends nothing: while it is open the broker never exits for idleness."""
    held = socket.socket(socket.AF_UNIX, socket.SOCK_STREAM)
    try:
        held.connect(socket_path)
    except OSError as error:
        held.close()
        raise SystemExit(
            f"the old version's broker no longer listens at {socket_path} right after its drive: {error}\n"
            "FIX: the old drive must leave its broker running; reproduce with "
            "python tools/ci/clean_install_check.py --update-from"
        ) from error
    return held


def drive_holding(held: socket.socket, pid: int, alive, drive, fix: str):
    """Closed only afterwards: closed before, the old broker could idle out between this liveness check and the new
    client's connect, and a broker started from nothing would look like a replaced one. Holding it does not stop
    the replacement: the broker exits on an explicit shutdown with connections open (a silent one included;
    tests/backend/broker/test_broker_socket.py pins that)."""
    try:
        gone = old_broker_gone(pid, alive(pid), fix)
        if gone:
            raise SystemExit(gone)
        return drive()
    finally:
        held.close()


def old_broker_gone(pid: int, alive: bool, fix: str) -> str | None:
    if alive:
        return None
    return (
        f"the old version's broker (pid {pid}) exited before the new version's first call, so the check cannot "
        "show whether the update replaces it or keeps it\nFIX: keep the old broker running until the new drive "
        "(update_inside.hold_open must hold a connection to it); reproduce with "
        f"python tools/ci/clean_install_check.py{fix}"
    )


def alive(pid: int) -> bool:
    try:
        os.kill(pid, 0)
    except ProcessLookupError:
        return False
    except PermissionError:
        return True
    state = subprocess.run(["ps", "-o", "stat=", "-p", str(pid)], capture_output=True, text=True).stdout.strip()
    return bool(state) and not state.startswith("Z")  # a zombie has exited; its parent has not reaped it yet
