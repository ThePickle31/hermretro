"""Check which endpoint and account the studio would actually use for a selected provider."""

from __future__ import annotations

from ..hermes import api
from . import first_run_store as store, provider_inventory as inventory


def conflict():
    return store.FirstRunError(
        "IMPORT_CONFLICT",
        "The studio has a different connection. Review your selection.",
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
        model = (
            model
            if isinstance(model, dict) and model.get("provider") == provider
            else {}
        )
        urls = [
            inventory.endpoint(route) or route.get("api"),
            inventory.endpoint(model),
            env.get(definition.base_url_env_var),
        ]
        if provider == "openrouter":
            urls.append(env.get("CUSTOM_BASE_URL"))
        if any(url and url.rstrip("/") != row.endpoint.rstrip("/") for url in urls):
            raise conflict()
        if (auth.get("credential_pool") or {}).get(provider) or (
            auth.get("providers") or {}
        ).get(provider):
            raise conflict()
        if row.kind != "shared_oauth":
            # Native Hermes borrows root auth per provider before consulting profile env keys.
            inherited = (root_auth.get("credential_pool") or {}).get(provider) or []
            if any(
                entry.get("auth_type") != "api_key"
                or entry.get("access_token") not in row.env.values()
                or (entry.get("base_url") or row.endpoint).rstrip("/")
                != row.endpoint.rstrip("/")
                for entry in inherited
            ) or (root_auth.get("providers") or {}).get(provider):
                raise conflict()
        for slot in definition.api_key_env_vars:
            if (
                api.usable_provider_key(env.get(slot))
                and row.env.get(slot) != env[slot]
            ):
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
    return {**current, "provider": row.provider, "default": name}
