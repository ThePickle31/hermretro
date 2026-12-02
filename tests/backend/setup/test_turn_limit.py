"""The studio profile's turn limit (backend/setup/studio_settings.py ``refresh_turn_limit``, run when the plugin
registers in the hermretro profile): the limit an earlier release seeded is removed once, never the user's own.

Run alone: python -m unittest tests.backend.setup.test_turn_limit
"""

import json
import unittest

from backend.setup import studio_profile as sp, studio_settings
from tests.support import fake_profile_config, isolated_home

SEEDED = {"made_by": "hermretro", "version": "0.0.4"}


class TurnLimit(unittest.TestCase):
    def setUp(self):
        self.profile = isolated_home(self).base / "profiles" / sp.STUDIO_PROFILE
        self.marker = self.profile / sp.MARKER
        self.marker.parent.mkdir(parents=True)
        self.written = fake_profile_config(self)

    def config(self):
        return json.loads((self.profile / "config.yaml").read_text())

    def refreshed(self, config, marker=SEEDED) -> bool:
        (self.profile / "config.yaml").write_text(json.dumps(config))
        self.marker.unlink(missing_ok=True)
        if marker is not None:
            self.marker.write_text(json.dumps(marker))
        return studio_settings.refresh_turn_limit(self.profile)

    def test_the_seeded_limit_is_removed_and_nothing_else(self):
        self.assertTrue(self.refreshed({"agent": {"max_turns": 1000, "disabled_toolsets": ["tts"]}, "model": "x"}))
        self.assertEqual(self.config(), {"agent": {"disabled_toolsets": ["tts"]}, "model": "x"})
        self.assertEqual(self.written, [("agent.max_turns", None)])
        self.assertEqual(json.loads(self.marker.read_text()), {**SEEDED, "turn_limit": "unlimited"})

    def test_it_happens_once_so_the_same_limit_set_afterwards_stays(self):
        self.assertTrue(self.refreshed({"agent": {"max_turns": 1000}}))
        (self.profile / "config.yaml").write_text('{"agent": {"max_turns": 1000}}')
        self.assertFalse(studio_settings.refresh_turn_limit(self.profile))
        self.assertEqual(self.config(), {"agent": {"max_turns": 1000}})

    def test_the_users_own_limit_or_none_is_kept_and_recorded(self):
        for config in (
            {},
            {"agent": None},
            {"agent": {}},
            {"agent": {"max_turns": 47}},
            {"agent": {"max_turns": "1000"}},
        ):
            with self.subTest(config=config):
                self.assertFalse(self.refreshed(config))
                self.assertEqual(self.config(), config)
                self.assertEqual(json.loads(self.marker.read_text())["turn_limit"], "unlimited")
        self.assertEqual(self.written, [])

    def test_a_profile_setup_never_finished_or_already_cleared_is_left(self):
        for marker in (None, {**SEEDED, "turn_limit": "unlimited"}):
            with self.subTest(marker=marker):
                self.assertFalse(self.refreshed({"agent": {"max_turns": 1000}}, marker))
                self.assertEqual(self.config(), {"agent": {"max_turns": 1000}})
        self.assertEqual(self.written, [])

    def test_a_linked_config_is_never_written_and_is_tried_again(self):
        elsewhere = self.profile.parent / "other.yaml"
        elsewhere.write_text('{"agent": {"max_turns": 1000}}')
        (self.profile / "config.yaml").symlink_to(elsewhere)
        self.marker.write_text(json.dumps(SEEDED))
        self.assertFalse(studio_settings.refresh_turn_limit(self.profile))
        self.assertEqual(json.loads(elsewhere.read_text()), {"agent": {"max_turns": 1000}})
        self.assertEqual(json.loads(self.marker.read_text()), SEEDED)


if __name__ == "__main__":
    unittest.main()
