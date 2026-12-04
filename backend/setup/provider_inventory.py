"""Local connections available for explicit import. Only public choice metadata leaves this module's caller."""

from __future__ import annotations

import hashlib
import json
import os
import re
import stat
from dataclasses import dataclass, field
from pathlib import Path
from urllib.parse import urlsplit

from ..hermes import api
from . import first_run_store as store

IDENTIFIER = re.compile(r"[a-z0-9][a-z0-9_-]{0,95}")
MODEL = re.compile(r"[A-Za-z0-9][A-Za-z0-9._/@:+-]{0,159}")
CUSTOM_KEY = re.compile(r"HERMES_CUSTOM_[A-Z0-9_]*API_KEY")
FILES = (".env", "config.yaml", "auth.json")


def digest(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True).encode()).hexdigest()


def changed():
    return store.FirstRunError("PROVIDERS_CHANGED", "Connections changed. Refresh the provider list.")


def stamps(home):
    marks = []
    for name in FILES:
        try:
            info = (home / name).lstat()
        except FileNotFoundError:
            marks.append(None)
            continue
        if not stat.S_ISREG(info.st_mode) or info.st_size > 8 * 1024 * 1024:
            raise ValueError("Unsupported provider file")
        with (home / name).open("rb") as handle:
            if not os.path.samestat(info, os.fstat(handle.fileno())):
                raise changed()
        marks.append((info.st_dev, info.st_ino, info.st_ctime_ns, info.st_size))
    return marks


def auth(home):
    try:
        with (home / "auth.json").open(encoding="utf-8-sig") as handle:
            return json.load(handle)
    except FileNotFoundError:
        return {}


def oauth_present(data, provider):
    state = (data.get("providers") or {}).get(provider) or {}
    tokens = state.get("tokens") or state
    if tokens.get("access_token") or tokens.get("refresh_token"):
        return True
    return any(
        (item.get("auth_type") == "oauth" or item.get("source") == "manual:openrouter_pkce")
        and item.get("access_token")
        for item in (data.get("credential_pool") or {}).get(provider, [])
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
    handle: str = ""

    def public(self):
        return {"id": self.handle, "profile": self.source, "kind": self.kind, "models": self.models}


def models(active, provider, extra=()):
    values = []
    if active.get("provider") == provider:
        values.append(active.get("default"))
    values.extend(extra)
    return list(dict.fromkeys(value for value in values if isinstance(value, str) and MODEL.fullmatch(value)))


def _custom(name, config, env, active):
    entries = dict(config.get("providers") or {})
    for entry in config.get("custom_providers") or []:
        entries.setdefault(str(entry.get("name", "")).lower().replace(" ", "-"), entry)
    for key, route in entries.items():
        if not isinstance(route, dict) or not IDENTIFIER.fullmatch(key):
            continue
        endpoint = route.get("base_url") or route.get("url") or route.get("api")
        if not isinstance(endpoint, str) or urlsplit(endpoint).scheme not in ("http", "https"):
            continue
        slot = route.get("key_env") or route.get("api_key_env")
        value = route.get("api_key")
        if isinstance(value, str) and value.startswith("${") and value.endswith("}"):
            slot, value = value[2:-1], None
        if slot:
            if not CUSTOM_KEY.fullmatch(slot) and slot != key.upper().replace("-", "_") + "_API_KEY":
                continue
            value = env.get(slot)
        if not value or not isinstance(value, str):
            continue
        destination = "HERMES_CUSTOM_" + key.upper().replace("-", "_") + "_API_KEY"
        selected = {k: route[k] for k in ("transport", "api_mode", "model", "models") if k in route}
        selected.update(base_url=endpoint, key_env=destination)
        provider = "custom:" + key
        yield Connection(
            provider,
            key,
            name,
            "api_key",
            models(active, provider, [route.get("model"), *(route.get("models") or [])]),
            {destination: value},
            {"providers." + key: selected},
        )


def _connections(name, home, registry):
    config, env, credentials = api.checked_profile_config(home), api.read_profile_env(home), auth(home)
    active = config.get("model") or {}
    active = active if isinstance(active, dict) else {}
    for provider, definition in registry:
        slots = definition.api_key_env_vars
        slot = next((key for key in slots if env.get(key)), None)
        values = {}
        if (
            active.get("provider") == provider
            and slots
            and isinstance(active.get("api_key"), str)
            and active["api_key"]
            and not active["api_key"].startswith("$")
        ):
            slot = slots[0]
            values[slot] = active["api_key"]
        if slot:
            values.setdefault(slot, env.get(slot))
            kind = "token" if "TOKEN" in slot else "api_key"
        else:
            entries = (credentials.get("credential_pool") or {}).get(provider) or []
            manual = next((e for e in entries if e.get("auth_type") == "api_key" and e.get("access_token")), None)
            if manual and slots:
                values[slots[0]] = manual["access_token"]
                kind = "api_key"
            elif oauth_present(credentials, provider):
                kind = "shared_oauth" if name == "default" else "sign_in"
            else:
                continue
        if values and definition.base_url_env_var and env.get(definition.base_url_env_var):
            values[definition.base_url_env_var] = env[definition.base_url_env_var]
        if values and active.get("provider") == provider and active.get("base_url"):
            if not definition.base_url_env_var and active["base_url"] != definition.inference_base_url:
                continue
            if definition.base_url_env_var:
                values[definition.base_url_env_var] = active["base_url"]
        yield Connection(
            provider, definition.name, name, kind, models(active, provider, api.static_model_ids(provider)), values
        )
    yield from _custom(name, config, env, active)


def scan(target: Path, session):
    registry = api.inference_providers()
    found = {}
    for name in api.local_profile_names():
        home = api.profile_dir(name)
        if home == target or home.is_symlink() or not home.is_dir() or api.profile_is_deleted(home):
            continue
        identity = store.incarnation(home)
        before = stamps(home)
        for row in _connections(name, home, registry):
            row.handle = digest([session, name, identity, before, row.provider, row.kind])
            found.setdefault(row.handle, row)
        if stamps(home) != before or store.incarnation(home) != identity or api.profile_is_deleted(home):
            raise changed()
    return found


def groups(found):
    rows = {}
    for connection in found.values():
        row = rows.setdefault(
            connection.provider, {"provider": connection.provider, "label": connection.label, "sources": []}
        )
        row["sources"].append(connection.public())
    return sorted(rows.values(), key=lambda row: (row["label"].casefold(), row["provider"]))
