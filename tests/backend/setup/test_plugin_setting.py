import os
import unittest
from unittest import mock

from backend.setup import plugin_settings
from backend.setup import rpcs as setup_rpcs
from backend.setup.profile import studio_profile
from backend.setup.providers import studio_providers
from tests.support import isolated_home


class Context:
    def __init__(self, profile="hermretro", refusal=None):
        self.profile_name, self.refusal, self.settings, self.written = profile, refusal, {}, []

    def get_config(self, key, default=None):
        return self.settings.get(key, default)

    def set_config(self, key, value):
        if self.refusal:
            raise self.refusal
        self.written.append((key, value))
        self.settings[key] = value


class PluginSetting(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        self.enterContext(mock.patch.object(studio_providers, "sync_soon"))
        self.enterContext(mock.patch.object(studio_profile, "describe", return_value={}))
        self.ctx = Context()

    def set(self, params, ctx=None):
        return setup_rpcs.rpc_plugin_setting(ctx or self.ctx)(params)

    def test_every_bool_in_the_config_schema_is_a_setting_with_its_default(self):
        self.assertEqual(
            plugin_settings.DEFAULTS,
            {
                "auto_update": True,
                "hardware_enabled": False,
                "live_player": True,
                "image_generation": True,
                "flag_benchmark": False,
                "flag_custom_games": False,
            },
        )

    def test_a_setting_is_written_through_hermes_and_answered_at_once(self):
        answer = self.set({"key": "live_player", "value": False})
        self.assertEqual(self.ctx.written, [("live_player", False)])
        self.assertEqual(answer, {"ok": True, "settings": {**plugin_settings.DEFAULTS, "live_player": False}})

    def test_the_status_reads_every_setting(self):
        self.set({"key": "hardware_enabled", "value": True})
        self.set({"key": "flag_benchmark", "value": True})
        status = setup_rpcs.rpc_status(self.ctx)({"sync": False})
        self.assertEqual(
            {key: status[key] for key in plugin_settings.DEFAULTS},
            {**plugin_settings.DEFAULTS, "hardware_enabled": True, "flag_benchmark": True},
        )
        self.assertIn("benchmark", status["flags"])

    def test_custom_games_is_switched_on_and_off_here(self):
        self.enterContext(mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": ""}))
        for value in (True, False):
            with self.subTest(value=value):
                answer = self.set({"key": "flag_custom_games", "value": value})
                self.assertEqual(answer["settings"]["flag_custom_games"], value)
                status = setup_rpcs.rpc_status(self.ctx)({"sync": False})
                self.assertEqual("custom_games" in status["flags"], value)
        self.assertEqual(self.ctx.written, [("flag_custom_games", True), ("flag_custom_games", False)])

    def test_another_key_is_refused(self):
        for key in ("claude_config_dir", "flags", "", None, ["live_player"], "plugins.entries.other.settings.x"):
            with self.subTest(key=key):
                self.assertEqual(self.set({"key": key, "value": True})["code"], "UNKNOWN_SETTING")
        self.assertEqual(self.ctx.written, [])

    def test_a_value_that_is_not_true_or_false_is_refused(self):
        for value in (1, 0, "true", None, [], {}):
            with self.subTest(value=value):
                self.assertEqual(self.set({"key": "auto_update", "value": value})["code"], "BAD_VALUE")
        self.assertEqual(self.ctx.written, [])

    def test_only_the_studio_profile_changes_them_even_with_every_profile_on(self):
        self.enterContext(mock.patch.dict(os.environ, {"HERMRETRO_EVERY_PROFILE": "1"}))
        other = Context("default")
        self.assertEqual(self.set({"key": "hardware_enabled", "value": True}, other)["code"], "NOT_STUDIO")
        self.assertEqual(self.set(["hardware_enabled", True])["code"], "UNKNOWN_SETTING")
        self.assertEqual((other.written, self.ctx.written), ([], []))

    def test_a_managed_refusal_from_hermes_is_an_answer(self):
        managed = Context(refusal=PermissionError("Plugin settings cannot be changed in a managed install"))
        self.assertEqual(
            self.set({"key": "hardware_enabled", "value": True}, managed),
            {"ok": False, "code": "MANAGED", "error": "Plugin settings cannot be changed in a managed install"},
        )
        self.assertEqual(managed.settings, {})

    def test_a_write_the_system_refuses_is_denied_with_its_message(self):
        locked = Context(refusal=PermissionError(13, "Permission denied", "/h/profiles/hermretro/.config.yaml.lock"))
        self.assertEqual(
            self.set({"key": "hardware_enabled", "value": True}, locked),
            {
                "ok": False,
                "code": "DENIED",
                "error": "[Errno 13] Permission denied: '/h/profiles/hermretro/.config.yaml.lock'",
            },
        )

    def test_the_status_names_the_flags_the_environment_turns_on_apart(self):
        self.enterContext(mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": "benchmark"}))
        self.set({"key": "flag_benchmark", "value": False})
        status = setup_rpcs.rpc_status(self.ctx)({"sync": False})
        self.assertEqual(
            (status["flag_benchmark"], status["flags"], status["env_flags"]), (False, ["benchmark"], ["benchmark"])
        )

    def test_a_saved_flag_is_not_named_as_the_environments(self):
        self.enterContext(mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": ""}))
        self.set({"key": "flag_benchmark", "value": True})
        status = setup_rpcs.rpc_status(self.ctx)({"sync": False})
        self.assertEqual((status["flag_benchmark"], status["flags"], status["env_flags"]), (True, ["benchmark"], []))

    def test_any_other_failed_write_is_an_answer(self):
        broken = Context(refusal=OSError("config.yaml does not read"))
        with self.assertLogs(level="ERROR"):
            answer = self.set({"key": "auto_update", "value": False}, broken)
        self.assertEqual(answer, {"ok": False, "error": "OSError: config.yaml does not read"})


if __name__ == "__main__":
    unittest.main()
