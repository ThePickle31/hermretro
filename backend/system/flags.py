"""Which feature flags are on. page/app/flags.js lists them and says how to add, show and ship one."""

import os
import re
from collections.abc import Callable

from . import paths

ENV = "HERMRETRO_FLAGS"
SETTING_PREFIX = "flag_"


def config_schema(manifest: str) -> dict[str, dict[str, str]]:
    """Read line by line, not with a YAML library (the broker runs on the standard library alone), so it must be a
    block of ``  name:`` keys, each with ``    property: value`` lines: any other form raises instead of being misread."""
    found = re.search(r"^config_schema:(.*)$", manifest, re.MULTILINE)
    if not found:
        return {}
    if re.sub(r"#.*", "", found[1]).strip():
        raise ValueError("plugin.yaml config_schema must be a block of `  name:` keys, not written on one line")
    entries: dict[str, dict[str, str]] = {}
    entry = None
    for line in manifest[found.end() :].splitlines()[1:]:
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if not line[0].isspace():
            break
        if re.match(r"  \S", line):
            key = re.fullmatch(r"  (\w+):(?:[ \t]+#.*|[ \t]*)", line)
            if not key:
                raise ValueError(f"plugin.yaml config_schema: {line.strip()!r} is not a plain `  name:` key")
            entry = entries.setdefault(key[1], {})
        elif entry is None:
            raise ValueError(f"plugin.yaml config_schema: {line.strip()!r} is not under a `  name:` key")
        # A comment starts after a space, as in YAML: `bool#x` is one value, not `bool`.
        elif prop := re.fullmatch(r"    (\w+):[ \t]*(.*?)(?:[ \t]+#.*|[ \t]*)", line):
            entry[prop[1]] = prop[2]
        # anything else is the continuation of a value (a folded description)
    return entries


def switches(manifest: str) -> frozenset[str]:
    return frozenset(
        key.removeprefix(SETTING_PREFIX) for key in config_schema(manifest) if key.startswith(SETTING_PREFIX)
    )


SWITCHES = switches((paths.PLUGIN_ROOT / "plugin.yaml").read_text(encoding="utf-8"))


def from_environment() -> set[str]:
    return {name.strip() for name in os.environ.get(ENV, "").split(",") if name.strip()}


def enabled(get_config: Callable) -> list[str]:
    """``get_config``: Hermes's plugin-settings getter, handed in because this layer never imports Hermes."""
    switched = {name for name in SWITCHES if get_config(f"{SETTING_PREFIX}{name}", False)}
    return sorted(from_environment() | switched)
