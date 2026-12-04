"""The studio profile's turn limit (backend/setup/studio_settings.py ``refresh_turn_limit``, run when the plugin
registers in the hermretro profile): the limit an earlier release seeded is removed, never another.

Run alone: python -m unittest tests.backend.setup.test_turn_limit
"""

import json
import unittest

from backend.setup import studio_profile as sp, studio_settings
from tests.support import fake_profile_config, isolated_home


class TurnLimit(unittest.TestCase):
    def setUp(self):
        self.profile = isolated_home(self).base / "profiles" / sp.STUDIO_PROFILE
        self.profile.mkdir(parents=True)
        self.written = fake_profile_config(self)

    def config(self):
        return json.loads((self.profile / "config.yaml").read_text())

    def refreshed(self, config) -> bool:
        (self.profile / "config.yaml").write_text(json.dumps(config))
        return studio_settings.refresh_turn_limit(self.profile)

    def test_the_seeded_limit_is_removed_and_nothing_else(self):
        self.assertTrue(self.refreshed({"agent": {"max_turns": 1000, "disabled_toolsets": ["tts"]}, "model": "x"}))
        self.assertEqual(self.config(), {"agent": {"disabled_toolsets": ["tts"]}, "model": "x"})
        self.assertEqual(self.written, [("agent.max_turns", None)])
        self.assertFalse(studio_settings.refresh_turn_limit(self.profile))

    def test_any_other_limit_or_none_is_kept(self):
        for config in (
            {},
            {"agent": None},
            {"agent": {}},
            {"agent": {"max_turns": 47}},
            {"agent": {"max_turns": "1000"}},
            {"agent": {"max_turns": True}},
            {"max_turns": 1000},
            {"agent": {"max_turns": 1000}, "agent.max_turns": 5},  # Hermes's writer would remove the literal key
        ):
            with self.subTest(config=config):
                self.assertFalse(self.refreshed(config))
                self.assertEqual(self.config(), config)
        self.assertEqual(self.written, [])

    def test_a_linked_config_is_never_written(self):
        elsewhere = self.profile.parent / "other.yaml"
        elsewhere.write_text('{"agent": {"max_turns": 1000}}')
        (self.profile / "config.yaml").symlink_to(elsewhere)
        self.assertFalse(studio_settings.refresh_turn_limit(self.profile))
        self.assertEqual(json.loads(elsewhere.read_text()), {"agent": {"max_turns": 1000}})


if __name__ == "__main__":
    unittest.main()
