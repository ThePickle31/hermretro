"""A profile's image generation: the providers Hermes offers, their models and the one chosen. Part of the one door
to Hermes (``api.py`` re-exports these and lists every Hermes name used here in ``USED``): Hermes is imported inside
each function, as there."""

from __future__ import annotations

import contextlib
from pathlib import Path

TOOLSET = "image_gen"
STATUS = {"ready": "ready", "needs_keys": "needs_key", "needs_auth": "needs_sign_in"}
# Hermes's `xai_grok` setup hook takes a sign-in or this key; the rows that use it name neither.
HOOK_KEYS = {"xai_grok": ["XAI_API_KEY"]}


@contextlib.contextmanager
def _profile(home: Path):
    from agent.secret_scope import build_profile_secret_scope, reset_secret_scope, set_secret_scope
    from hermes_constants import reset_hermes_home_override, set_hermes_home_override

    home_token = set_hermes_home_override(str(home))
    try:
        secret_token = set_secret_scope(build_profile_secret_scope(home), profile_home=str(home))
        try:
            yield
        finally:
            reset_secret_scope(secret_token)
    finally:
        reset_hermes_home_override(home_token)


def _rows(config: dict) -> list[dict]:
    from hermes_cli.tools_config import TOOL_CATEGORIES, _visible_providers

    return _visible_providers(TOOL_CATEGORIES[TOOLSET], config)


def _id(row: dict) -> str:
    return row.get("image_gen_plugin_name") or row["imagegen_backend"]


def _keys(row: dict) -> list[str]:
    return [entry["key"] for entry in row.get("env_vars", [])] or HOOK_KEYS.get(row.get("post_setup"), [])


def _row(config: dict, provider: str) -> dict:
    row = next((row for row in _rows(config) if _id(row) == provider), None)
    if row is None:
        raise ValueError("Unknown image provider")
    return row


def _catalog(row: dict, config: dict) -> tuple[dict, str | None]:
    from hermes_cli.tools_config import IMAGEGEN_BACKENDS, _plugin_image_gen_catalog

    backend = IMAGEGEN_BACKENDS.get(_id(row))
    return backend["catalog_fn"](config) if backend else _plugin_image_gen_catalog(_id(row))


def image_options(home: Path) -> dict:
    """Every provider Hermes offers, with whether this profile can use it now, and the one it has chosen."""
    from hermes_cli.config import load_config
    from hermes_cli.tools_config_providers import provider_readiness_status
    from tools.tool_backend_helpers import read_selection

    with _profile(home):
        config = load_config()
        section = config.get(TOOLSET)
        model = section.get("model") if isinstance(section, dict) else None
        return {
            "selected": {"provider": read_selection(TOOLSET), "model": model or None},
            "providers": [
                {
                    "id": _id(row),
                    "label": row["name"].removesuffix(" (image)"),
                    "status": STATUS.get(provider_readiness_status(row, config), "unavailable"),
                    "keys": _keys(row),
                }
                for row in _rows(config)
            ],
        }


def image_models(home: Path, provider: str) -> dict:
    from hermes_cli.config import load_config

    with _profile(home):
        config = load_config()
        catalog, default = _catalog(_row(config, provider), config)
    return {
        "default": default if default in catalog else None,
        "models": [
            {"id": name, "label": entry.get("display", name), "price": entry.get("price", "")}
            for name, entry in catalog.items()
        ],
    }


def select_image(home: Path, provider: str, model: str) -> None:
    """Hermes's own writer makes the choice, so the profile's config.yaml holds what `hermes tools` would write."""
    from hermes_cli.config import load_config, save_config
    from hermes_cli.config_backend import CONFIG_MUTATION_LOCK
    from hermes_cli.tools_config_providers import apply_provider_selection, provider_readiness_status

    with _profile(home), CONFIG_MUTATION_LOCK:
        config = load_config()
        row = _row(config, provider)
        if provider_readiness_status(row, config) != "ready" or model not in _catalog(row, config)[0]:
            raise ValueError("This image provider cannot be used yet")
        apply_provider_selection(TOOLSET, row["name"], config)
        config[TOOLSET]["model"] = model
        save_config(config)


def image_key_names(home: Path, provider: str) -> list[str]:
    from hermes_cli.config import load_config

    with _profile(home):
        return _keys(_row(load_config(), provider))
