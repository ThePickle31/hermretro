from __future__ import annotations

from pathlib import Path

from . import workflow

# Not resolved: the same path the plugin was loaded from (a linked install keeps its link).
SKILL_FOLDERS = (Path(__file__).parents[2] / "skills",)
SECTIONS = (("hermretro.guide", workflow.SYSTEM_PROMPT_SECTION, {"position": "after_memory", "max_chars": 2000}),)
