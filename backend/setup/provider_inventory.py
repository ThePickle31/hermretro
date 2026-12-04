"""Local connections for explicit import. Only public choice metadata leaves the gateway."""

from __future__ import annotations

import hashlib
import hmac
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


def opaque(secret, value):
    return hmac.new(bytes.fromhex(secret), json.dumps(value, sort_keys=True).encode(), hashlib.sha256).hexdigest()


def changed():
    return store.FirstRunError("PROVIDERS_CHANGED", "Connections changed. Refresh the provider list.")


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
        dict.fromkeys(value for value in [*values, *extra] if isinstance(value, str) and MODEL.fullmatch(value))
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
        if not isinstance(route, dict) or not IDENTIFIER.fullmatch(key) or key in registry:
            continue
        url = endpoint(route) or route.get("api")
        if not isinstance(url, str) or urlsplit(url).scheme not in ("http", "https") or not urlsplit(url).hostname:
            continue
        destination, by_host = api.provider_key_slots(key, url)
        slug = key.upper().replace("-", "_")
        legacy = "HERMES_CUSTOM_" + slug + "_API_KEY"
        permitted = {destination, by_host, slug + "_API_KEY"}
        if all((endpoint(owner) or owner.get("api")) == url for owner in api.provider_slot_owners(config, legacy)):
            permitted.add(legacy)
        value = _declared(route, env, permitted)
        if not api.usable_provider_key(value):
            continue
        selected = {k: route[k] for k in ("transport", "api_mode", "model", "models") if k in route}
        selected.update(base_url=url, key_env=destination)
        provider = "custom:" + key
        yield Connection(
            provider,
            key,
            name,
            "api_key",
            _models(active, provider, [route.get("model"), *(route.get("models") or [])]),
            {destination: value},
            {"providers." + key: selected},
            endpoint=url,
        )


def _builtin(name, provider, definition, catalog, cfg, env, auth, shared):
    active = cfg.get("model") or {}
    active = active if isinstance(active, dict) else {}
    model = active if active.get("provider") == provider else {}
    native = (definition.inference_base_url or "").rstrip("/")
    model_url = endpoint(model)
    default_url = env.get(definition.base_url_env_var) or native
    override = model_url or default_url
    slots = tuple(definition.api_key_env_vars)
    slot = slots[0] if slots else None
    allowed = {*slots, *api.provider_key_slots(provider, override)}
    value = _declared(model, env, allowed | {"HERMES_MODEL_API_KEY"})
    routes = cfg.get("providers") or {}
    owners = [
        route
        for route in routes.values()
        if isinstance(route, dict)
        and route.get("enabled") is not False
        and model_url
        and endpoint(route) == model_url
        and any(route.get(k) for k in ("api_key", "key_env", "api_key_env", "key_cmd"))
    ]
    if owners:
        if len(owners) != 1 or owners[0].get("key_cmd"):
            return None
        value = _declared(owners[0], env, allowed)
        if not api.usable_provider_key(value):
            return None
    pool = (auth.get("credential_pool") or {}).get(provider) or []
    if pool and not owners and not api.usable_provider_key(value):
        keys = set()
        has_oauth = False
        for entry in pool:
            if entry.get("auth_type") == "oauth":
                has_oauth = True
                continue
            source = entry.get("source") or ""
            env_slot = source.removeprefix("env:")
            key = entry.get("access_token")
            if source.startswith("env:") and env_slot in slots:
                key = env.get(env_slot)
                if entry.get("secret_fingerprint") and api.pool_fingerprint(key) != entry["secret_fingerprint"]:
                    key = None
            if api.usable_provider_key(key):
                keys.add((key, (entry.get("base_url") or default_url).rstrip("/")))
        if len(keys) > 1 or (keys and has_oauth):
            return Connection(
                provider,
                definition.name,
                name,
                "unavailable",
                [],
                reason="Choose a single account in the source profile.",
            )
        if keys and slots:
            value, credential_url = keys.pop()
            if model_url and model_url != credential_url:
                return None
            override = credential_url
    if not pool and not api.usable_provider_key(value):
        slot = next((key for key in slots if api.usable_provider_key(env.get(key))), None)
        value = env.get(slot)
    if override:
        address = urlsplit(override)
        if address.scheme not in ("http", "https") or not address.hostname or address.username or address.password:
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
        or any(e.get("auth_type") == "oauth" and api.usable_provider_key(e.get("access_token")) for e in pool)
    ):
        return None
    if shared or name == "default":
        return Connection(provider, definition.name, name, "shared_oauth", models, endpoint=native)
    if provider == "openrouter":
        return Connection(provider, definition.name, name, "sign_in", models, endpoint=native)
    return Connection(
        provider,
        definition.name,
        name,
        "unavailable",
        [],
        reason="This sign-in belongs to its source profile.",
    )


def scan(target: Path, secret):
    root = api.profile_dir("default")
    available = api.inference_providers(target)
    found = {}
    for name in api.local_profile_names():
        home = api.profile_dir(name)
        if home.is_symlink() or not home.is_dir() or home.samefile(target) or api.profile_is_deleted(home):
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
            row.handle = opaque(
                secret,
                [
                    name,
                    identity,
                    stamps,
                    row.provider,
                    row.kind,
                    row.endpoint,
                    row.definition,
                    row.env,
                    sorted(row.config),
                ],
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
    return sorted(rows.values(), key=lambda row: (row["label"].casefold(), row["provider"]))
