"""Import only confirmed connections into the studio bound to this first-run session."""

from __future__ import annotations

import secrets

from ..hermes import api
from ..toolchain import first_run_store as store
from . import (
    first_run_profile,
    profile_publication as publication,
    provider_inventory as inventory,
    provider_destination as destination,
    provider_files,
    provider_signin,
)


def _target(target, record):
    if (
        record["profile_path"] != str(target)
        or target.is_symlink()
        or not store.names(record, target)
        or first_run_profile.marker_at(target).get("setup_session") != record["session"]
        or api.profile_is_deleted(target)
    ):
        raise inventory.changed()


def _conflict():
    return store.FirstRunError("IMPORT_CONFLICT", "The studio has a different connection. Review your selection.")


def _writes(connections, default, current_model):
    units = {}
    for row in connections:
        for kind, values in (("config", row.config), ("env", row.env)):
            for key, value in values.items():
                unit = kind, key
                if unit in units and units[unit] != value:
                    raise _conflict()
                units[unit] = value
    # Publish routing before credentials. On interruption the key cannot be dispatched to a default endpoint.
    urls = {value.rstrip("/") for row in connections if (value := row.endpoint)}
    units = dict(
        sorted(
            units.items(),
            key=lambda item: item[0][0] == "env" and (not isinstance(item[1], str) or item[1].rstrip("/") not in urls),
        )
    )
    if default:
        selected = next((row for row in connections if row.handle == default.get("source")), None)
        if not selected or default.get("model") not in selected.models:
            raise inventory.changed()
        units["config", "model"] = destination.selected_model(current_model, selected, default["model"])
    return units


def _current(target, unit):
    kind, key = unit
    cfg, env, *_ = provider_files.read(target, root=api.profile_dir("default"))
    if kind == "env":
        return env.get(key)
    value = cfg
    for part in key.split("."):
        value = value.get(part) if isinstance(value, dict) else None
    return value


def _rollback(target, record):
    journal = record.get("provider_import")
    if not journal:
        return
    secret = provider_files.journal_key(target)
    for key, previous in reversed(journal["before"].items()):
        unit = key.split("/", 1)
        current = _current(target, unit)
        if inventory.opaque(secret, current) != journal["after"][key] or previous == journal["after"][key]:
            continue
        if previous == inventory.opaque(secret, None):
            restored = None
        elif key == "config/model" and "prior_model" in journal:
            prior = journal["prior_model"]
            restored = (
                prior
                if isinstance(prior, str)
                else {**{k: v for k, v in current.items() if k not in ("provider", "default", "api_mode")}, **prior}
            )
        else:
            continue
        if inventory.opaque(secret, restored) == previous:
            _target(target, record)
            provider_files.write(target, unit, current, restored)
    record.pop("provider_import")
    store.save(record)


def skip(target, params):
    with publication.profiles_directory(target) as (target, profiles):
        publication.lock_profiles(profiles)
        with store.locked():
            record = store.required(params.get("session"))
            _target(target, record)
            store.check_visit(record, params)
            _rollback(target, record)
            del record["provider_visit"]
            record["provider_decision"] = record.pop("provider_before", "skipped")
            store.save(record)


def _apply(target, record, request_id, writes, model_revision):
    # Preflight the entire selection. A journal contains only acceptable before/after hashes;
    # a retry can recognize its own partial writes without replacing an intervening user edit.
    journal = record.get("provider_import")
    if journal and journal["request"] != request_id:
        _rollback(target, record)
        journal = None
    secret = provider_files.journal_key(target)
    before = {}
    model_checkpoint = {}
    for unit, value in writes.items():
        key = "/".join(unit)
        current = _current(target, unit)
        if journal:
            if inventory.opaque(secret, current) not in (journal["before"].get(key), inventory.opaque(secret, value)):
                raise _conflict()
        elif (
            current is not None
            and current != value
            and not (
                unit == ("config", "model") and model_revision == inventory.opaque(record["provider_salt"], current)
            )
        ):
            raise _conflict()
        if not journal and unit == ("config", "model") and current is not None and current != value:
            # Restore routing identifiers only. Credentials and other settings never enter the record.
            prior = (
                current
                if isinstance(current, str)
                else {field: current[field] for field in ("provider", "default", "api_mode") if field in current}
            )
            identifiers = [prior] if isinstance(prior, str) else prior.values()
            if not all(isinstance(v, str) and inventory.MODEL.fullmatch(v) for v in identifiers):
                raise _conflict()
            model_checkpoint["prior_model"] = prior
        before[key] = inventory.opaque(secret, current)
    if not journal:
        record["provider_import"] = {
            **model_checkpoint,
            "request": request_id,
            "before": before,
            "after": {"/".join(unit): inventory.opaque(secret, value) for unit, value in writes.items()},
        }
        store.save(record)
    for unit, value in writes.items():
        _target(target, record)
        now = _current(target, unit)
        if now == value:
            continue
        if inventory.opaque(secret, now) != record["provider_import"]["before"]["/".join(unit)]:
            raise _conflict()
        provider_files.write(target, unit, now, value)
        if _current(target, unit) != value:
            raise store.FirstRunError("IMPORT_UNAVAILABLE", "Hermes could not save the selected connection.")


def _completed_by(record, params, request_id):
    return (
        record["provider_decision"] != "pending"
        and record.get("provider_request") == request_id
        and isinstance(params.get("visit"), str)
        and record.get("provider_request_visit") == params["visit"]
    )


def handle(target, params):
    answer = _choose(target, params)
    if params["action"] == "provider_sign_in" and answer.get("code") == "SIGN_IN_REQUIRED":
        if answer["source"] != params.get("source"):
            raise inventory.changed()
        # User confirmed the selection and its sign-in. A skip/source change while the browser
        # is open invalidates the decision. Nothing is committed by the login itself.
        key = provider_signin.login(answer["provider"])
        return _choose(target, params, grant=(answer["source"], key))
    return answer


def _choose(target, params, grant=None):
    action = params["action"]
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
            if action in ("import_providers", "provider_sign_in") and _completed_by(record, params, request_id):
                return {"ok": True, "provider_decision": record["provider_decision"]}
            store.check_visit(record, params)
            if not record.get("provider_salt"):
                record["provider_salt"] = secrets.token_hex(32)
                store.save(record)
        try:
            found = inventory.scan(target, record["provider_salt"])
        except store.FirstRunError:
            raise
        except Exception:
            raise store.FirstRunError("INVENTORY_UNAVAILABLE", "Hermes could not read the provider list.") from None
        cfg, env, auth, _, shared = provider_files.read(target, root=api.profile_dir("default"))
        if action == "discover_providers":
            return {
                "ok": True,
                "providers": inventory.groups(found),
                "model_revision": inventory.opaque(record["provider_salt"], cfg.get("model")),
            }
        if any(handle not in found for handle in choices) or (found and not choices):
            raise inventory.changed()
        rows = [found[handle] for handle in choices]
        if len({row.provider for row in rows}) != len(rows):
            raise inventory.changed()
        registry = api.inference_providers(target)
        root_auth = provider_files.read(api.profile_dir("default"))[2] if rows else {}
        for row in rows:
            if row.kind == "unavailable":
                raise store.FirstRunError("CONNECTION_UNAVAILABLE", row.reason)
            if row.kind == "sign_in":
                if grant and grant[0] == row.handle:
                    row.env["OPENROUTER_API_KEY"] = grant[1]
                else:
                    return {
                        "ok": False,
                        "code": "SIGN_IN_REQUIRED",
                        "provider": row.provider,
                        "source": row.handle,
                        "browser": True,
                        "error": "Sign in to import this connection.",
                    }
            destination.validate(row, cfg, env, {} if shared else auth, registry, root_auth)
        writes = _writes(rows, default, cfg.get("model"))
        with store.locked():
            record = store.required(params.get("session"))
            _target(target, record)
            store.check_visit(record, params)
            _apply(target, record, request_id, writes, (default or {}).get("revision"))
            _target(target, record)
            for key in ("provider_import", "provider_visit", "provider_before"):
                record.pop(key, None)
            record.update(
                provider_decision="imported" if rows else "empty",
                provider_request=request_id,
                provider_request_visit=params["visit"],
            )
            store.save(record)
            return {"ok": True, "provider_decision": record["provider_decision"]}
