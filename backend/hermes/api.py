"""Every place hermretro reaches into Hermes itself, in one module. Stdlib only at import.

Hermes is imported inside each function, so this module loads anywhere (the broker, tests, CI without Hermes).
Some of these names are not a public plugin API yet (Hermes's validator warns about them): keeping them here
means a Hermes change breaks one file. `tools/ci/hermes_api_check.py` checks every name below: CI runs it on every
pull request against the oldest supported Hermes (`HERMES_REF` in `.github/workflows/ci.yml`) and nightly against
Hermes `main` (`nightly.yml`), before users update.
"""

from __future__ import annotations

import asyncio
import contextlib
import importlib
import os
import shutil
import sqlite3
import subprocess
import sys
import threading
import time
from pathlib import Path

# (module, attribute) for every Hermes name used below.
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
    ("agent.secret_scope", "_parse_env_text"),
    ("agent.secret_scope", "_decode_env_bytes"),
    ("hermes_cli.profiles", "list_profile_names"),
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
    ("hermes_cli.config_backend", "supports_file_tooling"),
    ("hermes_cli.plugin_isolation", "ISOLATION_HOST"),
    ("hermes_cli.plugin_isolation", "isolation_mode"),
    ("agent.context_engine", "ContextEngine"),
    ("agent.conversation_compression_scaffolding", "is_user_role_scaffolding"),
    ("agent.redact", "redact_derived_text"),
    ("hermes_constants", "named_profile_has_identity"),
    ("hermes_constants", "named_profile_is_deleted"),
    ("hermes_constants", "profile_tombstone_path"),
    ("hermes_cli.gateway_multiplex_served", "notify_multiplexer_profiles_changed"),
    ("hermes_cli.plugin_events", "broadcast_plugin_event"),
    ("persistence_assembly", "open_persistence_reader"),
    # Not plugin API: the client `hermes chat` itself uses to reach a profile's gateway (the benchmark's runs).
    ("hermes_cli.gateway_client", "connect_gateway"),
    ("hermes_cli.gateway_client", "GatewayClientError"),
    ("hermes_cli.gateway_client", "GatewayRPCError"),
    ("hermes_cli.fallback_config", "get_fallback_chain"),
    ("hermes_cli.config_effective", "load_user_config_effective"),
    ("hermes_cli.providers", "normalize_provider"),
)


def missing() -> list[str]:
    """The names above that this Hermes does not have (empty when everything is there)."""
    gone = []
    for module, attribute in USED:
        try:
            if not hasattr(importlib.import_module(module), attribute):
                gone.append(f"{module}.{attribute}")
        except Exception:  # noqa: BLE001 - a module that fails to import is as good as missing
            gone.append(f"{module}.{attribute}")
    return gone


def plugin_data_dir(plugin_id: str) -> Path:
    """This profile's private data folder for the plugin."""
    from plugins.plugin_storage import plugin_data_dir as data_dir

    return Path(data_dir(plugin_id))


def tool_results_take_images() -> bool:
    """Whether the active model route takes images inside tool results. Any failure means no."""
    try:
        from tools.vision_tools import _should_use_native_vision_fast_path

        return bool(_should_use_native_vision_fast_path())
    except Exception:  # noqa: BLE001 - any failure means the route takes no images
        return False


def default_hermes_root() -> Path | None:
    """The Hermes home that holds every profile, or None when Hermes cannot be imported here."""
    try:
        from hermes_constants import get_default_hermes_root

        return Path(get_default_hermes_root())
    except Exception:  # noqa: BLE001 - no Hermes here: tests, CI, the broker's own process
        return None


def scratch_dir() -> Path | None:
    """This profile's scratch folder, ``<Hermes home>/cache/scratch`` (also the ``TMPDIR`` Hermes gives the agent's
    commands), or None when Hermes cannot be imported here."""
    try:
        from hermes_constants import get_scratch_dir

        return Path(get_scratch_dir(prune=False))
    except Exception:  # noqa: BLE001 - no Hermes here: tests, CI, the broker's own process
        return None


def profile_dir(name: str) -> Path:
    from hermes_cli.profiles import get_profile_dir

    return Path(get_profile_dir(name))


def enabled_plugins() -> list[str]:
    """The plugins this profile's config turns on (read-only; empty when it cannot be read)."""
    try:
        from hermes_cli.config import load_config_readonly

        enabled = ((load_config_readonly() or {}).get("plugins") or {}).get("enabled") or []
        return [str(name) for name in enabled]
    except Exception:  # noqa: BLE001 - an unreadable config means no plugins are on
        return []


def fallback_routes(profile_home: Path) -> list[dict]:
    """The ``{provider, model}`` pairs a profile's Hermes turns to when a model's sign-in fails: its effective chain
    (``fallback_providers`` and the older ``fallback_model``, from the effective config), each provider under its
    canonical id. Raises when the config cannot be read."""
    from hermes_cli.config_effective import load_user_config_effective
    from hermes_cli.fallback_config import get_fallback_chain

    # The effective config, as Hermes's own fallback refresh reads it (overlays and ${VAR} applied).
    chain = get_fallback_chain(load_user_config_effective(profile_home / "config.yaml", fail_closed=True))
    return [{"provider": provider_id(entry["provider"]), "model": entry["model"]} for entry in chain]


def provider_id(name: str) -> str:
    """A provider's canonical id: Hermes's aliases of one provider answer the same."""
    from hermes_cli.providers import normalize_provider

    return normalize_provider(name)


def plugins_run_in_process() -> bool:
    """Whether Hermes runs plugin code in its own process (``plugins.isolation``, the default) and not behind a
    proxy in a plugin host."""
    from hermes_cli.plugin_isolation import ISOLATION_HOST, isolation_mode

    return isolation_mode() != ISOLATION_HOST


def context_engine_class() -> type:
    """The class a plugin's compaction engine extends."""
    from agent.context_engine import ContextEngine

    return ContextEngine


def is_user_scaffolding(message: dict) -> bool:
    """Whether a ``user`` row is one Hermes wrote into the chat itself (a notice, a continuation), not a request."""
    from agent.conversation_compression_scaffolding import is_user_role_scaffolding

    return bool(is_user_role_scaffolding(message))


def redact_derived(text: str) -> str:
    """``text`` without the secrets and URL credentials in it, as Hermes redacts what it derives from a chat (its
    own compaction summaries): whatever the user's ``security.redact_secrets`` says."""
    from agent.redact import redact_derived_text

    return redact_derived_text(text)


def read_profile_config(profile_home: Path) -> dict:
    """A profile's config.yaml exactly as written: no defaults filled in (empty when it has none)."""
    from hermes_cli.config import read_user_config_raw

    return read_user_config_raw(profile_home / "config.yaml")


def write_profile_config_key(profile_home: Path, key: str, value) -> None:
    """Set one dotted key in a profile's config.yaml (None removes it): Hermes reads the file afresh and changes only that key, keeping
    its comments. A config.yaml that is a link is written through to its target."""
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

    try:
        from hermes_cli.profiles_run_elsewhere import home_runs_elsewhere
    except ModuleNotFoundError as error:
        if error.name != "hermes_cli.profiles_run_elsewhere":
            raise
        return list_profile_names()  # Hermes before remotely served profiles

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
    from agent.secret_scope import _decode_env_bytes, _parse_env_text
    from hermes_yaml import safe_load

    config = safe_load(config_bytes) or {}
    if not isinstance(config, dict):
        raise ValueError("Invalid provider configuration")
    return config, _parse_env_text(_decode_env_bytes(env_bytes))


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

    try:
        from hermes_cli.profile_provision import inherit_launch_model, mirror_launch_credentials
    except ModuleNotFoundError as error:
        if error.name != "hermes_cli.profile_provision":
            raise
        # The older split module's functions only work once bound to the gateway's globals.
        from tui_gateway.server import _inherit_launch_model as inherit_launch_model
        from tui_gateway.server import _mirror_launch_credentials

        _mirror_launch_credentials(staging, {"share_auth": True})
    else:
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
    """Tell every Desktop window of this gateway ``plugin.hermretro.<event>`` with ``payload`` (Hermes's plugin event
    bridge; delivery is per process). Nothing happens where Hermes cannot be reached: the page reads again on its own."""
    from ..system.paths import PLUGIN_ID  # here, not at import: backend.hermes hands Hermes's home over first

    try:
        from hermes_cli.plugin_events import broadcast_plugin_event

        broadcast_plugin_event(PLUGIN_ID, event, payload)
    except Exception:  # noqa: BLE001 - an event is a prompt to read again, never the outcome itself
        pass


# -- a profile's chats ---------------------------------------------------------------------------


class ChatDeleteError(Exception):
    """Hermes did not delete a chat (it refused: the chat is busy, or its store is not there)."""


def hermes_command() -> list[str]:
    """How to run Hermes's own CLI from here."""
    found = shutil.which("hermes")
    return [found] if found else [sys.executable, "-m", "hermes_cli.main"]


def chat_footprints(profile_home: Path, ids) -> dict[str, dict] | None:
    """For each session id, what deleting it reaches in the profile's store, read with Hermes's own read-only reader:
    ``{id: {"absent": True}}`` for an id not in the store, else ``{"targets": [...], "busy": bool}``: the rows
    Hermes's delete takes (``runtime.delete_footprint``: the id, its conversation's segments, its compression chain
    both ways and its delegates) and whether any of them has what Hermes's idle rule (``require_idle``) refuses: an
    admission or a worker not finished, a live turn lease or compression lock (``_guarded``). None when the store
    cannot be read. A profile with no store has no chats."""
    database = Path(profile_home) / "state.db"
    if not database.is_file():
        return {identifier: {"absent": True} for identifier in ids}
    try:
        from persistence_assembly import open_persistence_reader

        with open_persistence_reader(database) as reader:
            found = {}
            for identifier in ids:
                if reader.sessions.get(identifier) is None:
                    found[identifier] = {"absent": True}
                    continue
                targets = [str(target) for target in reader.runtime.delete_footprint(identifier, None).targets]
                busy = any(reader.runtime.pending_ledger_status(target) is not None for target in targets)
                found[identifier] = {"targets": targets, "busy": busy}
        present = [footprint for footprint in found.values() if not footprint.get("absent")]
        guarded = _guarded(database, {target for footprint in present for target in footprint["targets"]})
        for footprint in present:
            footprint["busy"] = footprint["busy"] or bool(guarded & set(footprint["targets"]))
        return found
    except Exception:  # noqa: BLE001 - a store that cannot be read makes every chat busy for the caller
        return None


def _guarded(database: Path, targets: set[str]) -> set[str]:
    """Which of ``targets`` a live turn lease (keyed by its conversation's lineage root, which a delete's targets hold)
    or compression lock holds: rows not yet expired, as ``require_idle`` reads them. Hermes's reader has no read of a
    lease without its holder, so the two tables are read here, read-only; a row whose holder died counts until it
    expires. Raises ``sqlite3.Error`` when they cannot be read."""
    if not targets:
        return set()
    marks = ",".join("?" * len(targets))
    with contextlib.closing(sqlite3.connect(f"{database.as_uri()}?mode=ro", uri=True)) as connection:
        now = time.time()
        leased = connection.execute(
            f"SELECT conversation_id FROM session_turn_leases WHERE conversation_id IN ({marks}) AND expires_at > ?",
            [*targets, now],
        ).fetchall()
        locked = connection.execute(
            f"SELECT session_id FROM compression_locks WHERE session_id IN ({marks}) AND expires_at >= ?",
            [*targets, now],
        ).fetchall()
    return {row[0] for row in (*leased, *locked)}


def delete_chat(profile_home: Path, session_id: str) -> None:
    """Delete one exact chat with Hermes's own ``hermes sessions delete <id> --yes`` in its profile (as the factory
    reset does): its transcript, its conversation's segments and its delegates, under Hermes's own refusal of a
    busy chat. Raises ``ChatDeleteError`` when Hermes did not."""
    try:
        done = subprocess.run(
            [*hermes_command(), "sessions", "delete", session_id, "--yes"],
            env={**os.environ, "HERMES_HOME": str(profile_home)},
            stdin=subprocess.DEVNULL,
            capture_output=True,
            text=True,
            timeout=180,
        )
    except (OSError, subprocess.TimeoutExpired) as error:
        raise ChatDeleteError(f"Hermes could not be run ({type(error).__name__}).") from error
    if done.returncode != 0:
        tail = " ".join((done.stderr or done.stdout or "").strip().splitlines()[-2:])
        raise ChatDeleteError(tail or f"hermes sessions delete answered {done.returncode}.")


# -- the gateway's own interface (finite_chat.py drives a chat over it) ---------------------------------------------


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
        except Exception as error:  # noqa: BLE001 - a transport's own errors (WebSocket) are not importable here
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
