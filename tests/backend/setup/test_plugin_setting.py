import json
import os
import unittest
from types import SimpleNamespace
from unittest import mock

from backend.hermes import api as hermes_api
from backend.setup import plugin_settings
from backend.setup import rpcs as setup_rpcs
from backend.setup import studio_profile, studio_providers
from backend.system import paths
from tests.support import fake_profile_config, isolated_home

KEY = "plugins.entries.hermretro.settings."


class PluginSetting(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.profile = self.home.base / "profile"
        self.written = fake_profile_config(self)
        self.enterContext(mock.patch.object(studio_providers, "sync_soon"))
        self.enterContext(mock.patch.object(studio_profile, "describe", return_value={}))

    def ctx(self, profile="hermretro"):
        def get_config(key, default=None):
            config = hermes_api.read_profile_config(self.profile)
            return (
                config.get("plugins", {})
                .get("entries", {})
                .get(paths.PLUGIN_ID, {})
                .get("settings", {})
                .get(key, default)
            )

        return SimpleNamespace(profile_name=profile, get_config=get_config)

    def set(self, params, profile="hermretro"):
        return setup_rpcs.rpc_plugin_setting(self.ctx(profile))(params)

    def test_every_bool_in_the_config_schema_is_a_setting_with_its_default(self):
        self.assertEqual(
            plugin_settings.DEFAULTS,
            {
                "auto_update": True,
                "hardware_enabled": False,
                "live_player": True,
                "image_generation": True,
                "flag_benchmark": False,
            },
        )

    def test_a_setting_is_written_through_hermes_and_answered_at_once(self):
        answer = self.set({"key": "live_player", "value": False})
        self.assertEqual(self.written, [(f"{KEY}live_player", False)])
        self.assertEqual(answer, {"ok": True, "settings": {**plugin_settings.DEFAULTS, "live_player": False}})
        self.assertEqual(
            json.loads((self.profile / "config.yaml").read_text())["plugins"]["entries"]["hermretro"],
            {"settings": {"live_player": False}},
        )

    def test_the_status_reads_every_setting(self):
        self.set({"key": "hardware_enabled", "value": True})
        self.set({"key": "flag_benchmark", "value": True})
        status = setup_rpcs.rpc_status(self.ctx())({"sync": False})
        self.assertEqual(
            {key: status[key] for key in plugin_settings.DEFAULTS},
            {**plugin_settings.DEFAULTS, "hardware_enabled": True, "flag_benchmark": True},
        )
        self.assertIn("benchmark", status["flags"])

    def test_another_key_is_refused(self):
        for key in ("claude_config_dir", "flags", "", None, ["live_player"], "plugins.entries.other.settings.x"):
            with self.subTest(key=key):
                self.assertEqual(self.set({"key": key, "value": True})["code"], "UNKNOWN_SETTING")
        self.assertEqual(self.written, [])

    def test_a_value_that_is_not_true_or_false_is_refused(self):
        for value in (1, 0, "true", None, [], {}):
            with self.subTest(value=value):
                self.assertEqual(self.set({"key": "auto_update", "value": value})["code"], "BAD_VALUE")
        self.assertEqual(self.written, [])

    def test_only_the_studio_profile_changes_them(self):
        self.enterContext(mock.patch.dict(os.environ, {"HERMRETRO_EVERY_PROFILE": ""}))
        self.assertEqual(self.set({"key": "hardware_enabled", "value": True}, profile="default")["code"], "NOT_STUDIO")
        self.assertEqual(self.set(["hardware_enabled", True])["code"], "UNKNOWN_SETTING")
        self.assertEqual(self.written, [])

    def test_a_write_hermes_refuses_is_an_answer(self):
        refused = mock.patch.object(hermes_api, "write_profile_config_key", side_effect=PermissionError("managed"))
        with refused, self.assertLogs(level="ERROR"):
            answer = self.set({"key": "auto_update", "value": False})
        self.assertEqual(answer, {"ok": False, "error": "PermissionError: managed"})


if __name__ == "__main__":
    unittest.main()
