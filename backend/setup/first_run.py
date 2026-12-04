"""The first-run RPC. Opening the plugin needs only the passive status projection."""

from __future__ import annotations

import hashlib
import json
import stat
from pathlib import Path

from ..hermes import api as hermes_api, host
from ..system import paths
from ..system.profiles import STUDIO_PROFILE
from . import (
    first_run_profile,
    first_run_store as store,
    profile_publication,
    progress,
    studio_profile,
)


def _target() -> Path:
    path = studio_profile.studio_dir()
    return path.parent.resolve() / path.name


def _fingerprint(value) -> str:
    return hashlib.sha256(json.dumps(value, sort_keys=True).encode()).hexdigest()


def _profile(target: Path) -> dict:
    deletion_path = hermes_api.profile_tombstone(target)
    deletion = store.deletion_stamp(deletion_path)
    identity = store.incarnation(target)
    evidence = {
        "profile": identity,
        "deletion": deletion,
        "deletion_path": str(deletion_path),
    }
    state = "missing"
    if identity is not None:
        state = _existing_profile(target, deletion, identity)
    return {
        **evidence,
        "state": state,
        "snapshot": _fingerprint([str(target), identity, deletion, state]),
    }


def _existing_profile(target: Path, deletion, identity) -> str:
    if not stat.S_ISDIR(target.lstat().st_mode):
        return "conflict"
    if deletion is not None:
        if studio_profile._can_resume(target):
            return "recover"
        # Hermes sometimes leaves an empty directory containing only its gateway lock.
        with profile_publication.profiles_directory(target) as (pinned, profiles):
            try:
                profile_publication.creation_candidate(
                    pinned, profiles, profile_publication.Tombstone(pinned, profiles)
                )
            except FileExistsError:
                return "conflict"
        return "missing"
    if not hermes_api.profile_has_identity(target):
        return "conflict"
    try:
        marker = first_run_profile.marker_at(target)
    except FileNotFoundError:
        return "conflict"
    if not isinstance(marker, dict) or not (
        marker.get("made_by") == paths.PLUGIN_ID
        and isinstance(marker.get("from_profile"), str)
        and marker["from_profile"]
        and isinstance(marker.get("version"), str)
        and type(marker.get("at")) is int
    ):
        return "conflict"
    owned = marker.get("incarnation") == identity
    if "incarnation" not in marker:
        # Historical markers named the intended workspace before staging was published.
        description = target / "profile.yaml"
        owned = (
            marker.get("workspace") == str(target / studio_profile.WORKSPACE)
            and not description.is_symlink()
            and description.is_file()
            and studio_profile.DESCRIPTION in description.read_text(encoding="utf-8")
        )
    if not owned:
        return "conflict"
    plugin = target / "plugins" / paths.PLUGIN_ID
    if not (plugin.is_symlink() and plugin.resolve() == paths.PLUGIN_ROOT.resolve()):
        return "repair"
    return "owned"


def _tool_identity():
    root = paths.setup_root().resolve()
    return {
        "engine": paths.ENGINE_IDENTITY,
        "root": str(root),
        "directory": store.incarnation(root),
    }


def _state(record, profile):
    if profile["state"] in ("conflict", "repair", "recover"):
        return profile["state"]
    if record and record["profile"] == profile["profile"] and record["deletion"] == profile["deletion"]:
        if record["completed"]:
            return "ready" if record["verified"] == _tool_identity() else "repair"
        return "installing"
    return "verify" if profile["state"] == "owned" else "welcome"


def _view(route, target, profile, record):
    state = _state(record, profile)
    studio = route == (str(target), profile["profile"]) and profile["state"] == "owned"
    return {
        "ok": True,
        "state": "connect" if state == "ready" and not studio else state,
        "snapshot": profile["snapshot"],
        "installation": _fingerprint([str(paths.hermretro_home().resolve()), str(target)]),
        "studio_route": studio,
        "session": record["session"] if record else None,
        "operation": record["operation"] if record else None,
        "provider_decision": record["provider_decision"] if record else None,
        "manifest": progress.manifest(),
    }


def _new_record(target, profile, *, legacy):
    record = store.new(target, profile["snapshot"], legacy=legacy)
    record.update({key: profile[key] for key in ("profile", "deletion", "deletion_path")})
    return record


def _verified(report):
    if not report.get("ok") or report.get("setup_root") != str(paths.setup_root().resolve()):
        raise store.FirstRunError("VERIFY_UNAVAILABLE", "The game tools could not be checked.")
    ready = report.get("ready", {})
    components = {row["id"]: row for row in report.get("components", [])}
    probes = ("cli", "gbdk", "python", "pyboy", "pillow")
    if not all(i in components for i in ("node", "runtime", *probes)) or not {"projectBuild", "play"} <= ready.keys():
        raise store.FirstRunError("VERIFY_UNAVAILABLE", "The game tool check was incomplete.")
    if any(components[i].get("status") == "unknown" for i in ("node", "runtime", *probes)):
        raise store.FirstRunError("VERIFY_UNAVAILABLE", "The game tool check was inconclusive.")
    return ready["projectBuild"] and ready["play"] and all(components[i].get("probe") == "pass" for i in probes)


def handler(ctx, doctor, ensure_broker):
    # Bind the answering studio gateway to the directory it served at plugin registration.
    route = None
    if getattr(ctx, "profile_name", None) == STUDIO_PROFILE:
        try:
            target = _target()
            route = (str(target), store.incarnation(target))
        except (ImportError, ValueError, OSError):
            pass

    def first_run(params, **_kwargs):
        try:
            return _handle(route, params or {}, doctor, ensure_broker)
        except (store.FirstRunError, studio_profile.StudioProfileError) as error:
            return {"ok": False, "code": error.code, "error": str(error)}
        except Exception:  # the page must distinguish an unavailable gateway from a fresh install
            return {
                "ok": False,
                "code": "STATE_UNAVAILABLE",
                "error": "HermRetro could not read setup status.",
            }

    return first_run


def _begin(route, target, params):
    target.parent.mkdir(parents=True, exist_ok=True)
    with profile_publication.profiles_directory(target) as (target, profiles):
        profile_publication.lock_profiles(profiles)
        with store.locked():
            profile = _profile(target)
            current = store.read()
            if params.get("snapshot") != profile["snapshot"] or (current and current["profile_path"] != str(target)):
                raise store.FirstRunError("SETUP_CHANGED", "The studio changed. Read its current status.")
            state = _state(current, profile)
            if current and current["origin"] == profile["snapshot"] and state == "installing":
                return _view(route, target, profile, current)
            if state != "welcome" or params.get("session") != (current or {}).get("session"):
                raise store.FirstRunError("SETUP_CHANGED", "Setup changed. Read its current status.")
            current = _new_record(target, profile, legacy=False)
            store.save(current)
            return _view(route, target, profile, current)


def _handle(route, params, doctor, ensure_broker):
    action = params.get("action", "status")
    target = _target()
    profile = _profile(target)
    record = store.read()
    if record and record["profile_path"] != str(target):
        raise store.FirstRunError("SETUP_CHANGED", "This setup belongs to another Hermes installation.")
    if action == "status":
        return _view(route, target, profile, record)
    if action == "begin":
        return _begin(route, target, params)
    if action == "profile":
        first_run_profile.create(host._data_dir().parents[1], target, params.get("session"))
        return _view(route, target, _profile(target), store.read())
    if action in ("install", "retry_install"):
        record = store.required(params.get("session"))
        if params.get("operation") != record["operation"] or _state(record, profile) != "installing":
            raise store.FirstRunError("SETUP_CHANGED", "Setup changed. Read its current status.")
        with ensure_broker() as client:
            reply = client.request(
                {
                    "op": "first_run_install",
                    "session": record["session"],
                    "operation": record["operation"],
                    "retry": action == "retry_install",
                }
            )
        if reply.get("ok") is True:
            return reply
        denied = reply.get("denied") or {}
        raise store.FirstRunError(
            denied.get("code") or "INSTALL_UNAVAILABLE",
            denied.get("message") or "Check the current install before retrying.",
        )
    if action not in ("verify", "skip_providers"):
        raise store.FirstRunError("UNKNOWN_ACTION", "Unknown first-run action.")
    if params.get("snapshot") != profile["snapshot"]:
        raise store.FirstRunError("SETUP_CHANGED", "The studio changed. Read its current status.")
    tools = None
    verified = False
    if action == "verify":
        if profile["state"] != "owned" or route != (str(target), profile["profile"]):
            raise store.FirstRunError("STUDIO_REQUIRED", "Reconnect to the HermRetro studio to verify setup.")
        tools = _tool_identity()
        if paths.engine_identity() != paths.ENGINE_IDENTITY:
            raise store.FirstRunError("RESTART_REQUIRED", "Reconnect to the updated HermRetro plugin.")
        verified = _verified(doctor({"probe": True}))
    with store.locked():
        profile = _profile(target)
        if params.get("snapshot") != profile["snapshot"]:
            raise store.FirstRunError("SETUP_CHANGED", "The studio changed. Read its current status.")
        current = store.read()
        if current and current["profile_path"] != str(target):
            raise store.FirstRunError("SETUP_CHANGED", "This setup belongs to another Hermes installation.")
        if action == "skip_providers":
            current = store.required(params.get("session"))
            if (
                profile["state"] != "owned"
                or current["profile"] != profile["profile"]
                or current["deletion"] != profile["deletion"]
            ):
                raise store.FirstRunError("SETUP_CHANGED", "The studio changed. Read its current status.")
            if current["provider_decision"] not in ("pending", "skipped") or current["completed"]:
                raise store.FirstRunError("SETUP_CHANGED", "Provider setup already finished.")
            current["provider_decision"] = "skipped"
        else:
            if tools != _tool_identity() or profile["state"] != "owned":
                raise store.FirstRunError("SETUP_CHANGED", "The installation changed during verification.")
            if params.get("session") != (current or {}).get("session"):
                raise store.FirstRunError("SETUP_CHANGED", "Setup changed during verification.")
            if not verified:
                if current and current["completed"] and current["profile"] == profile["profile"]:
                    current["verified"] = None
                    store.save(current)
                return {"ok": True, "state": "repair"}
            if tools["directory"] is None:
                raise store.FirstRunError(
                    "VERIFY_UNAVAILABLE",
                    "The verified tool directory could not be found.",
                )
            if current is None:
                current = _new_record(target, profile, legacy=True)
            if current["profile"] != profile["profile"] or current["deletion"] != profile["deletion"]:
                raise store.FirstRunError("SETUP_CHANGED", "The studio profile changed.")
            if current["provider_decision"] == "pending":
                raise store.FirstRunError("PROVIDERS_PENDING", "Finish the provider step before continuing.")
            current.update(verified=tools, completed=True)
        store.save(current)
        return _view(route, target, profile, current)
