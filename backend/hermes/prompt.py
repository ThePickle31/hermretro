from __future__ import annotations

import json
from pathlib import Path

from . import workflow

# Not resolved: the same path the plugin was loaded from (a linked install keeps its link).
SKILL_FOLDERS = (Path(__file__).parents[2] / "skills",)
SECTIONS = (("hermretro.guide", workflow.SYSTEM_PROMPT_SECTION, {"position": "after_memory", "max_chars": 2000}),)


def skill_description(path: Path) -> str:
    """Hermes indexes what register_skill receives. Our front matter uses a single JSON string per description."""
    with path.open(encoding="utf-8") as page:
        for number, line in enumerate(page):
            if number and line.strip() == "---":
                break
            if line.startswith("description: "):
                return json.loads(line.removeprefix("description: "))
    raise ValueError(f"Missing skill description in {path}")
