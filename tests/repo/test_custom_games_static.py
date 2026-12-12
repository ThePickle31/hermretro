"""Custom games changes what a new game's own context says and nothing the agent reads in every chat: the system prompt
section and the studio profile's SOUL.md are static text, built and written without reading a flag."""

import ast
import os
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.hermes import workflow
from tests.backend.hermes.test_registration import Recorder, load_plugin, plugin_module, plugin_storage
from tests.support import isolated_home

ROOT = Path(__file__).resolve().parents[2]
STATIC = ("backend/hermes/workflow.py", "backend/hermes/prompt.py", "backend/setup/profile/studio_profile.py")


class SwitchedOn(Recorder):
    def get_config(self, key, default=None):
        return True if key.startswith("flag_") else default


def imported(rel: str) -> set[str]:
    names = set()
    for node in ast.walk(ast.parse((ROOT / rel).read_text(encoding="utf-8"))):
        if isinstance(node, ast.ImportFrom):
            names.update(alias.name for alias in node.names)
            names.add(node.module or "")
        elif isinstance(node, ast.Import):
            names.update(alias.name for alias in node.names)
    return names


class StaticInstructions(unittest.TestCase):
    def setUp(self):
        isolated_home(self)

    def test_the_section_and_the_soul_are_built_without_a_flag(self):
        for rel in STATIC:
            with self.subTest(rel):
                self.assertFalse({"flags", "system.flags"} & imported(rel), f"{rel} reads a flag")
        self.assertIsInstance(workflow.SYSTEM_PROMPT_SECTION, str)

    def test_the_section_registered_is_the_same_with_custom_games_on_and_off(self):
        plugin = load_plugin()
        sections = []
        for ctx, flags in ((Recorder("hermretro"), ""), (SwitchedOn("hermretro"), "custom_games")):
            with (
                tempfile.TemporaryDirectory() as home,
                plugin_storage(plugin, Path(home)),
                mock.patch.object(
                    plugin_module(plugin, "backend.setup.profile.studio_profile").hermes_api, "write_profile_config_key"
                ),
                mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": flags}),
            ):
                plugin.register(ctx)
            sections.append(ctx.given["section"])
        self.assertEqual(sections[0], sections[1])
        self.assertEqual(sections[0][0][1][0], workflow.SYSTEM_PROMPT_SECTION)


if __name__ == "__main__":
    unittest.main()
