"""The studio profile without Hermes's memory (backend/setup/studio_settings.py ``refresh_memory``, run when the plugin
registers in the hermretro profile): saved notes are turned off where the profile's raw config does not say, never
over the user's own value. The memory toolset itself is in ``DISABLED_TOOLSETS`` (test_disabled_toolsets).

Run alone: python -m unittest tests.backend.setup.test_memory_off
"""

import json
import unittest

from backend.setup import studio_profile as sp, studio_settings
from tests.support import fake_profile_config, isolated_home

OFF = {"memory_enabled": False, "user_profile_enabled": False}


class MemoryOff(unittest.TestCase):
    def setUp(self):
        self.profile = isolated_home(self).base / "profiles" / sp.STUDIO_PROFILE
        self.profile.mkdir(parents=True)
        self.written = fake_profile_config(self)

    def read(self):
        return json.loads((self.profile / "config.yaml").read_text())

    def refreshed(self, config) -> bool:
        (self.profile / "config.yaml").write_text(json.dumps(config))
        return studio_settings.refresh_memory(self.profile)

    def test_the_memory_toolset_is_off(self):
        self.assertIn("memory", sp.DISABLED_TOOLSETS)

    def test_settings_the_profile_does_not_have_are_turned_off(self):
        for config, expected in (
            ({}, {"memory": OFF}),
            ({"memory": None}, {"memory": OFF}),
            (
                {"model": {"provider": "x"}, "memory": {"memory_char_limit": 2200}},
                {"model": {"provider": "x"}, "memory": {"memory_char_limit": 2200, **OFF}},
            ),
        ):
            with self.subTest(config=config):
                self.assertTrue(self.refreshed(config))
                self.assertEqual(self.read(), expected)
                self.assertFalse(studio_settings.refresh_memory(self.profile), "once set, nothing more to write")
        self.assertEqual({key for key, _value in self.written}, set(studio_settings.MEMORY_OFF), "only these keys")

    def test_the_users_own_values_are_kept(self):
        self.assertTrue(self.refreshed({"memory": {"memory_enabled": True}}))
        self.assertEqual(self.read(), {"memory": {"memory_enabled": True, "user_profile_enabled": False}})
        self.written.clear()
        for config in (
            {"memory": {"memory_enabled": True, "user_profile_enabled": True}},
            {"memory": {"memory_enabled": None, "user_profile_enabled": False}},
            {"memory.memory_enabled": True, "memory.user_profile_enabled": True},
            {"memory": "off"},
        ):
            with self.subTest(config=config):
                self.assertFalse(self.refreshed(config))
        self.assertEqual(self.written, [], "nothing of the user's is rewritten")


if __name__ == "__main__":
    unittest.main()
