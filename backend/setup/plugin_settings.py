from __future__ import annotations

from ..system import flags, paths

DEFAULTS = {
    key: entry.get("default") == "true"
    for key, entry in flags.config_schema((paths.PLUGIN_ROOT / "plugin.yaml").read_text(encoding="utf-8")).items()
    if entry.get("type") == "bool"
}


def values(ctx) -> dict[str, bool]:
    return {key: bool(ctx.get_config(key, default)) for key, default in DEFAULTS.items()}
