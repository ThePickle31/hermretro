"""The studio profile's compaction engine (backend/setup/studio_settings.py ``refresh_context_engine``, run when the
plugin registers in the hermretro profile): named where the profile's raw config names none, never over one the user
named.

Run alone: python -m unittest tests.backend.setup.test_context_engine_setting
"""

import json
import unittest

from backend.setup import studio_profile as sp, studio_settings
from tests.support import fake_profile_config, isolated_home


class ContextEngineSetting(unittest.TestCase):
    def setUp(self):
        self.profile = isolated_home(self).base / "profiles" / sp.STUDIO_PROFILE
        self.profile.mkdir(parents=True)
        self.written = fake_profile_config(self)

    def refreshed(self, config) -> bool:
        (self.profile / "config.yaml").write_text(json.dumps(config))
        return studio_settings.refresh_context_engine(self.profile)

    def test_a_profile_that_names_no_engine_gets_hermretros(self):
        for config in ({}, {"context": {}}, {"context": {"other": 1}, "model": {"provider": "x"}}):
            with self.subTest(config=config):
                self.assertTrue(self.refreshed(config))
                written = json.loads((self.profile / "config.yaml").read_text())
                self.assertEqual(written.pop("context").pop("engine"), studio_settings.CONTEXT_ENGINE)
                self.assertEqual(written, {name: value for name, value in config.items() if name != "context"})
        self.assertEqual({key for key, _value in self.written}, {"context.engine"}, "only the one key")

    def test_an_engine_the_user_named_is_kept(self):
        for config in (
            {"context": {"engine": "compressor"}},
            {"context": {"engine": None}},
            {"context": {"engine": studio_settings.CONTEXT_ENGINE}},
            {"context.engine": "compressor"},
            {"context": "off"},
        ):
            with self.subTest(config=config):
                self.assertFalse(self.refreshed(config))
        self.assertEqual(self.written, [], "nothing of the user's is rewritten")


if __name__ == "__main__":
    unittest.main()
