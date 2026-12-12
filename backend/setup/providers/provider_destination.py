"""Check which endpoint and account the studio would actually use for a selected provider."""

from __future__ import annotations

from ...hermes import api
from ...toolchain import first_run_store as store
from . import provider_accounts, provider_inventory as inventory


def conflict():
    return store.FirstRunError(
        "IMPORT_CONFLICT",
        "The studio has a different connection. Review your selection.",
    )


def _same_pool_account(entry, row, definition):
    source = entry.get("source") or ""
    slot = source.removeprefix("env:")
    reference = source.startswith("env:") and slot in definition.api_key_env_vars
    if entry.get("auth_type") != "api_key" and not (
        reference and provider_accounts.standalone_token(row.provider, slot)
    ):
        return False
    fallback = row.endpoint if reference else definition.inference_base_url
    if (entry.get("base_url") or fallback or "").rstrip("/") != row.endpoint.rstrip("/"):
        return False
    if entry.get("access_token"):
        return any(row.env.get(name) == entry["access_token"] for name in definition.api_key_env_vars)
    return bool(
        reference and slot in row.env and api.pool_fingerprint(row.env[slot]) == entry.get("secret_fingerprint")
    )


def validate(row, cfg, env, auth, registry, root_auth):
    provider = row.provider
    if provider.startswith("custom:"):
        key = provider.removeprefix("custom:")
        for legacy in cfg.get("custom_providers") or []:
            if str(legacy.get("name", "")).lower().replace(" ", "-") == key:
                raise conflict()
    else:
        definition = registry[provider][0]
        route = (cfg.get("providers") or {}).get(provider) or {}
        model = cfg.get("model") or {}
        model = model if isinstance(model, dict) and model.get("provider") == provider else {}
        urls = [
            inventory.endpoint(route) or route.get("api"),
            inventory.endpoint(model),
            env.get(definition.base_url_env_var),
        ]
        if provider == "openrouter":
            urls.append(env.get("CUSTOM_BASE_URL"))
        if any(url and url.rstrip("/") != row.endpoint.rstrip("/") for url in urls):
            raise conflict()
        resulting_env = {**env, **row.env}
        use_pool = provider_accounts.uses_pool(
            provider, resulting_env, inventory.endpoint(model), definition.inference_base_url or ""
        )
        local = (auth.get("credential_pool") or {}).get(provider) or []
        if (auth.get("providers") or {}).get(provider):
            raise conflict()
        if row.kind == "shared_oauth":
            if local:
                raise conflict()
        else:
            pool = local or (root_auth.get("credential_pool") or {}).get(provider) or []
            if use_pool and any(not _same_pool_account(entry, row, definition) for entry in pool):
                raise conflict()
            if not local and (root_auth.get("providers") or {}).get(provider):
                raise conflict()
        for slot, value in provider_accounts.env_accounts(definition.api_key_env_vars, env):
            if row.env.get(provider_accounts.base_slot(slot, definition.api_key_env_vars)) != value:
                raise conflict()
        for block in (model, route):
            if any(block.get(field) for field in ("api_key", "api_key_env", "key_env")):
                value = inventory._declared(block, env, set(env))
                if value not in row.env.values():
                    raise conflict()
    for slot in row.env:
        if not slot.endswith(("_BASE_URL", "_API_BASE")):
            for owner in api.provider_slot_owners(cfg, slot):
                if inventory.endpoint(owner) != row.endpoint.rstrip("/"):
                    raise conflict()


def selected_model(current, row, name):
    if isinstance(current, str):
        current = {"default": current}
    current = current or {}
    switching = current.get("provider") != row.provider
    if switching and any(current.get(key) for key in inventory.ROUTE_KEYS):
        raise conflict()
    result = dict(current)
    if switching:
        result.pop("api_mode", None)
    return {**result, "provider": row.provider, "default": name}
