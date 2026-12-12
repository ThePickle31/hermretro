"""Offline selection from a native credential pool without refreshing or rotating an account."""

from __future__ import annotations

import re
from urllib.parse import urlsplit

from ...hermes import api


def base_slot(name, slots):
    if name in slots:
        return name
    base, _, number = name.rpartition("_")
    return base if base in slots and re.fullmatch(r"(?:[2-9]|[1-9][0-9]+)", number) else None


def standalone_token(provider, slot):
    return provider == "anthropic" and slot in ("ANTHROPIC_TOKEN", "CLAUDE_CODE_OAUTH_TOKEN", "ANTHROPIC_API_KEY")


def uses_pool(provider, env, model_url, native):
    if provider != "openrouter":
        return True
    # Hermes bypasses an old public account when the user has configured an explicit mirror.
    return not (
        env.get("OPENROUTER_BASE_URL")
        or env.get("OPENAI_BASE_URL")
        or (model_url and urlsplit(model_url).hostname != urlsplit(native).hostname)
    )


def candidates(pool, provider, slots, env, native, env_url):
    accounts = set()
    other_login = False
    unresolved = False
    for entry in pool:
        source = entry.get("source") or ""
        env_name = source.removeprefix("env:")
        slot = base_slot(env_name, slots) if source.startswith("env:") else None
        key = entry.get("access_token")
        if source.startswith("env:"):
            if not slot:
                # A persisted name outside this provider's declarations is not permission to copy that variable.
                unresolved = True
                continue
            key = env.get(env_name)
            if key and entry.get("secret_fingerprint") and api.pool_fingerprint(key) != entry["secret_fingerprint"]:
                unresolved = True
                continue
        if entry.get("auth_type") == "oauth" and not (slot and standalone_token(provider, slot)):
            other_login = True
            continue
        if api.usable_provider_key(key) and slots:
            # Legacy manual rows predate bound endpoints. Hermes defaults them to the registry,
            # independently of the profile's relay used by env-based credentials.
            url = entry.get("base_url") or (env_url if slot else native)
            accounts.add((key, url.rstrip("/"), slot or slots[0]))
    return accounts, other_login, unresolved


def env_accounts(slots, env):
    return [(name, value) for name, value in env.items() if base_slot(name, slots) and api.usable_provider_key(value)]
