"""Local connections for explicit import. Only public choice metadata leaves the gateway."""

from __future__ import annotations

import hashlib
import hmac
import json
import re
from dataclasses import dataclass, field
from pathlib import Path
from urllib.parse import urlsplit

from ...hermes import api
from ...system import file_identity
from ...toolchain import first_run_store as store
from . import provider_accounts, provider_files, provider_plugins

IDENTIFIER = re.compile(r"[a-z0-9][a-z0-9_-]{0,95}")
MODEL = re.compile(r"[A-Za-z0-9][A-Za-z0-9._/@:+-]{0,159}(?:\[[0-9]+[kKmM]\])?")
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

    account: str = ""
    plugin: tuple = ()
    plugin_source: str = ""
    method: str = ""
    attention: str = ""

    def public(self):
        return {
            "id": self.handle,
            "profile": self.source,
            "kind": self.kind,
            "models": self.models,
            "reason": self.reason,
            "account": self.account,
            "plugin": self.plugin[0] if self.plugin else "",
            **({"plugin_source": self.plugin_source} if self.plugin_source else {}),
            "method": self.method or self.kind,
        }


def endpoint(route):
    return str(route.get("base_url") or route.get("url") or "").rstrip("/")


def _models(active, provider, extra):
    values = [active.get("default") or active.get("name")] if active.get("provider") == provider else []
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
        if (
            not isinstance(route, dict)
            or route.get("enabled") is False
            or not IDENTIFIER.fullmatch(key)
            or key in registry
        ):
            continue
        url = endpoint(route) or route.get("api")
        if not isinstance(url, str) or urlsplit(url).scheme not in ("http", "https") or not urlsplit(url).hostname:
            continue
        if route.get("key_cmd"):
            continue
        destination, by_host = api.provider_key_slots(key, url)
        slug = key.upper().replace("-", "_")
        legacy = "HERMES_CUSTOM_" + slug + "_API_KEY"
        permitted = {destination, by_host, slug + "_API_KEY"}
        if all((endpoint(owner) or owner.get("api")) == url for owner in api.provider_slot_owners(config, legacy)):
            permitted.add(legacy)
        value = _declared(route, env, permitted)
        local = urlsplit(url).hostname in {"127.0.0.1", "localhost", "::1"}
        keyless = local and not any(route.get(k) for k in ("api_key", "key_env", "api_key_env"))
        if not keyless and not api.usable_provider_key(value):
            continue
        selected = {k: route[k] for k in ("transport", "api_mode", "model", "models") if k in route}
        selected["base_url"] = url
        if not keyless:
            selected["key_env"] = destination
        provider = "custom:" + key
        yield Connection(
            provider,
            key,
            name,
            "local" if keyless else "api_key",
            _models(active, provider, [route.get("model"), *(route.get("models") or [])]),
            {} if keyless else {destination: value},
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
        and (model_url or (provider == "openrouter" and override != native))
        and (endpoint(route) or str(route.get("api") or "").rstrip("/")) == override
        and any(route.get(k) for k in ("api_key", "key_env", "api_key_env", "key_cmd"))
    ]
    if owners:
        if len(owners) != 1 or owners[0].get("key_cmd"):
            return None
        value = _declared(owners[0], env, allowed)
        if not api.usable_provider_key(value):
            return None
    pool = (auth.get("credential_pool") or {}).get(provider) or []
    if not provider_accounts.uses_pool(provider, env, model_url, native):
        pool = []
    ambiguous = False
    if pool and not owners:
        value = None
        keys, has_oauth, unknown = provider_accounts.candidates(pool, provider, slots, env, native, default_url)
        ambiguous = unknown or len(keys) > 1 or bool(keys and has_oauth)
        if len(keys) == 1:
            value, credential_url, slot = keys.pop()
            if model_url and model_url != credential_url:
                return None
            override = credential_url
    if not pool and not api.usable_provider_key(value):
        keys = provider_accounts.env_accounts(slots, env)
        ambiguous = len({key for _, key in keys}) > 1
        if keys:
            name_in_env, value = keys[0]
            slot = provider_accounts.base_slot(name_in_env, slots)
    if ambiguous:
        return Connection(
            provider,
            definition.name,
            name,
            "unavailable",
            [],
            attention="choose",
            reason="Choose a single account in the source profile.",
        )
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
    if definition.auth_type != "external_process":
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
        attention="signin",
        reason="This sign-in belongs to its source profile.",
    )


def _accounts(name, provider, definition, catalog, cfg, env, auth, shared):
    """Split explicit, unambiguous key sources. A Hermes-managed login stays a single connection."""
    row = _builtin(name, provider, definition, catalog, cfg, env, auth, shared)
    pool = (auth.get("credential_pool") or {}).get(provider) or []
    if row and row.kind == "unavailable" and row.attention == "choose":
        slots = definition.api_key_env_vars
        if pool:
            native = (definition.inference_base_url or "").rstrip("/")
            _, _, unknown = provider_accounts.candidates(
                pool, provider, slots, env, native, env.get(definition.base_url_env_var) or native
            )
            if unknown or shared or name == "default":
                yield row
                return
            for number, item in enumerate(pool, 1):
                isolated = {"credential_pool": {provider: [item]}}
                candidate = _builtin(name, provider, definition, catalog, cfg, env, isolated, shared)
                if candidate and candidate.kind in ("api_key", "token"):
                    candidate.account = f"Account {number}"
                    yield candidate
            if not any(item.get("auth_type") == "oauth" for item in pool):
                return
            isolated = {"credential_pool": {provider: [item for item in pool if item.get("auth_type") == "oauth"]}}
            row = _builtin(name, provider, definition, catalog, cfg, env, isolated, shared)
        else:
            for number, (key, _) in enumerate(provider_accounts.env_accounts(slots, env), 1):
                single = {k: v for k, v in env.items() if k == key or not provider_accounts.base_slot(k, slots)}
                candidate = _builtin(name, provider, definition, catalog, cfg, single, auth, shared)
                if candidate and candidate.kind in ("api_key", "token"):
                    candidate.account = f"Account {number}"
                    yield candidate
            return
    if row:
        if (
            row.kind == "api_key"
            and provider == "openrouter"
            and any(
                item.get("source") == "manual:openrouter_pkce" and item.get("access_token") in row.env.values()
                for item in pool
            )
        ):
            row.method = "browser_key"
        if row.kind == "shared_oauth" and sum(e.get("auth_type") == "oauth" for e in pool) > 1:
            row.account = "Hermes account pool"
        if row.kind == "unavailable" and row.attention == "signin":
            row.kind, row.reason = "native", ""
            row.method = (
                definition.auth_type
                if definition.auth_type.startswith("oauth") or definition.auth_type == "external_process"
                else "native"
            )
        yield row


def _profile_rows(home, name, root, available, extended):
    cfg, env, auth, stamps, shared = provider_files.read(home, root=root)
    registry = api.inference_providers(home)
    active = cfg.get("model") if isinstance(cfg.get("model"), dict) else {}
    excluded = set((cfg.get("model_catalog") or {}).get("excluded_providers") or [])
    plugins = provider_plugins.installed(home, cfg) if extended else {}
    rows = list(_custom(name, cfg, env, active, registry))
    for provider, (definition, catalog) in registry.items():
        route = (cfg.get("providers") or {}).get(provider) or {}
        if isinstance(route, dict) and route.get("enabled") is False:
            continue
        plugin = plugins.get(provider)
        args = name, provider, definition, catalog, cfg, env, auth, shared
        choices = list(_accounts(*args)) if extended else list(filter(None, [_builtin(*args)]))
        configured = active.get("provider") == provider or bool(route)
        if extended and not choices and (plugin or configured):
            method = definition.auth_type
            if provider in ("lmstudio", "actual") and configured:
                method = "local"
            choices.append(
                Connection(provider, definition.name, name, "native", _models(active, provider, catalog), method=method)
            )
        for row in choices:
            row.definition = (
                definition.id,
                definition.auth_type,
                tuple(definition.api_key_env_vars),
                definition.base_url_env_var,
                definition.inference_base_url,
            )
            if plugin:
                row.plugin = plugin[1]
            target_def = available.get(provider)
            if not target_def and plugin:
                row.method, row.kind = row.method or row.kind, "plugin"
            elif not target_def or definition != target_def[0]:
                row.kind, row.reason = "unavailable", "This provider plugin is unavailable in the studio."
            rows.append(row)
    return [r for r in rows if r.provider not in excluded], stamps


def scan(target: Path, secret, *, warnings=None, profile=None):
    root = api.profile_dir("default")
    available = api.inference_providers(target)
    found = {}
    for name in api.local_profile_names():
        if profile is not None and profile != name:
            continue
        try:
            home = api.profile_dir(name)
            if home.is_symlink() or not home.is_dir() or api.profile_is_deleted(home):
                continue
            studio = home.samefile(target)
            if studio and warnings is None:
                continue
            identity = store.incarnation(home)
            rows, stamps = _profile_rows(home, name, root, available, warnings is not None)
            for row in rows:
                if studio:
                    if row.kind in ("plugin", "unavailable", "shared_oauth"):
                        continue
                    # A studio connection is already owned here. Never copy it back into the profile.
                    row.method = row.method or row.kind
                    row.kind = "existing"
                    row.env.clear()
                    row.config.clear()
                    row.account = ""
                    # Studio selection refers to its active account, including after native login.
                    stamps = []
                origin = [
                    name,
                    file_identity.without_device(identity),
                    [file_identity.without_device(stamp) for stamp in stamps],
                    row.provider,
                ]
                details = [row.endpoint, row.definition, row.env, sorted(row.config), row.account, row.plugin]
                # Activation changes availability. Match the source independently of that change, never by position.
                if row.plugin and not studio:
                    row.plugin_source = opaque(secret, ["plugin_source", *origin, *details, row.method or row.kind])
                row.handle = opaque(secret, [*origin, row.kind, *details, row.method])
                found[row.handle] = row
        except (OSError, ValueError, TypeError, AttributeError, KeyError, RuntimeError, ImportError):
            if warnings is None:
                raise
            warnings.append(name)
    return found


def groups(found):
    rows = {}
    for connection in found.values():
        row = rows.setdefault(
            connection.provider,
            {"provider": connection.provider, "label": connection.label, "sources": []},
        )
        if connection.kind == "existing":
            row["sources"].insert(0, connection.public())
        else:
            row["sources"].append(connection.public())
    return sorted(rows.values(), key=lambda row: (row["label"].casefold(), row["provider"]))
