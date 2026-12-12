"""The page runs the factory reset's parts one call at a time, so it can show each step."""

from __future__ import annotations

from pathlib import Path

from ...broker import BrokerUnavailable
from ...hermes import api as hermes_api
from ...hermes import host
from ...hermes.declare import rpc
from ...toolchain import provision
from ..broker_stop import broker_stopped
from ..profile import studio_profile
from . import parts

logger = host.logger


def _homes() -> list[Path]:
    """The profiles whose hermretro settings a reset clears: this one, and the one hermretro was installed into."""
    homes = [host.profile_home()]
    installed = studio_profile.installed_in().get("profile")
    if installed:
        home = hermes_api.profile_dir(installed)
        if home.resolve() != homes[0].resolve():
            homes.append(home)
    return homes


@rpc("reset_plan")
def rpc_reset_plan(ctx):
    def answer(params, **_kwargs):
        try:
            return parts.plan(host.data_dir())
        except Exception as error:
            logger.exception("hermretro reset_plan failed")
            return {"ok": False, "error": f"{type(error).__name__}: {error}"}

    return answer


@rpc("reset")
def rpc_reset(ctx):
    def run(params, **_kwargs):
        part = (params or {}).get("part")
        if part != "stop" and part not in parts.PARTS:
            return {"ok": False, "code": "UNKNOWN_PART", "error": f"There is no part {part!r} to reset."}
        try:
            if part in ("settings", "links"):
                return parts.clear(part, host.data_dir(), _homes())
            # A part that cannot go as things stand says so before anything is stopped: `stop` names the parts to come.
            ahead = (params.get("parts") or []) if part == "stop" else [part]
            for one in ahead if isinstance(ahead, list) else []:
                refused = parts.refusal(one)
                if refused:
                    return refused
            # Idle workers close with the broker: a game left open in a chat does not hold the reset back.
            with broker_stopped(replace=True) as refused:
                if refused:
                    return refused
                if part == "stop":
                    return {"ok": True}
                done = parts.clear(part, host.data_dir(), [])
            if part == "benchmark" and (done.get("ok") or done.get("partly")):
                hermes_api.broadcast("benchmark", {"reset": True})  # every open Benchmark page reads its store again
            return done
        except provision.ProvisionError as error:
            return {"ok": False, "code": error.code, "error": str(error)}
        except BrokerUnavailable as error:
            return {"ok": False, "code": "UNAVAILABLE", "error": str(error)}
        except Exception as error:
            logger.exception("hermretro reset failed")
            return {"ok": False, "error": f"{type(error).__name__}: {error}"}

    return run
