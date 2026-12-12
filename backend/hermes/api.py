"""Every place hermretro reaches into Hermes itself, behind one door (with api_chats.py and api_images.py).

Hermes is imported inside each function, so this module loads anywhere (the broker, tests, CI without Hermes). Some of
these names are not a public plugin API yet: `tools/ci/hermes_api_check.py` checks every name in ``USED``, and one
whole group of each ``USED_ONE_OF``, against the oldest supported Hermes and Hermes `main`.
"""

from __future__ import annotations

import asyncio
import contextlib
import functools
import importlib
import os
import threading
from pathlib import Path

from .api_chats import (  # noqa: F401 - re-exported
    ChatDeleteError,
    ChatStoreError,
    all_session_ids,
    chat_footprints,
    chat_titles,
    chat_usage,
    delete_chat,
    existing_sessions,
    hermes_command,
    lineage_tool_messages,
    listed_chat_count,
    root_chat_ids,
)
from .api_images import image_key_names, image_models, image_options, select_image  # noqa: F401 - re-exported

# (module, attribute) for every Hermes name used below, in api_chats.py and in api_images.py; a dotted attribute is a
# class's method.
USED = (
    ("hermes_cli.plugins_cmd_update", "dashboard_update_user_plugin"),
    ("plugins.plugin_storage", "plugin_data_dir"),
    ("tools.vision_tools", "_should_use_native_vision_fast_path"),  # private: no public helper yet
    ("hermes_constants", "get_default_hermes_root"),
    ("hermes_constants", "get_scratch_dir"),
    ("hermes_cli.profiles", "get_profile_dir"),  # not in the plugin API yet
    ("hermes_cli.config", "load_config_readonly"),
    ("hermes_cli.config", "read_user_config_raw"),
    ("hermes_cli.config_backend", "write_config_key"),
    ("hermes_cli.auth", "PROVIDER_REGISTRY"),
    ("hermes_cli.auth", "ProviderConfig"),
    ("hermes_cli.auth", "has_usable_secret"),
    ("hermes_cli.config", "_CONFIG_LOCK"),
    ("hermes_cli.config_backend", "CONFIG_MUTATION_LOCK"),
    ("agent.credential_persistence", "fingerprint_secret_value"),
    ("hermes_cli.auth_plugin_providers", "canonical_registry_rows"),
    ("hermes_cli.config_secret_refs", "endpoint_api_key_env"),
    ("hermes_cli.config_secret_refs", "env_reference_owners"),
    ("hermes_cli.config_secret_refs", "provider_name_key_env"),
    ("hermes_constants", "set_hermes_home_override"),
    ("hermes_constants", "reset_hermes_home_override"),
    ("hermes_yaml", "safe_load"),
    ("hermes_cli.profiles", "list_profile_names"),
    ("hermes_cli.profiles_run_elsewhere", "home_runs_elsewhere"),
    ("hermes_cli.models", "static_catalog"),
    ("agent.secret_scope", "load_env_file"),
    # Private: Hermes's .env writer for an explicit path. Its public save_env_value also changes os.environ, which here
    # would be the installing profile's process.
    ("hermes_cli.config", "_env_write_lock"),
    ("hermes_cli.config", "_read_env_lines"),
    ("hermes_cli.config", "_write_env_lines"),
    ("hermes_cli.config", "_quote_env_value"),
    ("hermes_cli.config", "_env_line_defines_key"),
    ("hermes_cli.config", "validate_env_var_name_for_write"),
    ("hermes_cli.default_soul", "DEFAULT_SOUL_MD"),
    ("hermes_cli.profiles", "_bootstrap_profile_dir"),
    ("hermes_cli.profiles", "seed_profile_skills"),
    ("hermes_cli.profiles_initialization", "finish_profile_layout"),
    ("hermes_cli.profile_provision", "inherit_launch_model"),
    ("hermes_cli.profile_provision", "mirror_launch_credentials"),
    ("hermes_cli.config_backend", "supports_file_tooling"),
    ("hermes_constants", "named_profile_has_identity"),
    ("hermes_constants", "named_profile_is_deleted"),
    ("hermes_constants", "profile_tombstone_path"),
    ("hermes_cli.gateway_multiplex_served", "notify_multiplexer_profiles_changed"),
    ("hermes_cli.plugin_events", "broadcast_plugin_event"),
    ("hermes_cli.plugins", "PluginContext.set_config"),  # the plugin_setting RPC's ctx.set_config
    ("persistence_assembly", "open_persistence_reader"),
    # Not plugin API: the client `hermes chat` itself uses to reach a profile's gateway (the benchmark's runs).
    ("hermes_cli.gateway_client", "connect_gateway"),
    ("hermes_cli.gateway_client", "GatewayClientError"),
    ("hermes_cli.gateway_client", "GatewayRPCError"),
    ("hermes_cli.fallback_config", "get_fallback_chain"),
    ("hermes_cli.config_effective", "load_user_config_effective"),
    ("hermes_cli.providers", "normalize_provider"),
    # Not plugin API: what `hermes tools` and Hermes's own settings page list and write for image generation.
    ("agent.secret_scope", "build_profile_secret_scope"),
    ("agent.secret_scope", "set_secret_scope"),
    ("agent.secret_scope", "reset_secret_scope"),
    ("hermes_cli.config", "load_config"),
    ("hermes_cli.config", "save_config"),
    ("hermes_cli.tools_config", "TOOL_CATEGORIES"),
    ("hermes_cli.tools_config", "IMAGEGEN_BACKENDS"),
    ("hermes_cli.tools_config", "_visible_providers"),  # private: no public list of a toolset's providers yet
    ("hermes_cli.tools_config", "_plugin_image_gen_catalog"),  # private: no public catalog of a provider's models yet
    ("hermes_cli.tools_config_providers", "provider_readiness_status"),
    ("hermes_cli.tools_config_providers", "apply_provider_selection"),
    ("tools.tool_backend_helpers", "read_selection"),
)
# Names Hermes moved, oldest home first: a Hermes has one group whole.
USED_ONE_OF = (
    (
        (("agent.secret_scope", "_decode_env_bytes"), ("agent.secret_scope", "_parse_env_text")),
        (("hermes_cli.dotenv_parser", "decode_dotenv_bytes"), ("hermes_cli.dotenv_parser", "parse_dotenv_text")),
    ),
)


def _lacking(names) -> list[str]:
    gone = []
    for module, attribute in names:
        try:
            functools.reduce(getattr, attribute.split("."), importlib.import_module(module))
        except Exception:  # a module that fails to import is as good as missing
            gone.append(f"{module}.{attribute}")
    return gone


def missing() -> list[str]:
    """The names above that this Hermes does not have (empty when everything is there)."""
    gone = _lacking(USED)
    for groups in USED_ONE_OF:
        lacking = [_lacking(names) for names in groups]
        if all(lacking):
            gone += lacking[-1]
    return gone


def plugin_data_dir(plugin_id: str) -> Path:
    from plugins.plugin_storage import plugin_data_dir as data_dir

    return Path(data_dir(plugin_id))


def tool_results_take_images() -> bool:
    try:
        from tools.vision_tools import _should_use_native_vision_fast_path

        return bool(_should_use_native_vision_fast_path())
    except Exception:  # any failure means the route takes no images
        return False


def default_hermes_root() -> Path | None:
    """The home that holds every profile."""
    try:
        from hermes_constants import get_default_hermes_root

        return Path(get_default_hermes_root())
    except Exception:  # no Hermes here: tests, CI, the broker's own process
        return None


def scratch_dir() -> Path | None:
    """Also the ``TMPDIR`` Hermes gives the agent's commands."""
    try:
        from hermes_constants import get_scratch_dir

        return Path(get_scratch_dir(prune=False))
    except Exception:  # no Hermes here: tests, CI, the broker's own process
        return None


def profile_dir(name: str) -> Path:
    from hermes_cli.profiles import get_profile_dir

    return Path(get_profile_dir(name))


def enabled_plugins() -> list[str]:
    try:
        from hermes_cli.config import load_config_readonly

        enabled = ((load_config_readonly() or {}).get("plugins") or {}).get("enabled") or []
        return [str(name) for name in enabled]
    except Exception:  # an unreadable config means no plugins are on
        return []


def fallback_routes(profile_home: Path) -> list[dict]:
    """What a profile's Hermes turns to when a model's sign-in fails, each provider under its canonical id. Raises when
    the config cannot be read."""
    from hermes_cli.config_effective import load_user_config_effective
    from hermes_cli.fallback_config import get_fallback_chain

    # The effective config, as Hermes's own fallback refresh reads it (overlays and ${VAR} applied).
    chain = get_fallback_chain(load_user_config_effective(profile_home / "config.yaml", fail_closed=True))
    return [{"provider": provider_id(entry["provider"]), "model": entry["model"]} for entry in chain]


def provider_id(name: str) -> str:
    """A provider's canonical id: Hermes's aliases of one provider answer the same."""
    from hermes_cli.providers import normalize_provider

    return normalize_provider(name)


def read_profile_config(profile_home: Path) -> dict:
    """A profile's config.yaml exactly as written: no defaults filled in (empty when it has none)."""
    from hermes_cli.config import read_user_config_raw

    return read_user_config_raw(profile_home / "config.yaml")


def write_profile_config_key(profile_home: Path, key: str, value) -> None:
    """None removes it. Hermes reads the file afresh and changes only that key, keeping its comments; a config.yaml that
    is a link is written through to its target."""
    from hermes_cli.config_backend import write_config_key

    write_config_key(profile_home / "config.yaml", key, value)


def read_profile_env(profile_home: Path) -> dict[str, str]:
    """A profile's .env as Hermes reads it (empty when it has none). Never touches ``os.environ``."""
    from agent.secret_scope import load_env_file

    return dict(load_env_file(profile_home / ".env"))


def set_profile_env(profile_home: Path, name: str, value: str | None) -> None:
    """Set (or with None remove) one name in a profile's .env, as Hermes writes it, without touching ``os.environ``."""
    from hermes_cli.config import (
        _env_line_defines_key,
        _env_write_lock,
        _quote_env_value,
        _read_env_lines,
        _write_env_lines,
        validate_env_var_name_for_write,
    )

    validate_env_var_name_for_write(name)
    path = profile_home / ".env"
    with _env_write_lock(path):
        existed = path.exists()
        lines = [line for line in (_read_env_lines(path) if existed else []) if not _env_line_defines_key(line, name)]
        if value is not None:
            if lines and not lines[-1].endswith("\n"):
                lines[-1] += "\n"
            single_line = value.replace("\n", "").replace("\r", "")
            lines.append(f"{name}={_quote_env_value(single_line)}\n")
        _write_env_lines(path, lines, preserve_mode=existed)


def update_studio_plugin(owner, name):
    from hermes_cli.plugins_cmd_update import dashboard_update_user_plugin
    from hermes_constants import reset_hermes_home_override, set_hermes_home_override

    token = set_hermes_home_override(str(owner))
    try:
        result = dashboard_update_user_plugin(name, unattended=True)
    finally:
        reset_hermes_home_override(token)
    if result.get("held"):
        return "held"
    if result.get("scan_blocked") or result.get("consent_required"):
        return "review"
    if not result.get("ok"):
        raise ValueError("The plugin update did not finish")
    return "current" if result.get("unchanged") else "updated"


def local_profile_names():
    from hermes_cli.profiles import list_profile_names
    from hermes_cli.profiles_run_elsewhere import home_runs_elsewhere

    return [name for name in list_profile_names() if not home_runs_elsewhere(profile_dir(name))]


def inference_providers(home):
    """Capture this home's own provider declarations and offline catalog in its Hermes context."""
    from hermes_cli.auth import ProviderConfig
    from hermes_cli.config_backend import supports_file_tooling
    from hermes_cli.auth_plugin_providers import canonical_registry_rows
    from hermes_cli.models import static_catalog
    from hermes_constants import reset_hermes_home_override, set_hermes_home_override

    token = set_hermes_home_override(str(home))
    try:
        if not supports_file_tooling():
            raise ValueError("This profile uses remote configuration")
        rows = dict(canonical_registry_rows())
        rows.setdefault(
            "openrouter",
            ProviderConfig(
                "openrouter",
                "OpenRouter",
                "api_key",
                inference_base_url="https://openrouter.ai/api/v1",
                api_key_env_vars=("OPENROUTER_API_KEY",),
                base_url_env_var="OPENROUTER_BASE_URL",
            ),
        )
        return {key: (row, static_catalog(key)) for key, row in rows.items()}
    finally:
        reset_hermes_home_override(token)


def usable_provider_key(value):
    from hermes_cli.auth import has_usable_secret

    return has_usable_secret(value) and not value.strip().startswith(("${", "op://"))


def provider_key_slots(name, endpoint):
    from hermes_cli.config_secret_refs import endpoint_api_key_env, provider_name_key_env

    return provider_name_key_env(name), endpoint_api_key_env(endpoint) if endpoint else None


def pool_fingerprint(value):
    from agent.credential_persistence import fingerprint_secret_value

    return fingerprint_secret_value(value)


@contextlib.contextmanager
def import_file_lock(home, name):
    from hermes_cli.config import _CONFIG_LOCK, _env_write_lock

    from hermes_cli.config_backend import CONFIG_MUTATION_LOCK

    if name == "env":
        with _env_write_lock(home / ".env"):
            yield
    else:
        with CONFIG_MUTATION_LOCK, _CONFIG_LOCK:
            yield


def provider_slot_owners(cfg, slot):
    from hermes_cli.config_secret_refs import env_reference_owners

    return env_reference_owners(cfg, slot)


def parse_provider_files(config_bytes, env_bytes):
    from hermes_yaml import safe_load

    config = safe_load(config_bytes) or {}
    if not isinstance(config, dict):
        raise ValueError("Invalid provider configuration")
    return config, _env_values(env_bytes)


def _env_values(env_bytes) -> dict[str, str]:
    try:
        from agent.secret_scope import _decode_env_bytes, _parse_env_text
    except ImportError:
        from hermes_cli.dotenv_parser import decode_dotenv_bytes, parse_dotenv_text

        return {name: value for name, value in parse_dotenv_text(decode_dotenv_bytes(env_bytes)) if value is not None}
    return _parse_env_text(_decode_env_bytes(env_bytes))


def provider_env_keys() -> set[str]:
    """The .env names Hermes's model providers read their API key and endpoint from (``OPENROUTER_API_KEY``...).
    Messaging bot tokens are not among them."""
    from hermes_cli.auth import PROVIDER_REGISTRY

    names = {"OPENROUTER_API_KEY"}  # OpenRouter, Hermes's built-in default route, is not in the registry
    for provider in PROVIDER_REGISTRY.values():
        names.update(name for name in getattr(provider, "api_key_env_vars", ()) or () if name)
        if base_url := getattr(provider, "base_url_env_var", None):
            names.add(base_url)
    return names


def prepare_profile(staging: Path, *, description: str, soul: str, inherit_providers: bool = True) -> None:
    """Build a private profile with the same model and sign-in setup as Hermes's profiles.create."""
    from hermes_cli.config_backend import supports_file_tooling
    from hermes_cli.profile_provision import inherit_launch_model, mirror_launch_credentials
    from hermes_cli.profiles import _bootstrap_profile_dir, seed_profile_skills
    from hermes_cli.profiles_initialization import finish_profile_layout

    if not supports_file_tooling():
        raise ValueError("Creating the studio profile requires Hermes's local file configuration backend.")
    if inherit_providers:
        _bootstrap_profile_dir(staging, None)
    else:
        _bootstrap_profile_dir(staging, None, seed_model=False)
    finish_profile_layout(staging, no_skills=True, clone_all=False, description=description, soul=soul)
    seed_profile_skills(staging, quiet=True)
    if not inherit_providers:
        return

    mirror_launch_credentials(staging, {}, share_auth=True)
    # Hermes treats a model it cannot inherit as an optional part of creating the profile.
    with contextlib.suppress(Exception):
        inherit_launch_model(staging)


def default_soul() -> bytes | None:
    """The template Hermes CLI commands seed on first use of a home."""
    try:
        from hermes_cli.default_soul import DEFAULT_SOUL_MD
    except ImportError:
        return None
    return DEFAULT_SOUL_MD.encode("utf-8")


def profile_has_identity(profile_home: Path) -> bool:
    try:
        from hermes_constants import named_profile_has_identity
    except ImportError:
        # Older Hermes and callers outside the host use the same identity checks.
        markers = ("config.yaml", ".env", "SOUL.md", "profile.yaml", "auth.json", "state.db")
        return any((profile_home / name).is_file() or (profile_home / name).is_symlink() for name in markers)
    return named_profile_has_identity(profile_home)


def profile_is_deleted(profile_home: Path) -> bool:
    try:
        from hermes_constants import named_profile_is_deleted
    except ImportError:
        return profile_tombstone(profile_home).exists()
    return named_profile_is_deleted(profile_home)


def profile_tombstone(profile_home: Path) -> Path:
    try:
        from hermes_constants import profile_tombstone_path
    except ImportError:
        return profile_home.parent / ".deleted" / profile_home.name
    return profile_tombstone_path(profile_home)


def notify_profile_created(profile_home: Path) -> None:
    from hermes_cli.gateway_multiplex_served import notify_multiplexer_profiles_changed

    notify_multiplexer_profiles_changed(profile_home.name)


def broadcast(event: str, payload: dict) -> None:
    """Delivery is per process. Nothing happens where Hermes cannot be reached: the page reads again on its own."""
    from ..system.paths import PLUGIN_ID  # here, not at import: backend.hermes hands Hermes's home over first

    try:
        from hermes_cli.plugin_events import broadcast_plugin_event

        broadcast_plugin_event(PLUGIN_ID, event, payload)
    except Exception:  # an event is a prompt to read again, never the outcome itself
        pass


class GatewayError(Exception):
    """The profile's gateway could not be reached: what it did with the call is not known."""


class GatewayRefused(GatewayError):
    """The profile's gateway answered and refused the call: it did nothing."""


# The refusals Hermes raises before it writes anything (its own list: tui_gateway/owner_forward.py). Any other
# answer, ``storage_unavailable`` and an internal error among them, can follow a committed write: not a refusal.
_REFUSED_BEFORE_COMMIT = frozenset(
    {
        "invalid_params",
        "runtime_draining",
        "runtime_retired",
        "profile_mismatch",
        "permission_denied",
        "not_found",
        "stale_epoch",
        "admission_conflict",
        "queue_full",
    }
)


GATEWAY_TIMEOUT = 60


def on_gateway(profile_home: Path, work):
    """Run ``await work(client)`` on a connection to ``profile_home``'s gateway and answer its result. On a thread of
    its own with its own event loop (a plugin RPC may be answered on Hermes's loop), in that profile's Hermes home."""
    from hermes_cli.gateway_client import GatewayClientError, GatewayRPCError, connect_gateway
    from hermes_constants import reset_hermes_home_override, set_hermes_home_override

    if os.environ.get("HERMES_TUI_GATEWAY_URL", "").strip():
        raise GatewayError("HERMES_TUI_GATEWAY_URL sends Hermes's clients to another gateway.")
    outcome: dict = {}

    async def connected():
        async with connect_gateway() as client:
            return await work(client)

    def run():
        token = set_hermes_home_override(str(profile_home))
        try:
            outcome["value"] = asyncio.run(asyncio.wait_for(connected(), GATEWAY_TIMEOUT))
        except GatewayRPCError as error:
            kind = GatewayRefused if str(error) in _REFUSED_BEFORE_COMMIT else GatewayError
            outcome["error"] = kind(f"{type(error).__name__}: {error}"[:300])
        except (GatewayClientError, OSError, TimeoutError) as error:
            outcome["error"] = GatewayError(f"{type(error).__name__}: {error}"[:300])
        except Exception as error:  # a transport's own errors (WebSocket) are not importable here
            outcome["error"] = GatewayError(f"{type(error).__name__}: {error}"[:300])
        finally:
            reset_hermes_home_override(token)

    thread = threading.Thread(target=run, name="hermretro-gateway-call", daemon=True)
    thread.start()
    thread.join(GATEWAY_TIMEOUT + 15)
    if "error" in outcome:
        raise outcome["error"]
    if "value" not in outcome:
        raise GatewayError("The gateway did not answer in time.")
    return outcome["value"]


def provider_manifest(raw):
    from hermes_yaml import safe_load

    try:
        data = safe_load(raw)
    except Exception:
        return {}
    return data if isinstance(data, dict) else {}


def registered_plugin_providers(home, folder):
    """Use Hermes's owner map when available. Older Hermes only identifies plugins by name."""
    try:
        from providers import _bound_home_layer, _user_module_name
        from hermes_constants import reset_hermes_home_override, set_hermes_home_override
    except ImportError:
        return None
    token = set_hermes_home_override(str(home))
    try:
        layer, _, key = _bound_home_layer()
        owners = getattr(layer, "owner", None)
        if owners is None:
            return None
        module = _user_module_name(folder, key)
        return {provider for provider, owner in owners.copy().items() if owner == module}
    finally:
        reset_hermes_home_override(token)
