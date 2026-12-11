from __future__ import annotations

import time

from ..broker import BrokerNotRunning, BrokerUnavailable, OtherCopyBusy
from ..hermes import host
from ..hermes.declare import rpc
from ..system import engine_check, fingerprint, flags, host as host_os, node_discovery, paths
from ..system.profiles import STUDIO_PROFILE
from . import (
    claude_login,
    downloads,
    first_run,
    page_art,
    plugin_settings,
    prepared_copies,
    progress as onboarding,
    provision,
    recovery,
    releases,
    studio_profile,
    studio_providers,
)
from . import reset_rpcs as _reset_rpcs_mod
from .broker_stop import broker_stopped

logger = host.logger

# host's helpers are looked up at call time, so one patch of host.<name> reaches every module.

_COMPONENT_LABELS = {
    "node": "Node.js",
    "runtime": "hermretro engine",
    "cli": "GB Studio CLI",
    "gbdk": "GBDK compiler",
    "python": "Python (emulator)",
    "pyboy": "PyBoy emulator",
    "pillow": "Pillow imaging",
    "uv": "uv installer",
    "desktop": "GB Studio desktop editor",
}


_OPTIONAL_COMPONENTS = {"desktop"}


def _platform_report() -> dict:
    found = host_os.describe()
    reported = provision._node_platform()  # cached per Node executable
    node_arch = reported[1] if reported else None
    return {
        **found,
        "node_arch": node_arch,
        "qualified": found["supported"]
        and not found["rosetta"]
        and found["machine"] in ("arm64", "x64")
        and node_arch in (None, found["machine"]),
    }


# The backend code this gateway process loaded. When the files on disk change (a plugin update), the running
# Hermes keeps the old code until it restarts: the page says so.
LOADED_FINGERPRINT = fingerprint.code_fingerprint()


@rpc("first_run")
def rpc_first_run(ctx):
    return first_run.handler(ctx, rpc_doctor(ctx, first_run=True), host.ensure_broker)


@rpc("status")
def rpc_status(ctx):
    def status(params, **_kwargs):
        try:
            node = node_discovery.find_node()
            answer = {
                "ok": True,
                "plugin": {
                    "id": paths.PLUGIN_ID,
                    "version": paths.PLUGIN_VERSION,
                    # The profile Hermes installed this copy into: updates run there.
                    "installed_in": studio_profile.installed_in(),
                    # The folder this process loaded the plugin from: with restart_needed, whether it runs what a
                    # profile loads now.
                    "root": str(paths.PLUGIN_ROOT),
                    "home": str(paths.hermretro_home()),
                },
                # Linux and macOS on arm64 or x64 are supported alike; Rosetta works but is slow.
                "platform": _platform_report(),
                "node": {
                    "found": node["found"],
                    "version": node["version"],
                    "required": node["required"],
                    "ok": node["ok"],
                },
                "engine": engine_check.verify_engine(),
                "deps": prepared_copies.summary(),
                **plugin_settings.values(ctx),
                # The feature flags that are on (page/app/flags.js): the page shows what they hide.
                "flags": flags.enabled(ctx.get_config),
                "env_flags": sorted(flags.from_environment()),
                "profile": studio_profile.describe(host._data_dir().parents[1]),
                # The files changed since it loaded them, or it loaded them across a change to the engine.
                "restart_needed": fingerprint.code_fingerprint() != LOADED_FINGERPRINT
                or paths.engine_identity() != paths.ENGINE_IDENTITY,
            }
            # Each look at Setup brings the studio profile up to date with the installing profile's providers; a
            # caller that only reads (`sync: false`, the benchmark's check) writes nothing.
            if (params or {}).get("sync", True) is not False:
                studio_providers.sync_soon(host._data_dir().parents[1])
            return answer
        except Exception as error:
            logger.exception("hermretro status failed")
            return {"ok": False, "error": f"{type(error).__name__}: {error}"}

    return status


@rpc("plugin_setting")
def rpc_plugin_setting(ctx):
    def setting(params, **_kwargs):
        params = params if isinstance(params, dict) else {}
        key, value = params.get("key"), params.get("value")
        if ctx.profile_name != STUDIO_PROFILE:
            return {"ok": False, "code": "NOT_STUDIO", "error": "hermretro's settings change in the hermretro profile."}
        if not isinstance(key, str) or key not in plugin_settings.DEFAULTS:
            return {"ok": False, "code": "UNKNOWN_SETTING", "error": f"{key!r} is not one of hermretro's settings."}
        if not isinstance(value, bool):
            return {"ok": False, "code": "BAD_VALUE", "error": "value is true or false."}
        try:
            ctx.set_config(key, value)
        except PermissionError as error:
            return {"ok": False, "code": "DENIED" if error.errno else "MANAGED", "error": str(error)}
        except Exception as error:
            logger.exception("hermretro plugin_setting failed")
            return {"ok": False, "error": f"{type(error).__name__}: {error}"}
        return {"ok": True, "settings": plugin_settings.values(ctx)}

    return setting


@rpc("doctor")
def rpc_doctor(ctx, *, first_run=False):
    def doctor(params, *, session_id=None, **_kwargs):
        try:
            with host.ensure_broker() as client:
                answer = client.request(
                    {"op": "first_run_doctor" if first_run else "doctor", "probe": bool((params or {}).get("probe"))}
                )
            if not answer.get("ok"):
                denied = answer.get("denied") or {}
                return {"ok": False, "code": denied.get("code"), "error": denied.get("message") or answer.get("error")}
            data = answer["result"].get("structuredContent") or {}
            components = []
            for item in data.get("components") or []:
                components.append(
                    {
                        "id": item.get("id"),
                        "label": _COMPONENT_LABELS.get(item.get("id"), item.get("id")),
                        "status": item.get("status")
                        if item.get("status") in ("ready", "missing", "incompatible", "broken")
                        else "unknown",
                        "required": item.get("requiredVersion"),
                        "detected": item.get("detectedVersion"),
                        "optional": item.get("id") in _OPTIONAL_COMPONENTS,
                        "probe": item.get("probeStatus"),
                        # An optional part that is simply absent needs no diagnostics on the page.
                        "detail": ""
                        if item.get("status") == "ready"
                        or (item.get("id") in _OPTIONAL_COMPONENTS and item.get("status") == "missing")
                        else "; ".join(item.get("detectionEvidence") or [])[:300],
                    }
                )
            ready = {task: bool(info.get("ready")) for task, info in (data.get("tasks") or {}).items()}
            return {
                "ok": True,
                "ready": ready,
                "components": components,
                "missing_required": [c["id"] for c in components if c["status"] != "ready" and not c["optional"]],
                "setup_root": (data.get("roots") or {}).get("setupRoot"),
            }
        except BrokerUnavailable as error:
            return {"ok": False, "error": str(error)}
        except Exception as error:
            logger.exception("hermretro doctor failed")
            return {"ok": False, "error": f"{type(error).__name__}: {error}"}

    return doctor


@rpc("studio_profile")
def rpc_studio_profile(ctx):
    def finish(params, **_kwargs):
        try:
            return studio_profile.finish(host._data_dir().parents[1], create=(params or {}).get("create") is True)
        except studio_profile.StudioProfileError as error:
            return {"ok": False, "code": error.code, "error": str(error)}
        except Exception as error:
            logger.exception("hermretro studio profile setup failed")
            return {"ok": False, "error": f"{type(error).__name__}: {error}"}

    return finish


@rpc("studio_claude_sign_in")
def rpc_studio_claude_sign_in(ctx):
    def sign_in(params, **_kwargs):
        try:
            return studio_providers.sign_in_to_claude(host._data_dir().parents[1])
        except (studio_profile.StudioProfileError, claude_login.SignInError) as error:
            return {"ok": False, "code": error.code, "error": str(error)}
        except Exception as error:
            logger.exception("hermretro Claude sign-in failed")
            return {"ok": False, "error": f"{type(error).__name__}: {error}"}

    return sign_in


_START_WINDOW = 60.0
_START_EXPIRED = "The install start expired. Check the install status and try again."


def _admission_pending(admission, boot_id: str | None, now: float) -> bool:
    if not isinstance(admission, dict) or (boot_id is not None and admission.get("boot_id") != boot_id):
        return False
    deadline = admission.get("deadline")
    return type(deadline) in (int, float) and now < deadline <= now + _START_WINDOW


def _valid_install(install, *, starting: bool = False) -> bool:
    if not isinstance(install, dict):
        return False
    state = install.get("state")
    if not isinstance(state, str):
        return False
    if state == "running" or (starting and state in recovery.TERMINAL):
        run_id = install.get("run_id")
        return isinstance(run_id, str) and bool(run_id.strip())
    return not starting and (state == "idle" or state in recovery.TERMINAL)


@rpc("install")
def rpc_install(ctx):
    """``status`` is passive and never starts the broker; it can confirm a named admission expired before the status
    was read."""

    def install(params, **_kwargs):
        answer = {}
        starting = False
        try:
            params = params or {}
            action = params.get("action") or "status"
            if action == "prepare_start":
                boot_id = host_os.boot_id()
                if boot_id is None:
                    raise BrokerUnavailable("The gateway's boot identity could not be read.")
                return {"ok": True, "admission": {"boot_id": boot_id, "deadline": time.monotonic() + _START_WINDOW}}
            starting = action == "start_admitted"
            admission = params.get("admission")
            boot_id = host_os.boot_id() if isinstance(admission, dict) else None
            # Sample before reading status, so an idle snapshot cannot predate admission expiry.
            now = time.monotonic()
            expired = (
                {"expired_admission": admission}
                if action == "status" and admission is not None and not _admission_pending(admission, boot_id, now)
                else {}
            )
            root = paths.setup_root()
            answer = {
                "ok": True,
                "manifest": onboarding.manifest(),
                "root": str(root),
                "space": recovery.free_space(root),
            }
            if starting:
                answer["admission"] = admission
                if boot_id is None or not _admission_pending(admission, boot_id, time.monotonic()):
                    return {
                        **answer,
                        "ok": False,
                        "code": "START_EXPIRED",
                        "error": _START_EXPIRED,
                    }
                deadline = admission["deadline"]
                with host.ensure_broker(deadline=deadline) as client:
                    reply = client.request({"op": "install_start", "admit_until": deadline})
            elif action in ("status", "cancel"):
                client, error = host.try_connect(paths.runtime_dir())
                if client is None:
                    if error is not None and not isinstance(error, BrokerNotRunning):
                        raise BrokerUnavailable(str(error)) from error
                    if action == "cancel":
                        raise BrokerUnavailable("No broker is running to cancel the install.")
                    # No broker: report the last install as its journal tells it (``interrupted`` when its
                    # broker ended mid-run), so a reload shows what happened instead of a fresh start.
                    last = recovery.recovered(root, None)
                    answer["install"] = onboarding.progress(last, root) if last is not None else {"state": "idle"}
                    if recovery.worker_left(last):
                        answer["install"]["worker_left"] = True
                    return {**answer, **expired}
                with client:
                    if action == "status":
                        reply = client.request({"op": "install_status"})
                    else:
                        reply = client.request({"op": "install_cancel", "run_id": params.get("run_id")})
            else:
                return {"ok": False, "error": f"Unknown action {action!r}."}
            if reply.get("ok") is not True:
                denied = reply.get("denied")
                if (
                    reply.get("ok") is not False
                    or reply.get("dispatched") is not False
                    or not isinstance(denied, dict)
                    or not isinstance(denied.get("code"), str)
                    or not denied["code"]
                ):
                    raise BrokerUnavailable(
                        reply.get("error") or "The background process did not confirm the install status."
                    )
                return {
                    **answer,
                    "ok": False,
                    "code": denied.get("code"),
                    "error": denied.get("message") or "The install request was refused.",
                }
            install_state = reply.get("install")
            if not _valid_install(install_state, starting=starting):
                raise BrokerUnavailable("The background process returned an invalid install status.")
            unreported = None if action == "status" else False
            if type(install_state.get("worker_left", unreported)) is not bool:
                raise BrokerUnavailable("The background process returned an invalid install status.")
            answer["install"] = install_state
            return {**answer, **expired}
        except OtherCopyBusy as error:
            return {**answer, "ok": False, "code": "BUSY", "error": str(error)}
        except (BrokerUnavailable, ValueError) as error:
            message = f"Install start was unconfirmed. {error}" if starting else str(error)
            return {**answer, "ok": False, "code": "UNAVAILABLE", "error": message}
        except Exception as error:
            logger.exception("hermretro install failed")
            return {"ok": False, "error": f"{type(error).__name__}: {error}"}

    return install


@rpc("remove_tools")
def rpc_remove_tools(ctx):
    """Stops an idle broker first; refused while a game's chat has a live worker or an install runs. Games and the
    library are not touched."""

    def remove(params, **_kwargs):
        try:
            with broker_stopped() as refused:
                if refused:
                    return refused
                return downloads.remove_downloads()
        except provision.ProvisionError as error:
            return {"ok": False, "code": error.code, "error": str(error)}
        except BrokerUnavailable as error:
            return {"ok": False, "code": "UNAVAILABLE", "error": str(error)}
        except Exception as error:
            logger.exception("hermretro remove_tools failed")
            return {"ok": False, "error": f"{type(error).__name__}: {error}"}

    return remove


@rpc("releases")
def rpc_releases(ctx):
    def answer(params, **_kwargs):
        return releases.latest()

    return answer


@rpc("page_art")
def rpc_page_art(ctx):
    def answer(params, **_kwargs):
        try:
            return page_art.page_art()
        except OSError as error:
            return {"ok": False, "code": "UNAVAILABLE", "error": str(error)}

    return answer


@rpc("reset_plan")
def rpc_reset_plan(ctx):
    return _reset_rpcs_mod.rpc_reset_plan(ctx)


@rpc("reset")
def rpc_reset(ctx):
    return _reset_rpcs_mod.rpc_reset(ctx)
