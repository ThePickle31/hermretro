"""What the plugin sets in the studio profile's config, and whether each is still the plugin's to set.

The profile's marker records what setup gave it. A setting the profile still has as given follows each release (when
the plugin registers in the profile, and on repair); one changed in the profile since is the user's and stays.
"""

from __future__ import annotations

import json
import os
from collections.abc import Callable
from pathlib import Path

from ..hermes import api as hermes_api
from ..system import paths

MARKER = Path("plugin-data") / paths.PLUGIN_ID / "studio-profile.json"
# Toolsets the studio profile does without. Everything else keeps Hermes's defaults. code_execution: one-shot chats
# refuse execute_code (nobody is there to approve it) and the chromatic_* tools refuse calls from inside it, so helper
# code runs from a script file in the game's scratch/ folder. memory: a chat is about its one game, and nothing it
# learns is carried into the next (MEMORY_OFF keeps saved notes out of the prompt too).
DISABLED_TOOLSETS = ("tts", "connections", "computer_use", "cronjob", "code_execution", "memory")
# The profile's marker records the disabled_toolsets the plugin gave it; one from before it did stands for these.
# A profile that still has exactly that list gets this release's when the plugin registers in it
# (refresh_disabled_toolsets) or it is repaired; any other list, or none, is the user's.
OLDER_DISABLED_TOOLSETS = frozenset({frozenset({"tts", "connections", "computer_use", "cronjob"})})
# Studio chats grow fast (builds, emulator steps, frames): Hermes compacts them by this many tokens of context at the
# latest (compression.threshold_tokens is a cap: its ratio or the summarizer's window can come first). Set where the
# profile has none or one an earlier release set (OLDER_COMPACT_AT): when it is made or repaired, and when the plugin
# registers in it (refresh_compaction_cap). Any other value, null included (the ratio alone decides), is the user's.
COMPACT_AT_TOKENS = 300_000
OLDER_COMPACT_AT = frozenset({200_000})
# The plugin sets no agent.max_turns: Hermes then has no turn limit, and a whole game is built in one turn. Earlier
# releases seeded one (OLDER_TURN_LIMITS) when they made the profile; a profile that has exactly that loses it whenever
# the plugin registers in it (refresh_turn_limit). Any other limit is the user's.
OLDER_TURN_LIMITS = frozenset({1000})
# Hermes loads a profile's saved notes (MEMORY.md, USER.md) into every chat whatever its toolsets: these keep them out.
# Each is set to false where the profile's raw config does not have it: when it is made or repaired, and when the
# plugin registers in it (refresh_memory). A value the user sets, true included, is theirs.
MEMORY_OFF = ("memory.memory_enabled", "memory.user_profile_enabled")


def read_marker(profile_home: Path) -> dict | None:
    try:
        marker = json.loads((profile_home / MARKER).read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return None
    return marker if isinstance(marker, dict) else None


def compaction_cap_due(compression) -> bool:
    """Whether a profile's raw ``compression`` section gets ``COMPACT_AT_TOKENS``: it has no ``threshold_tokens`` (an
    explicit null is kept) or one an earlier release set."""
    if compression is None:
        return True
    if not isinstance(compression, dict):
        return False
    if "threshold_tokens" not in compression:
        return True
    cap = compression["threshold_tokens"]
    return isinstance(cap, int) and not isinstance(cap, bool) and cap in OLDER_COMPACT_AT


def refresh_compaction_cap(profile_home: Path) -> bool:
    """Set the compaction cap in the studio profile's config where ``compaction_cap_due``, so the profile gets each
    release's cap however the plugin was updated, as ``studio_profile.refresh_soul`` does the SOUL. Answers whether it
    was written."""
    return _update_config(
        profile_home,
        lambda config: (
            {"compression.threshold_tokens": COMPACT_AT_TOKENS} if compaction_cap_due(config.get("compression")) else {}
        ),
    )


def _toolset_names(value) -> frozenset[str] | None:
    """A raw ``agent.disabled_toolsets`` as a set of names: Hermes keeps a list or, from ``config set``, its JSON."""
    if isinstance(value, str):
        try:
            value = json.loads(value)
        except ValueError:
            return None
    if not isinstance(value, list) or not all(isinstance(name, str) for name in value):
        return None
    return frozenset(value)


def _disabled_toolsets(config: dict) -> frozenset[str] | None:
    agent = config.get("agent")
    return _toolset_names(agent.get("disabled_toolsets")) if isinstance(agent, dict) else None


def _given_toolsets(marker: dict) -> frozenset[frozenset[str]]:
    """The lists the plugin gave a profile with this marker: the one it records, or an earlier release's."""
    given = _toolset_names(marker.get("disabled_toolsets"))
    return OLDER_DISABLED_TOOLSETS if given is None else frozenset({given})


def toolsets_are_the_plugins(config: dict, marker: dict | None) -> bool:
    """Whether a profile's disabled toolsets are still the plugin's to set: it was never finished (no marker), or it
    has exactly the list the plugin gave it. Any other list, or none, is the user's: this release's too, where the
    marker records another."""
    return marker is None or _disabled_toolsets(config) in _given_toolsets(marker)


def refresh_disabled_toolsets(profile_home: Path) -> bool:
    """Put ``DISABLED_TOOLSETS`` in place of the list the plugin gave the profile before, as ``refresh_compaction_cap``
    does the cap, at most once: the marker records the list given (by creation, repair or this), so a list the user
    sets afterwards stays theirs, an earlier release's included. Answers whether it was written."""
    marker = read_marker(profile_home)
    if marker is None:
        return False
    givens = _given_toolsets(marker)
    if givens == {frozenset(DISABLED_TOOLSETS)}:
        return False
    if not _update_config(
        profile_home,
        lambda config: (
            {"agent.disabled_toolsets": list(DISABLED_TOOLSETS)} if _disabled_toolsets(config) in givens else {}
        ),
    ):
        return False
    paths.write_json_atomic(
        profile_home / MARKER, {**marker, "disabled_toolsets": list(DISABLED_TOOLSETS)}, indent=None
    )
    return True


def turn_limit_due(config: dict) -> bool:
    """Whether a profile's raw config has the turn limit an earlier release seeded, where Hermes's writer removes it:
    under ``agent``, with no literal ``agent.max_turns`` key beside it (the writer would take that one instead)."""
    agent = config.get("agent")
    limit = agent.get("max_turns") if isinstance(agent, dict) else None
    seeded = isinstance(limit, int) and not isinstance(limit, bool) and limit in OLDER_TURN_LIMITS
    return seeded and "agent.max_turns" not in config


def refresh_turn_limit(profile_home: Path) -> bool:
    """Remove the turn limit an earlier release seeded from the studio profile's config, as ``refresh_compaction_cap``
    replaces the cap. Answers whether it was removed."""
    return _update_config(profile_home, lambda config: {"agent.max_turns": None} if turn_limit_due(config) else {})


def memory_keys_due(config: dict) -> tuple[str, ...]:
    """The ``MEMORY_OFF`` keys a profile's raw config does not have: not under ``memory`` (no section, or a null one)
    nor as a literal dotted key. A ``memory`` that is something else is the user's."""
    memory = config.get("memory")
    if memory is not None and not isinstance(memory, dict):
        return ()
    return tuple(key for key in MEMORY_OFF if key not in config and key.split(".")[1] not in (memory or {}))


def refresh_memory(profile_home: Path) -> bool:
    """Turn Hermes's saved notes off in the studio profile where ``memory_keys_due``, as ``refresh_compaction_cap``
    sets the cap. Answers whether they were written."""
    return _update_config(profile_home, lambda config: dict.fromkeys(memory_keys_due(config), False))


def cwd_is_the_plugins(config: dict, marker: dict | None, workspace: Path) -> bool:
    """Whether a profile's ``terminal.cwd`` is still the plugin's to set to ``workspace``: the profile was never
    finished (no marker), the value is one Hermes does not accept (none, or not absolute), or it is exactly the
    workspace the plugin gave: the marker's ``workspace`` (another path once the Hermes home moved), or this one for a
    marker from before it was recorded. Any other absolute folder is the user's, there or not (a drive that is not
    plugged in)."""
    terminal = config.get("terminal")
    cwd = terminal.get("cwd") if isinstance(terminal, dict) else None
    if marker is None or not isinstance(cwd, str) or not os.path.isabs(cwd):
        return True
    return cwd == marker.get("workspace", str(workspace))


def _update_config(profile_home: Path, due: Callable[[dict], dict]) -> bool:
    """Set the dotted keys ``due`` answers for the config as written in the profile's config.yaml (a value of None
    removes its key; an empty answer writes nothing). Never through a link (Hermes would write its target, maybe
    another profile's config) nor over a change made meanwhile: Hermes has no lock on the file, so it is read again
    just before the write and, if it changed, left for the next time."""
    read = hermes_api.read_profile_config(profile_home)
    values = due(read)
    if not values:
        return False
    if hermes_api.read_profile_config(profile_home) != read or (profile_home / "config.yaml").is_symlink():
        return False
    for key, value in values.items():
        hermes_api.write_profile_config_key(profile_home, key, value)
    return True
