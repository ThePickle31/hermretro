from __future__ import annotations

from pathlib import Path

from . import workflow

# Not resolved: the same path the plugin was loaded from (a linked install keeps its link).
SKILL_FOLDERS = (Path(__file__).parents[2] / "skills",)
SECTIONS = (("hermretro.guide", workflow.SYSTEM_PROMPT_SECTION, {"position": "after_memory", "max_chars": 2000}),)

# Hermes indexes the description passed at registration. Keep it in the fingerprinted backend so a linked
# checkout changing only a label still signals a reload. The registration test checks every entry page.
SKILL_DESCRIPTIONS = {
    "c-game-development": "Build and edit C games using GBDK and gbdk.json.",
    "deployment": "Discover, capture, stream and flash a Chromatic.",
    "game-development": "Build and edit GB Studio games. Find HermRetro tools.",
    "game-planning": "Plan games, review stages and define acceptance tests.",
    "hermretro-game-uploading": "Export locally or publish a game to GitHub.",
    "pixel-art": "Create sprites, backgrounds, animations and covers.",
    "rom-debugging": "Playtest ROMs, debug failures and verify game completion.",
    "setup": "Install or repair compiler and emulator dependencies.",
}
