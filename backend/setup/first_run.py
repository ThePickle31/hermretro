"""Opening the plugin needs only the passive status projection."""

from __future__ import annotations

import secrets
import stat
from pathlib import Path

from ..hermes import api as hermes_api, host
from ..system import file_identity, paths
from ..system.profiles import STUDIO_PROFILE
from ..toolchain import first_run_store as store, progress
from . import maintenance
from .profile import first_run_adopt, first_run_profile, profile_publication, studio_profile
from .providers import image_setup, provider_import


def _target() -> Path:
    path = studio_profile.studio_dir()
    return path.parent.resolve() / path.name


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
        state = _existing_profile(target, deletion, identity, evidence)
    return {
        **evidence,
        "state": state,
        "snapshot": store.fingerprint([str(target), identity, deletion, state]),
    }


def _existing_profile(target: Path, deletion, identity, evidence: dict) -> str:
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
    if "incarnation" in marker:
        evidence["marker"] = {key: marker.get(key) for key in ("incarnation", "setup_session")}
    owned = file_identity.same(marker.get("incarnation"), identity)
    if "incarnation" not in marker:
        # Released markers predate the optional workspace field.
        description = target / "profile.yaml"
        owned = (
            marker.get("workspace", str(target / studio_profile.WORKSPACE)) == str(target / studio_profile.WORKSPACE)
            and not description.is_symlink()
            and description.is_file()
            and studio_profile.DESCRIPTION in description.read_text(encoding="utf-8")
        )
    if not owned:
        return "conflict"
    evidence["setup_session"] = marker.get("setup_session")
    evidence["has_incarnation"] = "incarnation" in marker
    return "owned" if studio_profile.is_finished(target) else "repair_profile"


def _names(record, profile):
    return file_identity.same(record["profile"], profile["profile"]) and file_identity.same(
        record["deletion"], profile["deletion"]
    )


def _state(record, profile):
    if profile["state"] in ("conflict", "repair_profile", "recover"):
        return profile["state"]
    if record and _names(record, profile):
        if store.needs_repair(record):
            return "repair"
        if record["verified"] is not None:
            return "ready"
        return "installing"
    if profile["state"] == "owned" and record:
        if profile.get("setup_session") == record["session"]:
            return "conflict" if record["completed"] else "recover"
        if not profile.get("has_incarnation") or profile.get("setup_session"):
            return "conflict"
    return "verify" if profile["state"] == "owned" else "welcome"


def _served_copy(target):
    return (target / "plugins" / paths.PLUGIN_ID).resolve() == paths.PLUGIN_ROOT.resolve()


def _studio_route(route, target, profile):
    return route == (str(target), profile["profile"]) and profile["state"] == "owned" and _served_copy(target)


def _view(route, target, profile, record):
    state = _state(record, profile)
    studio = _studio_route(route, target, profile)
    return {
        "ok": True,
        "state": "connect" if state == "ready" and not studio else state,
        "snapshot": profile["snapshot"],
        "installation": store.fingerprint([str(paths.hermretro_home().resolve()), str(target)]),
        "studio_route": studio,
        "profile_state": profile["state"],
        "admitted": bool(record and record["admitted"]),
        "completed": bool(record and record["completed"]),
        "repair_paused": bool(record and record.get("repair_paused")),
        "session": record["session"] if record else None,
        "operation": record["operation"] if record else None,
        "provider_decision": store.provider_decision(record) if record else None,
        "provider_finish": record.get("provider_finish") if record else None,
        "provider_ids": list(record.get("connections", {})) if record and record.get("selected_providers") else None,
        "image_decision": record.get("image_decision") if record else None,
        "adoptable": first_run_adopt.proof(record, profile) if state == "conflict" else None,
        "manifest": progress.manifest(),
    }


def _new_record(target, profile, *, legacy):
    record = store.new(target, profile["snapshot"], legacy=legacy)
    record.update({key: profile[key] for key in ("profile", "deletion", "deletion_path")})
    return record


def pause_tool_repair():
    """Includes an owned studio that predates first-run records."""
    legacy = None
    if store.read() is None:
        try:
            target = _target()
        except ImportError:  # no Hermes profile registry in a standalone tool cleanup
            return
        if not target.is_dir():
            return
        profile = _profile(target)
        if profile["state"] not in ("owned", "repair_profile"):
            return
        legacy = _new_record(target, profile, legacy=True)
    with store.locked():
        current = store.read() or legacy
        if current is not None:
            current.update(repair_paused=True, repair_needed=True)
            store.save(current)


def _verified(report):
    if report.get("code") == "INSTALL_IN_PROGRESS":
        raise store.FirstRunError("INSTALL_IN_PROGRESS", "Wait for the current install to finish.")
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
    if ctx.profile_name == STUDIO_PROFILE:
        try:
            target = _target()
            route = (str(target), store.incarnation(target))
        except (ImportError, ValueError, OSError):
            pass

    def first_run(params, **_kwargs):
        try:
            args = params or {}
            action = args.get("action", "status")
            if action == "maintain" and not ctx.get_config("auto_update", True):
                return {"ok": True, "result": "disabled"}
            if action == "status":
                return _handle(route, args, doctor, ensure_broker)
            with maintenance.claim(update=action == "maintain"):
                return _handle(route, args, doctor, ensure_broker)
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
    if action == "maintain":
        if route != (str(target), profile["profile"]) or not _served_copy(target):
            raise store.FirstRunError("STUDIO_REQUIRED", "Reconnect to the current studio.")
        return maintenance.update(target, profile, params)
    if action == "begin":
        return _begin(route, target, params)
    if action == "repair_profile":
        with profile_publication.profiles_directory(target) as (pinned, profiles):
            profile_publication.lock_profiles(profiles)
            current = _profile(pinned)
            record = store.read()
            if (
                current["state"] not in ("owned", "repair_profile")
                or params.get("snapshot") != current["snapshot"]
                or params.get("session") != (record or {}).get("session")
                or _state(record, current) == "conflict"
            ):
                raise store.FirstRunError("SETUP_CHANGED", "The studio profile changed.")
            return studio_profile._finish_locked(
                host.profile_home(),
                pinned,
                None,
                studio_profile.commands_in_profile(
                    studio_profile.studio_dir().parent, profiles, studio_profile.run_hermes
                ),
                False,
                profiles,
                sync_providers=False,
            )
    if action == "adopt":
        with profile_publication.profiles_directory(target) as (pinned, profiles):
            profile_publication.lock_profiles(profiles)
            with store.locked():
                first_run_adopt.adopt(pinned, profiles, _profile(pinned), store.read(), params)
        return _view(route, target, _profile(target), store.read())
    if action == "profile":
        first_run_profile.create(host.profile_home(), studio_profile.studio_dir(), params.get("session"))
        return _view(route, target, _profile(target), store.read())
    if action in ("install", "retry_install"):
        record = store.required(params.get("session"))
        allowed = ("installing", "repair") if action == "retry_install" else ("installing",)
        if params.get("operation") != record["operation"] or _state(record, profile) not in allowed:
            raise store.FirstRunError("SETUP_CHANGED", "Setup changed. Read its current status.")
        with ensure_broker() as client:
            reply = client.request(
                {
                    "op": "first_run_install",
                    "session": record["session"],
                    "operation": record["operation"],
                    "retry": action == "retry_install",
                    "automatic": action == "retry_install" and params.get("automatic") is True,
                }
            )
        if reply.get("ok") is True:
            return reply
        denied = reply.get("denied") or {}
        raise store.FirstRunError(
            denied.get("code") or "INSTALL_UNAVAILABLE",
            denied.get("message") or "Check the current install before retrying.",
        )
    if action == "manage_providers":
        with profile_publication.profiles_directory(target) as (target, profiles):
            profile_publication.lock_profiles(profiles)
            with store.locked():
                current = store.required(params.get("session"))
                profile = _profile(target)
                if not current["completed"] and current["provider_decision"] != "pending":
                    raise store.FirstRunError("SETUP_CHANGED", "Setup changed. Read its current status.")
                if (
                    (current["completed"] and not _studio_route(route, target, profile))
                    or params.get("snapshot") != profile["snapshot"]
                    or not _names(current, profile)
                ):
                    raise store.FirstRunError("STUDIO_REQUIRED", "Reconnect to the current HermRetro studio.")
                marker = first_run_profile.marker_at(target)
                if marker.get("setup_session") != current["session"]:
                    if current["provider_decision"] != "legacy":
                        raise store.FirstRunError("SETUP_CHANGED", "The studio profile changed.")
                    marker.update(
                        setup_session=current["session"], incarnation=profile["profile"], from_profile=STUDIO_PROFILE
                    )
                    paths.write_json_atomic(target / studio_profile.MARKER, marker)
                if store.provider_decision(current) != "pending":
                    current["provider_before"] = store.provider_decision(current)
                current.update(provider_decision="pending", provider_visit=secrets.token_hex(16))
                current.pop("provider_request", None)
                current.pop("provider_request_visit", None)
                # Keep the last committed preference receipt across rescans, even if this reply is lost.
                store.save(current)
        return {**_view(route, target, _profile(target), current), "visit": current["provider_visit"]}
    if action in (
        "discover_providers",
        "import_providers",
        "provider_sign_in",
        "enable_provider_plugin",
        "finish_providers",
    ):
        return provider_import.handle(target, params)
    if action in ("image_options", "image_models", "image_key", "image_select", "skip_image"):
        return image_setup.handle(target, params, profile, _studio_route(route, target, profile))
    if action == "skip_providers":
        if params.get("snapshot") != profile["snapshot"] or profile["state"] != "owned":
            raise store.FirstRunError("SETUP_CHANGED", "The studio changed. Read its current status.")
        provider_import.skip(target, params)
        return _view(route, target, _profile(target), store.read())
    if action != "verify":
        raise store.FirstRunError("UNKNOWN_ACTION", "Unknown first-run action.")
    if params.get("snapshot") != profile["snapshot"]:
        raise store.FirstRunError("SETUP_CHANGED", "The studio changed. Read its current status.")
    if not _studio_route(route, target, profile):
        raise store.FirstRunError("STUDIO_REQUIRED", "Reconnect to the HermRetro studio to verify setup.")
    tools = store.tool_identity()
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
        if tools != store.tool_identity() or profile["state"] != "owned":
            raise store.FirstRunError("SETUP_CHANGED", "The installation changed during verification.")
        if (
            record
            and current
            and (record["operation"], record["admitted"]) != (current["operation"], current["admitted"])
        ):
            raise store.FirstRunError("SETUP_CHANGED", "The install changed during verification.")
        if params.get("session") != (current or {}).get("session"):
            raise store.FirstRunError("SETUP_CHANGED", "Setup changed during verification.")
        if current is None or _state(current, profile) == "verify":
            current = _new_record(target, profile, legacy=True)
        if not _names(current, profile):
            raise store.FirstRunError("SETUP_CHANGED", "The studio profile changed.")
        if not verified:
            current.update(verified=None, repair_needed=True)
            store.save(current)
            return _view(route, target, profile, current)
        if tools["directory"] is None:
            raise store.FirstRunError("VERIFY_UNAVAILABLE", "The verified tool directory could not be found.")
        if store.provider_decision(current) == "pending":
            raise store.FirstRunError("PROVIDERS_PENDING", "Finish the provider step before continuing.")
        if current.get("image_decision") == "pending":
            raise store.FirstRunError("IMAGE_PENDING", "Finish the image generation step before continuing.")
        current.update(verified=tools, completed=True, repair_needed=False, repair_paused=False)
        store.save(current)
        return _view(route, target, profile, current)
