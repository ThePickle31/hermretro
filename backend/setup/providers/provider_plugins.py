"""Explicitly share one already enabled Hermes provider plugin with the studio."""

from __future__ import annotations

import hashlib
import re

from ...hermes import api
from ...toolchain import first_run_store as store
from ..profile import studio_profile

NAME = re.compile(r"[a-zA-Z0-9][a-zA-Z0-9_.-]{0,127}")


def installed(home, cfg):
    plugins = cfg.get("plugins") or {}
    enabled = set(plugins.get("enabled") or [])
    disabled = set(plugins.get("disabled") or [])
    root = home / "plugins"
    result = {}
    for parent in (root, root / "model-providers"):
        if not parent.is_dir() or parent.is_symlink():
            continue
        for folder in parent.iterdir():
            if not NAME.fullmatch(folder.name) or not folder.is_dir():
                continue
            for filename in ("plugin.yaml", "plugin.yml"):
                manifest = folder / filename
                if not manifest.is_file() or manifest.is_symlink() or manifest.stat().st_size > 65536:
                    continue
                raw = manifest.read_bytes()
                if b"model-provider" not in raw:
                    continue
                data = api.provider_manifest(raw)
                name = data.get("name", folder.name)
                if not isinstance(name, str) or not NAME.fullmatch(name) or data.get("kind") != "model-provider":
                    continue
                aliases = {name, folder.name, f"model-providers/{folder.name}"}
                if aliases & disabled:
                    continue
                providers = api.registered_plugin_providers(home, folder)
                if providers is None:
                    providers = {name, folder.name} if aliases & enabled else set()
                identity = (name, str(folder.resolve()), hashlib.sha256(raw).hexdigest())
                for key in providers:
                    if key in result and result[key] != (folder, identity):
                        result[key] = None
                    else:
                        result[key] = (folder, identity)
                break
    return result


def enable(target, row, profiles):
    if row.kind != "plugin" or not row.plugin:
        raise store.FirstRunError("PROVIDERS_CHANGED", "Refresh the provider list.")
    source = api.profile_dir(row.source)
    plugins = installed(source, api.read_profile_config(source))
    match = plugins.get(row.provider)
    if not match or match[1] != row.plugin:
        raise store.FirstRunError("PROVIDERS_CHANGED", "The provider plugin changed.")
    folder, (name, _, _) = match
    base = target / "plugins"
    if base.is_symlink():
        raise store.FirstRunError("IMPORT_CONFLICT", "Review the studio plugins in Hermes.")
    destination = base / folder.name
    if folder.parent != source / "plugins":
        if (base / "model-providers").is_symlink():
            raise store.FirstRunError("IMPORT_CONFLICT", "Review the studio plugins in Hermes.")
        destination = base / "model-providers" / folder.name
    for parent in (base, base / "model-providers"):
        for alias in {name, folder.name}:
            existing = parent / alias
            if (existing.exists() or existing.is_symlink()) and existing.resolve() != folder.resolve():
                raise store.FirstRunError("IMPORT_CONFLICT", "A different provider plugin is installed.")
    run = studio_profile.commands_in_profile(studio_profile.studio_dir().parent, profiles, studio_profile.run_hermes)
    try:
        studio_profile._link(folder, destination)
        run(target, "plugins", "enable", name)
    except studio_profile.StudioProfileError:
        raise store.FirstRunError("PLUGIN_UNAVAILABLE", "Check the provider plugin in Hermes.") from None
