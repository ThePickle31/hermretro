"""The recordings prune (backend/catalog/recordings.py) against what the real engine writes, on B's game after the test
plan's run (playtest.py): the lease a killed worker left is cleared and the broker's held in its place keeps the
engine's emulator from starting, every attempt the engine left is told kept or removable, and the checks bound to a
fresh route still pass once the rest is removed."""

import os
import signal
import time

from backend.broker import leases
from backend.catalog import finish_run, layout, recordings
from backend.library.workflow import playtest_run
from tests.acceptance import playtest
from tests.acceptance.fixture import OWNER_B


def check(suite, client_b):
    root = suite.project_b
    lease = root / leases.LEASE

    def call(tool, arguments):
        return client_b.call(OWNER_B, tool, arguments)

    # R6 replaced B's folder under its worker, so that worker's lease is not the one in the folder: start a new one.
    os.kill(call("session_status", {})["lane"]["engine_pid"], signal.SIGKILL)
    time.sleep(1.0)
    restarted = call("session_status", {})
    boot = {"romPath": str(finish_run.current_rom(root)[0]), "restart": True, "recording": {}}
    left = lease.read_text() if lease.exists() else None
    with recordings.opened(root) as (_top, _artifacts, access), leases.exclusive(access, set()) as held:
        refused = call("emulator_run", boot)
    started = call("emulator_run", boot)
    closed = call("emulator_close", {})
    route = root / "artifacts" / "playtests" / "prune-route"
    bound = playtest.record_and_bind(client_b, root, call, route)

    told, removed = {}, []
    with recordings.opened(root) as (top, artifacts, access), recordings.child(top, layout.STATE_DIR) as record:
        keep = recordings.kept(root, recordings.state(record), recordings.mappings(artifacts))
        for name in recordings.FOLDERS:
            with recordings.child(artifacts, name) as folder:
                for entry in sorted(os.listdir(folder)):
                    kept, removable = recordings.identity(folder, entry) in keep, recordings.removable(folder, entry)
                    told[f"{name}/{entry}"] = "kept" if kept else "removable" if removable else "neither"
                    if removable and not kept:
                        recordings.remove(folder, entry, access)
                        removed.append(f"{name}/{entry}")
    rerun, why = playtest_run.run(root, call, lambda _r: [])
    rerun = rerun or {"error": why}
    suite.check(
        "X3",
        "The lease a killed worker left is cleared and the broker's held in its place keeps the engine's emulator from "
        "starting, which starts once it is given back; every attempt the engine left is kept (bound, a kept result) or "
        "an attempt the prune may remove, and once those are removed every check bound to a fresh route still passes",
        "restarted" in (restarted.get("notice") or "")
        and left is not None
        and held
        and leases.is_lease_conflict(refused.get("result") or {})
        and not (started.get("result") or {}).get("isError")
        and not (closed.get("result") or {}).get("isError")
        and all(bound.values())
        and told.get("playtests/prune-route") == "kept"
        and "neither" not in told.values()
        and removed
        and rerun.get("counts", {}).get("passed") == 3
        and rerun.get("unrecorded") == [],
        left=left,
        held=held,
        refused=refused,
        closed=closed,
        told=told,
        removed=removed,
        rerun=rerun,
    )
