import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.hermes import host as hermes_host
from backend.hermes import workflow
from backend.library import hooks as library_hooks
from tests.support import make_c_game, make_project


class CGameContext(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.base = Path(tmp.name)

    def context(self, root):
        registry = mock.Mock()
        registry.binding_for.return_value = ("game", {"title": "Dot Run", "projectRoot": str(root)})
        with (
            mock.patch.object(hermes_host, "_registry", return_value=registry),
            mock.patch.object(hermes_host, "_profile_identity", return_value="p"),
        ):
            return library_hooks.build_context(session_id="s", is_first_turn=False)["context"]

    def test_a_c_games_chat_hears_the_rules_for_c(self):
        context = self.context(make_c_game(self.base))
        self.assertIn(workflow.C_GAME_RULES, context)
        self.assertNotIn(workflow.GAME_RULES, context)
        self.assertNotIn(".gbsres", context)

    def test_a_gb_studio_game_or_a_game_gone_from_its_folder_hears_the_rules_it_always_did(self):
        for root in (make_project(self.base), self.base / "gone"):
            with self.subTest(root.name):
                context = self.context(root)
                self.assertIn(workflow.GAME_RULES, context)
                self.assertNotIn(workflow.C_GAME_RULES, context)

    def test_the_rules_for_c_keep_the_game_in_its_folder_and_its_build_tool(self):
        for rule in (
            "src/",
            "gbdk.json",
            "build it with chromatic_rom_build",
            "Never open another game's project",
            "never write under build/",
            "other programs",
            "hermretro:c-game-development",
            workflow.GAME_RULES_END,
        ):
            self.assertIn(rule, workflow.C_GAME_RULES)
        for rules in (workflow.C_FILES, workflow.GB_STUDIO_FILES):
            self.assertNotIn(rules, workflow.SYSTEM_PROMPT_SECTION)
        self.assertIn(workflow.GAME_RULES_END, workflow.SYSTEM_PROMPT_SECTION)


if __name__ == "__main__":
    unittest.main()
