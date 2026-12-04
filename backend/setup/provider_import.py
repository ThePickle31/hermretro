"""Import only confirmed connections into the studio bound to this first-run session."""

from __future__ import annotations

from pathlib import Path

from ..hermes import api
from . import (
    first_run_profile,
    first_run_store as store,
    profile_publication as publication,
    provider_inventory as inventory,
    provider_signin,
)


def _target(target, record):
    if (
        record["profile_path"] != str(target)
        or target.is_symlink()
        or store.incarnation(target) != record["profile"]
        or store.deletion_stamp(Path(record["deletion_path"])) != record["deletion"]
        or first_run_profile.marker_at(target).get("setup_session") != record["session"]
        or api.profile_is_deleted(target)
    ):
        raise inventory.changed()


def _conflict():
    return store.FirstRunError("IMPORT_CONFLICT", "The studio has a different connection. Review your selection.")


def _writes(connections, default):
    units = {}
    for row in connections:
        for kind, values in (("env", row.env), ("config", row.config)):
            for key, value in values.items():
                unit = kind, key
                if unit in units and units[unit] != value:
                    raise _conflict()
                units[unit] = value
    if default:
        selected = next((row for row in connections if row.handle == default.get("source")), None)
        if not selected or default.get("model") not in selected.models:
            raise inventory.changed()
        units["config", "model"] = {"provider": selected.provider, "default": default["model"]}
    return units


def _current(target, unit):
    kind, key = unit
    if kind == "env":
        return api.read_profile_env(target).get(key)
    value = api.read_profile_config(target)
    for part in key.split("."):
        value = value.get(part) if isinstance(value, dict) else None
    return value


def _write(target, unit, value):
    kind, key = unit
    if kind == "env":
        api.set_profile_env(target, key, value)
    else:
        api.write_profile_config_key(target, key, value)


def _rollback(target, record):
    journal = record.get("provider_import")
    if not journal:
        return
    for key, previous in journal["before"].items():
        unit = key.split("/", 1)
        if previous == inventory.digest(None) and inventory.digest(_current(target, unit)) == journal["after"][key]:
            _target(target, record)
            inventory.stamps(target)
            _write(target, unit, None)
    record.pop("provider_import")
    store.save(record)


def abandon(target, params):
    with publication.profiles_directory(target) as (target, profiles):
        publication.lock_profiles(profiles)
        with store.locked():
            record = store.required(params.get("session"))
            _target(target, record)
            if record["provider_decision"] != "pending":
                raise inventory.changed()
            _rollback(target, record)


def _apply(target, record, request_id, writes):
    # Preflight the entire selection. A journal contains only acceptable before/after hashes;
    # a retry can recognize its own partial writes without replacing an intervening user edit.
    journal = record.get("provider_import")
    if journal and journal["request"] != request_id:
        _rollback(target, record)
        journal = None
    before = {}
    for unit, value in writes.items():
        key = "/".join(unit)
        current = _current(target, unit)
        if journal:
            if inventory.digest(current) not in (journal["before"].get(key), inventory.digest(value)):
                raise _conflict()
        elif current is not None and current != value:
            raise _conflict()
        before[key] = inventory.digest(current)
    if not journal:
        record["provider_import"] = {
            "request": request_id,
            "before": before,
            "after": {"/".join(unit): inventory.digest(value) for unit, value in writes.items()},
        }
        store.save(record)
    for unit, value in writes.items():
        _target(target, record)
        inventory.stamps(target)
        now = _current(target, unit)
        if now == value:
            continue
        if inventory.digest(now) != record["provider_import"]["before"]["/".join(unit)]:
            raise _conflict()
        _write(target, unit, value)
        if _current(target, unit) != value:
            raise store.FirstRunError("IMPORT_UNAVAILABLE", "Hermes could not save the selected connection.")


def sign_in(target, params):
    session, source = params.get("session"), params.get("source")

    def selected():
        record = store.required(session)
        _target(target, record)
        if record["provider_decision"] != "pending":
            raise inventory.changed()
        row = inventory.scan(target, session).get(source)
        if not row or row.kind != "sign_in":
            raise inventory.changed()
        return row.provider

    provider = selected()
    entry = provider_signin.login(provider)
    with publication.profiles_directory(target) as (target, profiles):
        publication.lock_profiles(profiles)
        with store.locked():
            if selected() != provider:
                raise inventory.changed()
            inventory.stamps(target)
            if not api.save_new_login(target, provider, entry):
                raise _conflict()
    return {"ok": True}


def handle(target, params):
    action = params["action"]
    if action == "provider_sign_in":
        return sign_in(target, params)
    record = store.required(params.get("session"))
    _target(target, record)
    choices = params.get("sources", [])
    default = params.get("default_model")
    if not isinstance(choices, list) or not all(isinstance(handle, str) for handle in choices):
        raise inventory.changed()
    if default is not None and not isinstance(default, dict):
        raise inventory.changed()
    request_id = inventory.digest([sorted(choices), default])
    with publication.profiles_directory(target) as (target, profiles):
        publication.lock_profiles(profiles)
        with store.locked():
            record = store.required(params.get("session"))
            _target(target, record)
            if record["provider_decision"] != "pending":
                if action == "import_providers" and record.get("provider_request") == request_id:
                    return {"ok": True, "provider_decision": record["provider_decision"]}
                raise inventory.changed()
        try:
            found = inventory.scan(target, record["session"])
        except store.FirstRunError:
            raise
        except Exception:
            raise store.FirstRunError("INVENTORY_UNAVAILABLE", "Hermes could not read the provider list.") from None
        if action == "discover_providers":
            return {"ok": True, "providers": inventory.groups(found)}
        if any(handle not in found for handle in choices) or (found and not choices):
            raise inventory.changed()
        rows = [found[handle] for handle in choices]
        if len({row.provider for row in rows}) != len(rows):
            raise inventory.changed()
        inventory.stamps(target)
        for row in rows:
            if row.kind == "sign_in" and not inventory.oauth_present(inventory.auth(target), row.provider):
                return {
                    "ok": False,
                    "code": "SIGN_IN_REQUIRED",
                    "provider": row.provider,
                    "source": row.handle,
                    "browser": row.provider in provider_signin.BROWSER,
                    "error": "Sign in to this provider in the HermRetro profile.",
                }
        writes = _writes(rows, default)
        with store.locked():
            record = store.required(params.get("session"))
            _target(target, record)
            if record["provider_decision"] != "pending":
                raise inventory.changed()
            _apply(target, record, request_id, writes)
            _target(target, record)
            record.pop("provider_import", None)
            record.update(provider_decision="imported" if rows else "empty", provider_request=request_id)
            store.save(record)
            return {"ok": True, "provider_decision": record["provider_decision"]}
