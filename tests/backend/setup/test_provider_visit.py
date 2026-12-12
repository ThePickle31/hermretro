import contextlib
import json
from types import SimpleNamespace
from unittest import mock

from backend.setup import first_run, maintenance
from backend.setup.profile import studio_profile
from backend.toolchain import first_run_store as store
from backend.system import paths
from tests.backend.setup.studio_fixture import read_profile_env
from tests.backend.setup.test_first_run import FirstRunFixture
from tests.backend.setup.test_provider_import import ProviderImportFixture


class CompletedStudio(FirstRunFixture):
    def setUp(self):
        super().setUp()
        self.finish(create=True)
        self.enable_verification()
        state = self.rpc({"action": "verify", "snapshot": self.rpc({})["snapshot"]})
        self.args = {"session": state["session"], "snapshot": state["snapshot"]}

    def act(self, action, **params):
        return self.rpc({"action": action, **self.args, **params})

    def visit(self):
        return self.act("manage_providers")["visit"]

    def decide(self, decision):
        self.act("skip_providers", visit=self.visit())
        with store.locked():
            store.save({**store.read(), "provider_decision": decision})

    def test_an_open_visit_keeps_the_finished_step_and_blocks_nothing(self):
        self.visit()
        self.assertEqual(store.read()["provider_decision"], "pending")
        self.assertEqual(self.rpc({})["provider_decision"], "legacy")
        self.assertEqual(self.act("verify")["state"], "ready")

    def test_rescans_preserve_the_last_preference_receipt_but_do_not_reopen_the_visit(self):
        visit = self.visit()
        self.assertTrue(self.act("finish_providers", visit=visit, preference_id="pref-a")["ok"])
        self.assertEqual(self.rpc({})["provider_finish"]["visit"], visit)
        for _ in range(2):
            opened = self.act("manage_providers")
            self.assertEqual(opened["provider_finish"], {"visit": visit, "id": "pref-a"})
            self.assertNotEqual(opened["visit"], visit)
        self.assertEqual(
            self.act("finish_providers", visit=visit, preference_id="pref-a")["code"], "PROVIDERS_REOPENED"
        )
        self.assertTrue(self.act("finish_providers", visit=opened["visit"])["ok"])
        self.assertIsNone(self.rpc({})["provider_finish"])

    def test_leaving_restores_the_finished_step(self):
        self.decide("imported")
        self.act("skip_providers", visit=self.visit())
        record = store.read()
        self.assertEqual(record["provider_decision"], "imported")
        self.assertNotIn("provider_visit", record)
        self.assertNotIn("provider_before", record)

    def test_reopening_refuses_the_old_visit_and_keeps_the_new_one(self):
        old = self.visit()
        new = self.visit()
        self.assertNotEqual(old, new)
        self.assertEqual(self.act("skip_providers", visit=old)["code"], "PROVIDERS_REOPENED")
        self.assertEqual(self.act("skip_providers")["code"], "PROVIDERS_REOPENED")
        self.assertEqual(store.read()["provider_visit"], new)
        self.assertTrue(self.act("skip_providers", visit=new)["ok"])
        self.assertEqual(store.read()["provider_decision"], "legacy")
        self.assertEqual(self.act("skip_providers", visit=new)["code"], "PROVIDERS_REOPENED")

    def update(self):
        origin = self.base / "owner"
        (origin / "plugins").mkdir(parents=True)
        (origin / "plugins" / paths.PLUGIN_ID).symlink_to(paths.PLUGIN_ROOT)
        args = {**self.args, "revision": "fixture-version"}
        with (
            mock.patch.object(studio_profile, "installed_in", return_value={"profile": "work", "linked": False}),
            mock.patch.object(maintenance.api, "profile_dir", return_value=origin),
            mock.patch.object(maintenance, "broker_stopped", side_effect=lambda: contextlib.nullcontext(None)),
            mock.patch.object(maintenance.api, "update_studio_plugin", return_value="updated"),
        ):
            return maintenance.update(self.target, first_run._profile(self.target), args)["result"]

    def test_an_open_visit_holds_no_maintenance(self):
        self.visit()
        self.assertEqual(self.update(), "updated")

    def test_a_settings_visit_left_by_the_last_release_reads_as_skipped(self):
        self.decide("pending")
        self.assertEqual(self.rpc({})["provider_decision"], "skipped")
        self.assertEqual(self.update(), "updated")
        self.assertEqual(self.act("verify")["state"], "ready")
        self.visit()
        self.assertEqual(store.read()["provider_before"], "skipped")


class FirstRunVisit(FirstRunFixture):
    def test_a_first_run_visit_has_no_step_to_restore(self):
        start = self.create_selected_studio()
        args = {"session": start["session"], "snapshot": self.rpc({})["snapshot"]}
        self.assertEqual(self.rpc({"action": "skip_providers", **args})["code"], "PROVIDERS_REOPENED")
        self.assertEqual(self.rpc({})["provider_decision"], "pending")
        visit = self.rpc({"action": "manage_providers", **args})["visit"]
        self.assertEqual(self.rpc({})["provider_decision"], "pending")
        self.assertNotIn("provider_before", store.read())
        self.assertTrue(self.rpc({"action": "skip_providers", "visit": visit, **args})["ok"])
        self.assertEqual(self.rpc({})["provider_decision"], "skipped")
        self.assertEqual(self.rpc({"action": "manage_providers", **args})["code"], "SETUP_CHANGED")


class VisitImport(ProviderImportFixture):
    def openrouter(self):
        self.registry["openrouter"] = SimpleNamespace(
            name="OpenRouter",
            id="openrouter",
            auth_type="api_key",
            api_key_env_vars=("OPENROUTER_API_KEY",),
            base_url_env_var="OPENROUTER_BASE_URL",
            inference_base_url="https://openrouter.ai/api/v1",
        )
        (self.home / "auth.json").write_text(json.dumps({"providers": {"openrouter": {"access_token": "login"}}}))

    def sources(self):
        return {row["provider"]: row["sources"][0]["id"] for row in self.action("discover_providers")["providers"]}

    def test_provider_calls_need_the_current_visit(self):
        self.write_env(self.home, "FIRST_API_KEY", "first")
        choice = self.sources()["first"]
        old, self.visit = self.visit, self.open_providers()
        for action in ("discover_providers", "import_providers"):
            self.assertEqual(self.action(action, visit=old, sources=[choice])["code"], "PROVIDERS_REOPENED")
        self.assertEqual(read_profile_env(self.target), {})

    def test_only_the_visit_that_imported_has_its_import_acknowledged(self):
        self.write_env(self.home, "FIRST_API_KEY", "first")
        args = {"sources": [self.sources()["first"]]}
        old, self.visit = self.visit, self.open_providers()
        for _ in range(2):
            self.assertEqual(self.action("import_providers", **args)["provider_decision"], "imported")
        self.assertEqual(self.action("import_providers", visit=old, **args)["code"], "PROVIDERS_REOPENED")
        self.assertEqual(self.action("discover_providers")["code"], "PROVIDERS_REOPENED")

    def test_an_import_ends_its_visit(self):
        self.write_env(self.home, "FIRST_API_KEY", "first")
        self.assertTrue(self.action("import_providers", sources=[self.sources()["first"]])["ok"])
        self.assertNotIn("provider_visit", store.read())
        snapshot = self.rpc({})["snapshot"]
        self.assertEqual(self.action("skip_providers", snapshot=snapshot)["code"], "PROVIDERS_REOPENED")
        self.assertEqual(store.read()["provider_decision"], "imported")

    def test_a_browser_result_after_reopening_is_refused_and_the_new_visit_imports(self):
        self.openrouter()
        self.write_env(self.home, "FIRST_API_KEY", "first")
        choice = self.sources()["openrouter"]

        def sign_in(_provider):
            self.reopened = self.open_providers()
            return "old-browser-key"

        with mock.patch("backend.setup.providers.provider_signin.login", side_effect=sign_in):
            answer = self.action("provider_sign_in", sources=[choice], source=choice)
        self.assertEqual(answer["code"], "PROVIDERS_REOPENED")
        self.assertEqual(read_profile_env(self.target), {})
        self.visit = self.reopened
        self.assertEqual(
            self.action("import_providers", sources=[self.sources()["first"]])["provider_decision"], "imported"
        )
        self.assertEqual(read_profile_env(self.target), {"FIRST_API_KEY": "first"})
