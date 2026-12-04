"""First-run consent, profile publication, verification and broker replay across Desktop windows."""

import json
import shutil
from concurrent.futures import ThreadPoolExecutor
from types import SimpleNamespace
from unittest import mock

from backend.setup import first_run, first_run_profile, first_run_store as store, studio_profile
from backend.system import paths
from tests.backend.broker.test_install_recovery import bare_broker
from tests.backend.setup.studio_fixture import StudioFixture
from tests.support import throwaway_deps


class FirstRun(StudioFixture):
    def setUp(self):
        super().setUp()
        self.enterContext(throwaway_deps(self.base))
        self.enterContext(mock.patch.object(studio_profile, "studio_dir", return_value=self.target))
        self.doctor = mock.Mock(side_effect=AssertionError("unexpected engine probe"))
        self.ensure = mock.Mock(side_effect=AssertionError("unexpected broker start"))
        self.ctx = SimpleNamespace(profile_name="work")
        self.rpc = first_run.handler(self.ctx, self.doctor, self.ensure)

    def begin(self):
        return self.rpc({"action": "begin", "snapshot": self.rpc({})["snapshot"]})

    def test_status_has_no_side_effects_and_begin_is_replayable(self):
        opened = self.rpc({})
        self.assertEqual(opened["state"], "welcome")
        self.assertGreater(opened["manifest"]["bytes"], 0)
        self.assertFalse(paths.hermretro_home().exists())
        self.assertFalse(self.target.exists())
        with ThreadPoolExecutor(4) as pool:
            replies = list(pool.map(lambda _: self.begin(), range(4)))
        self.assertEqual(len({item["session"] for item in replies}), 1)
        self.assertEqual(replies[0]["state"], "installing")
        self.assertEqual(self.rpc({})["operation"], replies[0]["operation"])
        self.assertFalse(self.target.exists())
        self.doctor.assert_not_called()
        self.ensure.assert_not_called()

    def test_unreadable_record_or_foreign_profile_cannot_begin_or_verify(self):
        self.created("An unrelated profile")
        self.ctx.profile_name = "hermretro"
        self.assertEqual(self.rpc({})["state"], "conflict")
        self.assertFalse(self.begin()["ok"])
        self.assertFalse(self.rpc({"action": "verify"})["ok"])
        paths.hermretro_home().mkdir(exist_ok=True)
        (paths.hermretro_home() / "first-run.json").write_text("{")
        self.assertEqual(self.rpc({})["code"], "STATE_UNAVAILABLE")

    def test_new_profile_skips_inheritance_and_can_complete_after_route_and_probe(self):
        start = self.begin()
        with (
            mock.patch.object(
                studio_profile.hermes_api,
                "prepare_profile",
                side_effect=lambda target, *, inherit_providers, **kwargs: (
                    self.prepare_profile(target, **kwargs) if inherit_providers is False else self.fail()
                ),
            ) as prepare,
            mock.patch.object(studio_profile.provider_sync, "sync", side_effect=AssertionError("implicit sync")),
        ):
            first_run_profile.create(self.home, self.target, start["session"], run=self.run_command)
            first_run_profile.create(self.home, self.target, start["session"], run=self.run_command)
            self.assertEqual(prepare.call_count, 1)
            self.finish()  # Build and update repair honor the profile's provider policy too.
        self.assertEqual(self.rpc({})["state"], "installing")
        args = {"session": start["session"], "snapshot": self.rpc({})["snapshot"]}
        self.assertEqual(self.rpc({"action": "verify", **args})["code"], "STUDIO_REQUIRED")
        self.assertTrue(self.rpc({"action": "skip_providers", **args})["ok"])
        self.enable_verification()
        self.assertEqual(self.rpc({"action": "verify", **args})["state"], "ready")
        self.assertEqual(self.rpc({})["state"], "ready")
        paths.setup_root().rename(self.base / "old-tools")
        self.assertEqual(self.rpc({})["state"], "repair")
        self.assertTrue(store.read()["completed"])

    def enable_verification(self):
        paths.setup_root().mkdir(parents=True, exist_ok=True)
        self.ctx.profile_name = "hermretro"
        self.rpc = first_run.handler(self.ctx, self.doctor, self.ensure)
        self.doctor.side_effect = None
        self.doctor.return_value = {
            "ok": True,
            "ready": {"play": True, "projectBuild": True},
            "setup_root": str(paths.setup_root()),
            "components": [
                {"id": name, "probe": "pass", "status": "ready"}
                for name in ("node", "runtime", "cli", "gbdk", "python", "pyboy", "pillow")
            ],
        }

    def test_legacy_installs_require_probe_and_a_replacement_profile_is_detected(self):
        self.finish(create=True)
        marker = self.target / studio_profile.MARKER
        data = json.loads(marker.read_text())
        data.pop("incarnation")
        marker.write_text(json.dumps(data))
        self.assertEqual(self.rpc({})["state"], "verify")
        self.enable_verification()
        verify = {"action": "verify", "snapshot": self.rpc({})["snapshot"]}
        self.doctor.return_value["components"][-1]["probe"] = "fail"
        self.assertEqual(self.rpc(verify)["state"], "repair")
        self.assertIsNone(store.read())
        self.doctor.return_value["components"][-1]["probe"] = "pass"
        self.assertEqual(self.rpc(verify)["state"], "ready")
        original = self.base / "archived"
        self.target.rename(original)
        shutil.copytree(original, self.target, symlinks=True)
        self.assertNotEqual(self.rpc({})["state"], "ready")

    def test_deletion_fences_delayed_profile_and_broker_requests(self):
        start = self.begin()
        deleted = studio_profile.hermes_api.profile_tombstone(self.target)
        deleted.parent.mkdir(parents=True)
        deleted.touch()
        with self.assertRaises(store.FirstRunError):
            with store.admission(start["session"], start["operation"]):
                self.fail("stale admission")
        self.assertFalse(self.rpc({"action": "profile", "session": start["session"]})["ok"])
        self.assertFalse(self.target.exists())

    def test_lost_worker_reply_attaches_only_to_the_accepted_operation(self):
        start = self.begin()
        broker = bare_broker(None)
        request = {"op": "first_run_install", "session": start["session"], "operation": start["operation"]}
        with mock.patch("backend.broker.install.threading.Thread.start") as launch:
            running = broker.control(request)["install"]
            self.assertEqual(running["run_id"], start["operation"])
            broker.install["state"] = "done"
            self.assertEqual(broker.control(request)["install"]["state"], "done")
            launch.assert_called_once()

    def test_failed_probe_invalidates_health_but_preserves_completion(self):
        self.finish(create=True)
        self.enable_verification()
        verify = {"action": "verify", "snapshot": self.rpc({})["snapshot"]}
        first = self.rpc(verify)
        self.assertEqual(first["state"], "ready")
        verify["session"] = first["session"]
        self.doctor.return_value["components"][-1]["probe"] = "fail"
        self.assertEqual(self.rpc(verify)["state"], "repair")
        self.assertEqual(self.rpc({})["state"], "repair")
        self.assertTrue(store.read()["completed"])

    def test_external_install_cannot_be_claimed_or_retried_by_onboarding(self):
        from backend.broker.lane import Denied

        start = self.begin()
        broker = bare_broker(None)
        broker.install = {"state": "running", "run_id": "external"}
        with self.assertRaises(Denied) as refused:
            broker.control({"op": "first_run_install", "session": start["session"], "operation": start["operation"]})
        self.assertEqual(refused.exception.code, "OPERATION_IN_PROGRESS")
        self.assertFalse(store.read()["admitted"])
        self.assertEqual(broker.install["run_id"], "external")

    def test_restart_after_durable_admission_before_worker_requires_explicit_retry(self):
        start = self.begin()
        with store.admission(start["session"], start["operation"]) as claim:
            claim["admitted"] = True
            store.save(claim)
        broker = bare_broker(None, generation="after-restart")
        request = {"op": "first_run_install", "session": start["session"], "operation": start["operation"]}
        with mock.patch("backend.broker.install.threading.Thread.start") as launch:
            self.assertEqual(broker.control(request)["install"]["state"], "interrupted")
            launch.assert_not_called()
            retried = broker.control({**request, "retry": True})
            self.assertNotEqual(retried["operation"], start["operation"])
            self.assertEqual(retried["operation"], self.rpc({})["operation"])
            launch.assert_called_once()
