"""Runs only in Hermes's own Python: the providers, models and writers are Hermes's."""

import importlib.util
import os
import unittest
from unittest import mock

from backend.hermes import api
from tests.support import isolated_home


@unittest.skipUnless(importlib.util.find_spec("hermes_cli"), "this Python is not Hermes's")
class ImageApi(unittest.TestCase):
    def setUp(self):
        root = isolated_home(self).base / "hermes"
        self.enterContext(mock.patch.dict(os.environ, {"HERMES_HOME": str(root)}))
        self.home = root / "profiles" / "hermretro"
        self.home.mkdir(parents=True)
        (self.home / "config.yaml").write_text("model:\n  provider: openrouter\n")

    def status(self, provider):
        return next(row for row in api.image_options(self.home)["providers"] if row["id"] == provider)["status"]

    def test_a_provider_is_ready_once_the_profile_has_its_key_and_the_choice_is_what_hermes_reads(self):
        before = api.image_options(self.home)
        self.assertEqual(before["selected"], {"provider": None, "model": None})
        self.assertLessEqual({"nous", "fal", "openai", "openai-codex"}, {row["id"] for row in before["providers"]})
        self.assertEqual(self.status("fal"), "needs_key")
        self.assertFalse([row["label"] for row in before["providers"] if row["label"].endswith("(image)")])
        self.assertEqual(self.status("nous"), "needs_sign_in")
        self.assertEqual(api.image_key_names(self.home, "fal"), ["FAL_KEY"])
        with self.assertRaises(ValueError):
            api.select_image(self.home, "fal", api.image_models(self.home, "fal")["default"])
        api.set_profile_env(self.home, "FAL_KEY", "not-a-real-key")
        self.assertEqual(self.status("fal"), "ready")
        catalog = api.image_models(self.home, "fal")
        model = catalog["models"][-1]
        self.assertIn(catalog["default"], [entry["id"] for entry in catalog["models"]])
        self.assertTrue(model["label"])
        api.select_image(self.home, "fal", model["id"])
        self.assertEqual(api.image_options(self.home)["selected"], {"provider": "fal", "model": model["id"]})
        self.assertEqual(api.read_profile_config(self.home)["model"], {"provider": "openrouter"})
        for provider, name in (("fal", "no-such-model"), ("no-such-provider", model["id"])):
            with self.assertRaises(ValueError):
                api.select_image(self.home, provider, name)
        self.assertNotIn("FAL_KEY", os.environ)

    def test_a_provider_that_takes_a_sign_in_or_a_key_names_the_key(self):
        self.assertEqual(self.status("xai"), "needs_sign_in")
        self.assertEqual(api.image_key_names(self.home, "xai"), ["XAI_API_KEY"])
        self.assertEqual(api.image_key_names(self.home, "openai-codex"), [])
        api.set_profile_env(self.home, "XAI_API_KEY", "not-a-real-key")
        self.assertEqual(self.status("xai"), "ready")
