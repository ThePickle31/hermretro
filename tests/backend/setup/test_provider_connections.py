import json
from unittest.mock import patch

from backend.hermes import api
from backend.setup.profile import studio_profile
from backend.toolchain import first_run_store as store
from tests.backend.setup.studio_fixture import read_profile_env
from tests.backend.setup.test_provider_import import ProviderImportFixture


class Connections(ProviderImportFixture):
    def setUp(self):
        super().setUp()
        self.owners = self.enterContext(patch.object(api, "registered_plugin_providers", return_value=None))
        self.enterContext(
            patch.object(
                api,
                "provider_manifest",
                side_effect=lambda raw: dict(line.split(": ", 1) for line in raw.decode().splitlines()),
            )
        )

    def scan(self):
        result = self.action("discover_providers", connections=True)
        self.assertTrue(result["ok"], result)
        return result

    def sources(self):
        return {row["provider"]: row["sources"] for row in self.scan()["providers"]}

    def connect(self, source, **kwargs):
        return self.action("import_providers", stage=True, sources=[source["id"]], **kwargs)

    def test_two_accounts_import_only_the_one_chosen(self):
        self.write_env(self.home, "FIRST_API_KEY", "fixture-one")
        self.write_env(self.home, "FIRST_API_KEY_2", "fixture-two")
        a, b = self.sources()["first"]
        self.assertNotEqual(a["id"], b["id"])
        self.assertNotIn("fixture", json.dumps([a, b]))
        self.assertTrue(self.connect(b)["ok"])
        self.assertTrue(self.connect(b)["ok"])
        self.assertEqual(read_profile_env(self.target), {"FIRST_API_KEY": "fixture-two"})
        self.assertEqual(self.rpc({})["provider_decision"], "pending")
        self.assertEqual(self.connect(a)["code"], "IMPORT_CONFLICT")
        self.assertEqual(
            self.action("skip_providers", snapshot=self.rpc({})["snapshot"])["provider_decision"], "imported"
        )
        self.assertEqual(read_profile_env(self.target), {"FIRST_API_KEY": "fixture-two"})
        self.assertNotIn("fixture", json.dumps(store.read()["connections"]))

    def test_one_broken_profile_does_not_hide_another(self):
        (self.home / "auth.json").write_text("invalid")
        self.write_env(self.root, "FIRST_API_KEY", "sample")
        result = self.scan()
        self.assertEqual(result["skipped_profiles"], ["work"])
        self.assertEqual(result["providers"][0]["label"], "First")

    def test_shared_account_committed_without_transferring_signin(self):
        (self.root / "auth.json").write_text(
            json.dumps(
                {
                    "credential_pool": {
                        "openai-codex": [
                            {"auth_type": "oauth", "access_token": "fixture-one"},
                            {"auth_type": "oauth", "access_token": "fixture-two"},
                        ]
                    }
                }
            )
        )
        (source,) = self.sources()["openai-codex"]
        self.assertEqual(source["account"], "Hermes account pool")
        self.assertTrue(self.connect(source)["ok"])
        self.assertFalse((self.target / "auth.json").exists())
        self.visit = self.open_providers()
        self.assertEqual(self.scan()["connections"][0]["provider"], "openai-codex")
        self.assertTrue(self.action("finish_providers")["ok"])
        self.assertTrue(self.action("finish_providers")["ok"])
        self.assertEqual(self.rpc({})["provider_ids"], ["openai-codex"])

    def test_model_revision_and_live_only_model(self):
        self.write_env(self.home, "SECOND_TOKEN", "fixture")
        self.assertTrue(self.connect(self.sources()["second"][0])["ok"])
        default = {"provider": "second", "model": "org/live-only", "revision": self.scan()["model_revision"]}
        api.write_profile_config_key(self.target, "model", {"provider": "other", "default": "new"})
        self.assertEqual(self.action("finish_providers", default_model=default)["code"], "IMPORT_CONFLICT")
        default["revision"] = self.scan()["model_revision"]
        self.assertTrue(self.action("finish_providers", default_model=default)["ok"])
        self.assertEqual(self.read_config(self.target)["model"], {"provider": "second", "default": "org/live-only"})
        self.assertTrue(self.action("finish_providers", default_model=default)["ok"])
        self.assertEqual(self.action("finish_providers")["code"], "PROVIDERS_REOPENED")

    def test_disabled_custom_route_and_keyless_local(self):
        (self.home / "config.yaml").write_text(
            json.dumps(
                {
                    "providers": {
                        "off": {"enabled": False, "base_url": "https://example.invalid", "api_key": "fixture"},
                        "local": {"base_url": "http://127.0.0.1:8000/v1", "models": ["local-v2"]},
                    }
                }
            )
        )
        result = self.sources()
        self.assertNotIn("custom:off", result)
        (source,) = result["custom:local"]
        self.assertEqual(source["kind"], "local")
        self.assertTrue(self.connect(source)["ok"])
        self.assertEqual(self.read_config(self.target)["providers"]["local"]["models"], ["local-v2"])
        self.assertFalse((self.target / ".env").exists())

    def test_named_oauth_requires_hermes(self):
        (self.home / "auth.json").write_text(
            json.dumps({"providers": {"openai-codex": {"tokens": {"access_token": "fixture"}}}})
        )
        (source,) = self.sources()["openai-codex"]
        self.assertEqual(source["kind"], "native")
        self.assertEqual(self.connect(source)["code"], "NATIVE_SIGN_IN")

    def test_plugin_enable_only_after_confirmation(self):
        folder = self.home / "plugins" / "first"
        folder.mkdir()
        (folder / "plugin.yaml").write_text("kind: model-provider\nname: first\n")
        (self.home / "config.yaml").write_text(json.dumps({"plugins": {"enabled": ["first"]}}))
        regular = api.inference_providers.side_effect
        with patch.object(
            api, "inference_providers", side_effect=lambda home: {} if home == self.target else regular(home)
        ):
            (source,) = self.sources()["first"]
            self.assertEqual(source["kind"], "plugin")
            self.assertEqual(self.connect(source)["code"], "PLUGIN_REQUIRED")
            destination = self.target / "plugins" / "first"
            self.assertFalse(destination.exists())
            with patch.object(studio_profile, "run_hermes") as run:
                result = self.action("enable_provider_plugin", sources=[source["id"]])
                self.assertTrue(result["ok"], result)
                run.assert_called_once_with(self.target, "plugins", "enable", "first")
            self.assertEqual(destination.resolve(), folder)
        self.assertEqual(self.connect(source)["code"], "PROVIDERS_CHANGED")

    def test_activation_preserves_source_identity_but_reusing_an_account_label_does_not(self):
        folder = self.home / "plugins" / "first"
        folder.mkdir()
        (folder / "plugin.yaml").write_text("kind: model-provider\nname: first\n")
        self.owners.side_effect = lambda home, path: {"first"} if path == folder else set()
        self.write_env(self.home, "FIRST_API_KEY", "fixture-one")
        self.write_env(self.home, "FIRST_API_KEY_2", "fixture-two")
        self.write_env(self.home, "FIRST_API_KEY_3", "fixture-three")
        regular = api.inference_providers.side_effect
        with patch.object(
            api, "inference_providers", side_effect=lambda home: {} if home == self.target else regular(home)
        ):
            original = self.sources()["first"][1]
        activated = self.sources()["first"][1]
        self.assertEqual(original["kind"], "plugin")
        self.assertNotEqual(original["id"], activated["id"])
        self.assertEqual(original["plugin_source"], activated["plugin_source"])
        self.write_env(self.home, "FIRST_API_KEY", None)
        replacement = self.sources()["first"][1]
        self.assertEqual(replacement["account"], original["account"])
        self.assertNotEqual(replacement["plugin_source"], original["plugin_source"])
        self.assertNotIn("fixture", json.dumps(replacement))
        self.assertEqual(self.connect(activated)["code"], "PROVIDERS_CHANGED")
        self.assertEqual(read_profile_env(self.target), {})

    def test_external_login_is_never_shared_from_the_default_profile(self):
        self.registry["openai-codex"].auth_type = "external_process"
        (self.root / "auth.json").write_text(json.dumps({"providers": {"openai-codex": {"access_token": "fixture"}}}))
        (source,) = self.sources()["openai-codex"]
        self.assertEqual((source["kind"], source["method"]), ("native", "external_process"))
        self.assertEqual(self.connect(source)["code"], "NATIVE_SIGN_IN")
        self.assertFalse((self.target / "auth.json").exists())

    def test_hermes_registration_handles_multiple_providers_in_one_nested_plugin(self):
        folder = self.home / "plugins" / "model-providers" / "package"
        folder.mkdir(parents=True)
        (folder / "plugin.yaml").write_text("kind: model-provider\nname: company-models\n")
        self.owners.side_effect = lambda home, path: {"first", "second"} if path == folder else set()
        regular = api.inference_providers.side_effect
        with patch.object(
            api, "inference_providers", side_effect=lambda home: {} if home == self.target else regular(home)
        ):
            providers = self.sources()
            self.assertEqual(set(providers), {"first", "second"})
            self.assertEqual(providers["second"][0]["plugin"], "company-models")
            (self.home / "config.yaml").write_text(json.dumps({"plugins": {"disabled": ["company-models"]}}))
            self.assertFalse(self.sources())

    def test_existing_connection_survives_an_unrelated_import_and_context_suffix(self):
        self.write_env(self.target, "FIRST_API_KEY", "studio")
        self.write_env(self.home, "SECOND_TOKEN", "fixture")
        providers = self.sources()
        current = providers["first"][0]
        self.assertEqual(current["kind"], "existing")
        self.assertTrue(self.connect(providers["second"][0], profile="work")["ok"])
        self.assertTrue(self.connect(current, studio_provider="first", profile="hermretro")["ok"])
        self.assertEqual(read_profile_env(self.target), {"FIRST_API_KEY": "studio", "SECOND_TOKEN": "fixture"})
        default = {"provider": "first", "model": "test-model[1m]", "revision": self.scan()["model_revision"]}
        self.assertTrue(self.action("finish_providers", default_model=default)["ok"])
        self.assertEqual(self.read_config(self.target)["model"]["default"], "test-model[1m]")

    def test_default_config_error_does_not_block_healthy_key_but_unreadable_pool_does(self):
        self.write_env(self.home, "FIRST_API_KEY", "fixture")
        (self.root / "config.yaml").write_text("broken")
        self.assertEqual(self.scan()["skipped_profiles"], ["default"])
        choice = self.sources()["first"][0]
        (self.root / "auth.json").write_text("broken")
        self.assertFalse(self.connect(choice, profile="work")["ok"])
        self.assertFalse((self.target / ".env").exists())
        (self.root / "auth.json").write_text("{}")
        self.assertTrue(self.connect(choice, profile="work")["ok"])

    def test_finish_receipt_is_scoped_to_the_exact_visit_and_choice(self):
        self.write_env(self.home, "FIRST_API_KEY", "fixture")
        self.assertTrue(self.connect(self.sources()["first"][0])["ok"])
        self.assertIsNone(self.rpc({})["provider_finish"])
        for _attempt in range(2):
            self.assertTrue(self.action("finish_providers", preference_id="pref-a")["ok"])
        self.assertEqual(self.rpc({})["provider_finish"], {"visit": self.visit, "id": "pref-a"})
        self.assertEqual(self.action("finish_providers", preference_id="pref-b")["code"], "PROVIDERS_REOPENED")
        self.assertEqual(self.rpc({})["provider_finish"]["id"], "pref-a")

    def test_openrouter_sign_in_receipt_manages_the_resulting_browser_key(self):
        from types import SimpleNamespace

        self.registry["openrouter"] = SimpleNamespace(
            name="OpenRouter",
            id="openrouter",
            auth_type="api_key",
            api_key_env_vars=("OPENROUTER_API_KEY",),
            base_url_env_var="OPENROUTER_BASE_URL",
            inference_base_url="https://openrouter.ai/api/v1",
        )
        (self.home / "auth.json").write_text(json.dumps({"providers": {"openrouter": {"access_token": "fixture"}}}))
        source = self.sources()["openrouter"][0]["id"]
        with patch("backend.setup.providers.provider_signin.login", return_value="browser-fixture"):
            self.assertTrue(self.action("provider_sign_in", stage=True, sources=[source], source=source)["ok"])
        self.assertEqual(self.scan()["connections"][0]["method"], "browser_key")
