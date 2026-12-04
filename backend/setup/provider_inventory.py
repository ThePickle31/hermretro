"""Local connections for explicit import. Only public choice metadata leaves the gateway."""

from __future__ import annotations

import hashlib
import json
import re
from dataclasses import dataclass, field
from pathlib import Path
from urllib.parse import urlsplit

from ..hermes import api
from . import first_run_store as store, provider_files

IDENTIFIER = re.compile(r"[a-z0-9][a-z0-9_-]{0,95}")
MODEL = re.compile(r"[A-Za-z0-9][A-Za-z0-9._/@:+-]{0,159}")
REF = re.compile(r"\$\{([A-Z_][A-Z0-9_]*)\}")
ROUTE_KEYS = ("api_key", "api_key_env", "key_env", "api", "base_url", "url")


def digest(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True).encode()).hexdigest()


def changed():
    return store.FirstRunError(
        "PROVIDERS_CHANGED", "Connections changed. Refresh the provider list."
    )


@dataclass
class Connection:
    provider: str
    label: str
    source: str
    kind: str
    models: list
    env: dict = field(default_factory=dict, repr=False)
    config: dict = field(default_factory=dict, repr=False)
    endpoint: str = field(default="", repr=False)
    definition: tuple = ()
    handle: str = ""
    reason: str = ""

    def public(self):
        return {
            "id": self.handle,
            "profile": self.source,
            "kind": self.kind,
            "models": self.models,
            "reason": self.reason,
        }


def endpoint(route):
    return str(route.get("base_url") or route.get("url") or "").rstrip("/")


def _models(active, provider, extra):
    values = [active.get("default")] if active.get("provider") == provider else []
    return list(
        dict.fromkeys(
            value
            for value in [*values, *extra]
            if isinstance(value, str) and MODEL.fullmatch(value)
        )
    )


def _declared(route, env, permitted):
    slot = route.get("key_env") or route.get("api_key_env")
    value = route.get("api_key")
    ref = REF.fullmatch(value) if isinstance(value, str) else None
    if ref:
        slot = ref[1]
    if slot:
        return env.get(slot) if slot in permitted else None
    return value


def _custom(name, config, env, active, registry):
    entries = dict(config.get("providers") or {})
    for entry in config.get("custom_providers") or []:
        entries.setdefault(str(entry.get("name", "")).lower().replace(" ", "-"), entry)
    for key, route in entries.items():
        if (
            not isinstance(route, dict)
            or not IDENTIFIER.fullmatch(key)
            or key in registry
        ):
            continue
        url = endpoint(route) or route.get("api")
        if (
            not isinstance(url, str)
            or urlsplit(url).scheme not in ("http", "https")
            or not urlsplit(url).hostname
        ):
            continue
        destination, by_host = api.provider_key_slots(key, url)
        value = _declared(
            route,
            env,
            {destination, by_host, key.upper().replace("-", "_") + "_API_KEY"},
        )
        if not api.usable_provider_key(value):
            continue
        selected = {
            k: route[k]
            for k in ("transport", "api_mode", "model", "models")
            if k in route
        }
        selected.update(base_url=url, key_env=destination)
        provider = "custom:" + key
        yield Connection(
            provider,
            key,
            name,
            "api_key",
            _models(
                active, provider, [route.get("model"), *(route.get("models") or [])]
            ),
            {destination: value},
            {"providers." + key: selected},
            endpoint=url,
        )


def _builtin(name, provider, definition, catalog, cfg, env, auth, shared):
    active = cfg.get("model") or {}
    active = active if isinstance(active, dict) else {}
    model = active if active.get("provider") == provider else {}
    route = (cfg.get("providers") or {}).get(provider) or {}
    native = (definition.inference_base_url or "").rstrip("/")
    override = (
        endpoint(model)
        or endpoint(route)
        or route.get("api")
        or env.get(definition.base_url_env_var)
        or native
    )
    if provider == "openrouter":
        override = env.get("CUSTOM_BASE_URL") or override
    slots = tuple(definition.api_key_env_vars)
    allowed = {*slots, *api.provider_key_slots(provider, override)}
    value = _declared(model, env, allowed | {"HERMES_MODEL_API_KEY"}) or _declared(
        route, env, allowed
    )
    slot = slots[0] if slots else None
    if not api.usable_provider_key(value):
        slot = next(
            (key for key in slots if api.usable_provider_key(env.get(key))), None
        )
        value = env.get(slot)
    pool = (auth.get("credential_pool") or {}).get(provider) or []
    if not value:
        manual = next(
            (
                e
                for e in pool
                if e.get("auth_type") == "api_key"
                and api.usable_provider_key(e.get("access_token"))
            ),
            None,
        )
        if manual and slots:
            value, slot = manual["access_token"], slots[0]
            override = manual.get("base_url") or override
    if override:
        address = urlsplit(override)
        if (
            address.scheme not in ("http", "https")
            or not address.hostname
            or address.username
            or address.password
        ):
            return None
    models = _models(active, provider, catalog)
    if slot and api.usable_provider_key(value):
        values = {slot: value}
        if override and override.rstrip("/") != native:
            if not definition.base_url_env_var:
                return None
            values[definition.base_url_env_var] = override
        return Connection(
            provider,
            definition.name,
            name,
            "token" if "TOKEN" in slot else "api_key",
            models,
            values,
            endpoint=override,
        )
    state = (auth.get("providers") or {}).get(provider) or {}
    tokens = state.get("tokens") or state
    if not (
        api.usable_provider_key(tokens.get("access_token"))
        or api.usable_provider_key(tokens.get("refresh_token"))
        or any(
            e.get("auth_type") == "oauth"
            and api.usable_provider_key(e.get("access_token"))
            for e in pool
        )
    ):
        return None
    if shared or name == "default":
        return Connection(
            provider, definition.name, name, "shared_oauth", models, endpoint=native
        )
    if provider == "openrouter":
        return Connection(
            provider, definition.name, name, "sign_in", models, endpoint=native
        )
    return Connection(
        provider,
        definition.name,
        name,
        "unavailable",
        [],
        reason="This sign-in belongs to its source profile.",
    )


def scan(target: Path, session):
    root = api.profile_dir("default")
    available = api.inference_providers(target)
    found = {}
    for name in api.local_profile_names():
        home = api.profile_dir(name)
        if (
            home.is_symlink()
            or not home.is_dir()
            or home.samefile(target)
            or api.profile_is_deleted(home)
        ):
            continue
        identity = store.incarnation(home)
        cfg, env, auth, stamps, shared = provider_files.read(home, root=root)
        registry = api.inference_providers(home)
        active = cfg.get("model") if isinstance(cfg.get("model"), dict) else {}
        rows = list(_custom(name, cfg, env, active, registry))
        for provider, (definition, catalog) in registry.items():
            row = _builtin(name, provider, definition, catalog, cfg, env, auth, shared)
            if row:
                row.definition = (
                    definition.id,
                    definition.auth_type,
                    tuple(definition.api_key_env_vars),
                    definition.base_url_env_var,
                    definition.inference_base_url,
                )
                target_def = available.get(provider)
                if not target_def or definition != target_def[0]:
                    row.kind, row.reason = (
                        "unavailable",
                        "This provider plugin is unavailable in the studio.",
                    )
                rows.append(row)
        for row in rows:
            row.handle = digest(
                [
                    session,
                    name,
                    identity,
                    stamps,
                    row.provider,
                    row.kind,
                    row.endpoint,
                    row.definition,
                    sorted(row.env),
                    sorted(row.config),
                ]
            )
            found[row.handle] = row
    return found


def groups(found):
    rows = {}
    for connection in found.values():
        row = rows.setdefault(
            connection.provider,
            {"provider": connection.provider, "label": connection.label, "sources": []},
        )
        row["sources"].append(connection.public())
    return sorted(
        rows.values(), key=lambda row: (row["label"].casefold(), row["provider"])
    )
