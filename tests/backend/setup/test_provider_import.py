"""First-run provider choices use local test profiles and opaque handles."""

import json
from types import SimpleNamespace
from unittest import mock

from backend.hermes import api
from backend.setup import first_run, first_run_profile, first_run_store as store, studio_profile
from tests.backend.setup.studio_fixture import StudioFixture, read_profile_env


class ProviderImport(StudioFixture):
    def setUp(self):
        super().setUp()
        self.enterContext(mock.patch.object(studio_profile, "studio_dir", return_value=self.target))
        self.rpc = first_run.handler(SimpleNamespace(profile_name="work"), None, None)
        self.root = self.base / "personal"
        self.root.mkdir()
        self.session = self.rpc({"action": "begin", "snapshot": self.rpc({})["snapshot"]})["session"]
        with mock.patch.object(
            api,
            "prepare_profile",
            side_effect=lambda home, **kw: self.prepare_profile(home, description=kw["description"], soul=kw["soul"]),
        ):
            first_run_profile.create(self.home, self.target, self.session, run=self.run_command)
        api.write_profile_config_key(self.target, "model", None)
        homes = {"default": self.root, "work": self.home, "hermretro": self.target}
        registry = [
            (
                name,
                SimpleNamespace(
                    name=name.title(),
                    api_key_env_vars=(slot,) if slot else (),
                    base_url_env_var="",
                    inference_base_url="",
                ),
            )
            for name, slot in (("first", "FIRST_API_KEY"), ("second", "SECOND_TOKEN"), ("openai-codex", None))
        ]
        for name, function in (
            ("profile_dir", homes.__getitem__),
            ("local_profile_names", homes.keys),
            ("inference_providers", lambda: registry),
            ("static_model_ids", lambda p: ["model-1"]),
            ("checked_profile_config", api.read_profile_config),
            ("set_profile_env", self.write_env),
        ):
            self.enterContext(mock.patch.object(api, name, side_effect=function))

    @staticmethod
    def write_env(home, name, value):
        env = read_profile_env(home)
        if value is None:
            env.pop(name, None)
        else:
            env[name] = value
        (home / ".env").write_text("".join(f"{key}={val}\n" for key, val in env.items()))

    def action(self, action, **params):
        return self.rpc({"session": self.session, "action": action, **params})

    def test_only_found_grouped_and_confirmed_source_with_private_default(self):
        self.write_env(self.root, "FIRST_API_KEY", "private-personal")
        self.write_env(self.home, "FIRST_API_KEY", "private-work")
        self.write_env(self.home, "OTHER_TOKEN", "private-unselected")
        view = self.action("discover_providers")
        self.assertNotIn("private-", json.dumps(view))
        (row,) = view["providers"]
        self.assertEqual([s["profile"] for s in row["sources"]], ["default", "work"])
        choice = row["sources"][1]["id"]
        args = {"sources": [choice], "default_model": {"source": choice, "model": "model-1"}}
        self.assertFalse((self.target / ".env").exists())
        for _ in range(2):
            self.assertEqual(self.action("import_providers", **args)["provider_decision"], "imported")
        self.assertEqual(read_profile_env(self.target), {"FIRST_API_KEY": "private-work"})
        self.assertEqual(self.read_config(self.target)["model"], {"provider": "first", "default": "model-1"})
        self.assertNotIn("private-", store.record_path().read_text())

    def test_rotated_source_and_preexisting_studio_key(self):
        self.write_env(self.home, "SECOND_TOKEN", "before")

        def choice():
            return self.action("discover_providers")["providers"][0]["sources"][0]["id"]

        old = choice()
        self.write_env(self.home, "SECOND_TOKEN", "after")
        self.assertEqual(self.action("import_providers", sources=[old])["code"], "PROVIDERS_CHANGED")
        self.write_env(self.target, "SECOND_TOKEN", "studio")
        self.assertEqual(self.action("import_providers", sources=[choice()])["code"], "IMPORT_CONFLICT")
        self.assertEqual(read_profile_env(self.target)["SECOND_TOKEN"], "studio")

    def test_empty_distinct_from_unavailable(self):
        with mock.patch.object(api, "local_profile_names", side_effect=OSError()):
            self.assertEqual(self.action("discover_providers")["code"], "INVENTORY_UNAVAILABLE")
        self.assertEqual(self.action("discover_providers")["providers"], [])
        self.assertEqual(self.action("import_providers", sources=[])["provider_decision"], "empty")

    def test_named_login_requires_signin_and_shared_login_stays_in_root(self):
        grant = {"providers": {"openai-codex": {"tokens": {"access_token": "private-auth"}}}}
        for home in (self.root, self.home):
            (home / "auth.json").write_text(json.dumps(grant))
        (row,) = self.action("discover_providers")["providers"]
        shared, named = row["sources"]
        self.assertEqual([shared["kind"], named["kind"]], ["shared_oauth", "sign_in"])
        self.assertEqual(self.action("import_providers", sources=[named["id"]])["code"], "SIGN_IN_REQUIRED")
        self.assertTrue(self.action("import_providers", sources=[shared["id"]])["ok"])
        self.assertFalse((self.target / "auth.json").exists())

    def test_interrupt_and_changed_source_can_be_abandoned(self):
        self.write_env(self.home, "FIRST_API_KEY", "first")
        choice = self.action("discover_providers")["providers"][0]["sources"][0]["id"]
        args = {"sources": [choice], "default_model": {"source": choice, "model": "model-1"}}
        with mock.patch.object(api, "write_profile_config_key", side_effect=OSError()):
            self.assertFalse(self.action("import_providers", **args)["ok"])
        self.assertEqual(read_profile_env(self.target), {"FIRST_API_KEY": "first"})
        self.write_env(self.home, "FIRST_API_KEY", "changed")
        self.assertTrue(self.action("skip_providers", snapshot=self.rpc({})["snapshot"])["ok"])
        self.assertEqual(store.read()["provider_decision"], "skipped")
        self.assertEqual(read_profile_env(self.target), {})

    def test_custom_endpoint_imports_only_its_credential_and_hides_address(self):
        routes = {
            "studio": {"base_url": "https://studio.example/v1", "api_key": "private-inline", "models": ["rpg-1"]},
            "missing": {"base_url": "https://missing.example/v1", "key_env": "MISSING_API_KEY"},
        }
        (self.home / "config.yaml").write_text(json.dumps({"providers": routes}))
        (row,) = self.action("discover_providers")["providers"]
        self.assertEqual(row["provider"], "custom:studio")
        self.assertNotIn("example", json.dumps(row))
        self.assertNotIn("private-inline", json.dumps(row))
        (source,) = row["sources"]
        self.assertTrue(self.action("import_providers", sources=[source["id"]])["ok"])
        self.assertEqual(read_profile_env(self.target), {"HERMES_CUSTOM_STUDIO_API_KEY": "private-inline"})
        route = self.read_config(self.target)["providers"]["studio"]
        self.assertEqual(route["base_url"], routes["studio"]["base_url"])
        self.assertEqual(route["key_env"], "HERMES_CUSTOM_STUDIO_API_KEY")

    def test_profile_reset_while_browser_is_open_cannot_commit_a_grant(self):
        (self.home / "auth.json").write_text(
            json.dumps({"providers": {"openai-codex": {"tokens": {"access_token": "source"}}}})
        )
        (row,) = self.action("discover_providers")["providers"]
        (source,) = row["sources"]

        def replace_profile(_provider):
            self.target.rename(self.base / "original-studio")
            self.target.mkdir()
            return {"source": "manual:loopback_pkce", "auth_type": "oauth", "access_token": "new"}

        with (
            mock.patch("backend.setup.provider_signin.login", side_effect=replace_profile),
            mock.patch.object(api, "save_new_login") as save,
        ):
            self.assertFalse(self.action("provider_sign_in", source=source["id"])["ok"])
            save.assert_not_called()

    def test_skip_retains_a_local_edit_after_an_interrupted_import(self):
        self.write_env(self.home, "FIRST_API_KEY", "source")
        choice = self.action("discover_providers")["providers"][0]["sources"][0]["id"]
        args = {"sources": [choice], "default_model": {"source": choice, "model": "model-1"}}
        with mock.patch.object(api, "write_profile_config_key", side_effect=OSError()):
            self.assertFalse(self.action("import_providers", **args)["ok"])
        self.write_env(self.target, "FIRST_API_KEY", "studio-edit")
        self.assertTrue(self.action("skip_providers", snapshot=self.rpc({})["snapshot"])["ok"])
        self.assertEqual(read_profile_env(self.target)["FIRST_API_KEY"], "studio-edit")
