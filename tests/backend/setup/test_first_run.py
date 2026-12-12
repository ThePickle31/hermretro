import json
import shutil
from concurrent.futures import ThreadPoolExecutor
from types import SimpleNamespace
from unittest import mock

from backend import toolchain
from backend.broker.client import ConnectionLost
from backend.broker.lane import Denied
from backend.hermes import host
from backend.setup import first_run, rpcs
from backend.setup.profile import first_run_profile, studio_profile
from backend.toolchain import first_run_store as store
from backend.system import paths
from tests.backend.broker.test_install_recovery import bare_broker
from tests.backend.setup.studio_fixture import StudioFixture
from tests.support import FakeBrokerClient, throwaway_deps


class FirstRunFixture(StudioFixture):
    """A first-run handler on the studio fixture, answering from the installing profile."""

    def setUp(self):
        super().setUp()
        self.enterContext(throwaway_deps(self.base))
        self.enterContext(mock.patch.object(toolchain, "free_space", return_value={"enough": True}))
        self.enterContext(mock.patch.object(studio_profile, "studio_dir", return_value=self.target))
        self.doctor = mock.Mock(side_effect=AssertionError("unexpected engine probe"))
        self.ensure = mock.Mock(side_effect=AssertionError("unexpected broker start"))
        self.ctx = SimpleNamespace(profile_name="work")
        self.rpc = first_run.handler(self.ctx, self.doctor, self.ensure)

    def begin(self):
        return self.rpc({"action": "begin", "snapshot": self.rpc({})["snapshot"]})

    def create_selected_studio(self):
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
        return start

    def skip_providers(self, args):
        visit = self.rpc({"action": "manage_providers", **args})["visit"]
        return self.rpc({"action": "skip_providers", "visit": visit, **args})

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


class FirstRun(FirstRunFixture):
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

    def test_session_and_replacements_are_private(self):
        self.begin()
        path = store.record_path()
        self.assertEqual(path.parent.stat().st_mode & 0o777, 0o700)
        self.assertEqual(path.stat().st_mode & 0o777, 0o600)
        with store.locked():
            store.save(store.read())
        self.assertEqual(path.stat().st_mode & 0o777, 0o600)

    def test_unreadable_record_or_foreign_profile_cannot_begin_or_verify(self):
        self.created("An unrelated profile")
        self.ctx.profile_name = "hermretro"
        self.assertEqual(self.rpc({})["state"], "conflict")
        self.assertFalse(self.begin()["ok"])
        self.assertFalse(self.rpc({"action": "verify"})["ok"])
        with store.locked():
            store.record_path().write_text("{")
        self.assertEqual(self.rpc({})["code"], "STATE_UNAVAILABLE")

    def test_new_profile_skips_inheritance_and_can_complete_after_route_and_probe(self):
        start = self.create_selected_studio()
        self.assertEqual(self.rpc({})["state"], "installing")
        args = {"session": start["session"], "snapshot": self.rpc({})["snapshot"]}
        self.assertEqual(self.rpc({"action": "verify", **args})["code"], "STUDIO_REQUIRED")
        self.assertTrue(self.skip_providers(args)["ok"])
        self.enable_verification()
        self.assertEqual(self.rpc({"action": "verify", **args})["code"], "IMAGE_PENDING")
        self.assertTrue(self.rpc({"action": "skip_image", **args})["ok"])
        self.assertEqual(self.rpc({"action": "verify", **args})["state"], "ready")
        self.assertEqual(self.rpc({})["state"], "ready")
        paths.setup_root().rename(self.base / "old-tools")
        self.assertEqual(self.rpc({})["state"], "repair")
        self.assertTrue(store.read()["completed"])

    def test_legacy_installs_require_probe_and_a_replacement_profile_is_detected(self):
        self.finish(create=True)
        marker = self.target / studio_profile.MARKER
        data = json.loads(marker.read_text())
        data = {key: data[key] for key in ("made_by", "version", "from_profile", "at", "disabled_toolsets")}
        marker.write_text(json.dumps(data))
        self.assertEqual(self.rpc({})["state"], "verify")
        self.enable_verification()
        verify = {"action": "verify", "snapshot": self.rpc({})["snapshot"]}
        self.doctor.return_value["components"][-1]["probe"] = "fail"
        self.assertEqual(self.rpc(verify)["state"], "repair")
        self.assertEqual(self.rpc({})["state"], "repair")
        verify["session"] = store.read()["session"]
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
            broker.installer.state["state"] = "done"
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
        start = self.begin()
        broker = bare_broker(None)
        broker.installer.state = {"state": "running", "run_id": "external"}
        with self.assertRaises(Denied) as refused:
            broker.control({"op": "first_run_install", "session": start["session"], "operation": start["operation"]})
        self.assertEqual(refused.exception.code, "OPERATION_IN_PROGRESS")
        self.assertFalse(store.read()["admitted"])
        self.assertEqual(broker.installer.state["run_id"], "external")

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

    def test_first_run_uses_lexical_parent_and_can_recover_a_publication(self):
        profiles = self.target.parent
        relocated = self.base / "another-place"
        profiles.rename(relocated)
        profiles.symlink_to(relocated, target_is_directory=True)
        start = self.create_selected_studio()
        self.assertTrue(all(folder.parent == profiles for folder, _ in self.commands))
        # Simulate publication winning but the final record write being lost.
        with store.locked():
            record = store.read()
            record["profile"] = None
            store.save(record)
        self.assertEqual(self.rpc({})["state"], "recover")
        self.assertEqual(self.rpc({"action": "profile", "session": start["session"]})["state"], "installing")

    def test_old_page_can_create_a_new_studio_after_deletion(self):
        self.create_selected_studio()
        self.target.rename(self.base / "removed")
        deleted = studio_profile.hermes_api.profile_tombstone(self.target)
        deleted.parent.mkdir(exist_ok=True)
        deleted.touch()
        self.assertTrue(self.finish(create=True)["ok"])
        self.assertEqual(self.rpc({})["state"], "verify")
        self.enable_verification()
        view = self.rpc({})
        self.assertEqual(
            self.rpc({"action": "verify", "session": view["session"], "snapshot": view["snapshot"]})["state"], "ready"
        )

    def test_studio_with_its_own_installed_copy_verifies_on_that_route(self):
        self.finish(create=True)
        installed = self.target / "plugins" / paths.PLUGIN_ID
        self.assertTrue(installed.is_symlink())
        installed.unlink()
        installed.mkdir()
        (installed / "plugin.yaml").write_text("name: hermretro")
        self.enable_verification()
        args = {"action": "verify", "snapshot": self.rpc({})["snapshot"]}
        self.assertEqual(self.rpc(args)["code"], "STUDIO_REQUIRED")
        with mock.patch.object(paths, "PLUGIN_ROOT", installed):
            self.assertEqual(self.rpc(args)["state"], "ready")
        self.assertEqual(self.rpc({})["state"], "connect")

    def test_in_place_tool_change_invalidates_readiness_and_fences_old_probe(self):
        self.finish(create=True)
        self.enable_verification()
        header = paths.setup_root() / "toolchain/.local/gbdk/include/gbdk/version.h"
        header.parent.mkdir(parents=True)
        header.write_text("version one")
        verify = {"action": "verify", "snapshot": self.rpc({})["snapshot"]}
        completed = self.rpc(verify)
        self.assertEqual(completed["state"], "ready")
        header.write_text("version two")
        self.assertEqual(self.rpc({})["state"], "repair")

        def remove_during_probe(_params):
            header.unlink()
            return self.doctor.return_value

        self.doctor.side_effect = remove_during_probe
        self.assertEqual(self.rpc({**verify, "session": completed["session"]})["code"], "SETUP_CHANGED")

    def test_failed_probe_allows_explicit_repair_of_finished_installer(self):
        start = self.create_selected_studio()
        self.enable_verification()
        args = {"session": start["session"], "snapshot": self.rpc({})["snapshot"]}
        self.assertTrue(self.skip_providers(args)["ok"])
        self.assertTrue(self.rpc({"action": "skip_image", **args})["ok"])
        self.doctor.return_value["ready"]["play"] = False
        self.doctor.return_value["components"][-1]["status"] = "broken"
        self.assertEqual(self.rpc({"action": "verify", **args})["state"], "repair")
        self.assertEqual(self.rpc({})["state"], "repair")
        with store.admission(start["session"], start["operation"]) as record:
            record["admitted"] = True
            store.save(record)
        broker = bare_broker(None)
        broker.installer.state = {"state": "done", "run_id": start["operation"]}
        with mock.patch("backend.broker.install.threading.Thread.start") as launch:
            retried = broker.control(
                {"op": "first_run_install", "session": start["session"], "operation": start["operation"], "retry": True}
            )
            self.assertEqual(retried["install"]["state"], "running")
            self.assertNotEqual(retried["operation"], start["operation"])
            launch.assert_called_once()

        self.assertEqual(self.rpc({})["state"], "installing")
        new_run = {"session": start["session"], "operation": retried["operation"]}
        self.ensure.side_effect = None
        self.ensure.return_value = FakeBrokerClient(broker.control)
        self.assertEqual(self.rpc({"action": "install", **new_run})["install"]["state"], "running")
        self.assertEqual(self.verify_through_broker(broker, args)["code"], "INSTALL_IN_PROGRESS")
        broker.installer.state["state"] = "done"
        broker.installer.prepare_lock.release()  # the stubbed worker has finished
        self.assertEqual(self.rpc({"action": "install", **new_run})["install"]["state"], "done")
        with self.assertRaises(Denied) as rejected:
            broker.control({"op": "first_run_install", "retry": True, **new_run})
        self.assertEqual(rejected.exception.code, "INSTALL_UNCONFIRMED")
        self.doctor.return_value["ready"]["play"] = True
        self.doctor.return_value["components"][-1]["status"] = "ready"
        self.assertEqual(self.rpc({"action": "verify", **args})["state"], "ready")

    def test_legacy_link_repair_is_distinct_from_tool_repair(self):
        self.finish(create=True)
        plugin = self.target / "plugins" / paths.PLUGIN_ID
        self.assertTrue(plugin.is_symlink())
        plugin.unlink()
        plugin.symlink_to(self.base / "removed-installation")
        self.assertEqual(self.rpc({})["state"], "repair_profile")
        self.assertTrue(self.finish()["ok"])
        self.assertEqual(self.rpc({})["state"], "verify")

    def test_repair_from_installing_profile_requires_the_current_owned_studio(self):
        profiles = self.target.parent
        relocated = profiles.with_name("relocated")
        profiles.rename(relocated)
        profiles.symlink_to(relocated, target_is_directory=True)
        self.finish(create=True)
        view = self.rpc({})
        self.assertEqual(view["state"], "verify")
        repair = {"action": "repair_profile", "snapshot": view["snapshot"]}
        caller = profiles / "other"
        caller.mkdir()
        (caller / ".env").write_text("OPENAI_API_KEY=other-test-key\n")
        studio_env = self.target / ".env"
        studio_env.write_text("OPENAI_API_KEY=studio-test-key\n")
        marker = self.target / studio_profile.MARKER
        original_source = json.loads(marker.read_text())["from_profile"]
        with (
            mock.patch.object(studio_profile, "run_hermes", self.run_command),
            mock.patch.object(host, "data_dir", return_value=caller / "data" / "hermretro"),
            mock.patch.object(studio_profile, "link_providers", side_effect=AssertionError("unexpected link")),
            mock.patch.object(studio_profile.provider_sync, "sync", side_effect=AssertionError("unexpected sync")),
        ):
            self.commands.clear()
            self.assertEqual(self.rpc({**repair, "snapshot": "stale"})["code"], "SETUP_CHANGED")
            self.assertFalse(self.commands)
            self.assertTrue(self.rpc(repair)["ok"])
            self.assertIn(("plugins", "enable", "hermretro"), [args for _, args in self.commands])
            self.assertTrue(all(path.parent == profiles for path, _ in self.commands))
            self.assertEqual(studio_env.read_text(), "OPENAI_API_KEY=studio-test-key\n")
            self.assertEqual(json.loads(marker.read_text())["from_profile"], original_source)

    def test_toolchain_reset_before_adoption_preserves_the_explicit_pause(self):
        from backend.setup.reset import parts as reset

        self.finish(create=True)
        self.assertEqual(self.rpc({})["state"], "verify")
        self.assertIsNone(store.read())
        with throwaway_deps(paths.hermretro_home()):
            self.assertTrue(reset.clear("toolchain", self.home, [])["ok"])
            paused = self.rpc({})
            self.assertEqual(paused["state"], "repair")
            self.assertTrue(paused["repair_paused"])
            self.enable_verification()
            self.doctor.return_value["ready"]["play"] = False
            after = self.rpc({"action": "verify", "snapshot": paused["snapshot"], "session": paused["session"]})
            self.assertEqual(after["state"], "repair")
            self.assertTrue(after["repair_paused"])
            self.assertEqual(after["session"], paused["session"])

    def test_changed_tools_in_a_completed_studio_can_be_repaired_once_before_reverification(self):
        self.finish(create=True)
        self.enable_verification()
        view = self.rpc({"action": "verify", "snapshot": self.rpc({})["snapshot"]})
        paths.setup_root().rename(self.base / "removed-toolchain")
        self.assertEqual(self.rpc({})["state"], "repair")
        broker = bare_broker(None)
        self.ensure.side_effect = None
        self.ensure.return_value = FakeBrokerClient(broker.control)
        action = {"session": view["session"], "operation": view["operation"]}
        with mock.patch("backend.broker.install.threading.Thread.start") as launch:
            self.assertEqual(self.rpc({"action": "retry_install", **action})["install"]["state"], "running")
            self.assertTrue(store.read()["completed"])
            self.assertEqual(self.rpc({})["state"], "installing")
            broker.installer.state["state"] = "done"
            broker.installer.prepare_lock.release()
            self.assertEqual(self.rpc({"action": "install", **action})["install"]["state"], "done")
            with self.assertRaises(Denied):
                broker.control({"op": "first_run_install", "retry": True, **action})
            launch.assert_called_once()

    def verify_through_broker(self, broker, args):
        def request(message):
            try:
                return broker.control(message)
            except Denied as denial:
                return {"ok": False, "denied": {"code": denial.code, "message": str(denial)}}

        client = FakeBrokerClient(request)
        with mock.patch.object(host, "ensure_broker", return_value=client):
            return rpcs.rpc_first_run(self.ctx)({"action": "verify", **args})

    def test_verification_waits_for_an_install_that_predates_first_run(self):
        self.finish(create=True)
        self.enable_verification()
        args = {"snapshot": self.rpc({})["snapshot"]}
        engine = mock.Mock()
        broker = bare_broker(engine)
        with mock.patch("backend.broker.install.threading.Thread.start"):
            broker.installer.start_install()  # the legacy Setup page
        self.assertEqual(self.verify_through_broker(broker, args)["code"], "INSTALL_IN_PROGRESS")
        self.assertEqual(self.rpc({})["state"], "verify")
        self.assertIsNone(store.read())
        engine.call_tool.assert_not_called()
        broker.installer.state["state"] = "done"
        broker.installer.prepare_lock.release()
        with broker.installer.prepare_lock:  # a chat preparing the toolchain
            self.assertEqual(self.verify_through_broker(broker, args)["code"], "INSTALL_IN_PROGRESS")
        self.assertIsNone(store.read())

    def test_guard_excludes_new_installs_during_probe_and_releases_on_failure(self):
        self.finish(create=True)
        self.enable_verification()
        engine = mock.Mock()
        broker = bare_broker(engine)
        outcomes = []

        def probe(*args, **kwargs):
            try:
                broker.installer.start_install()
            except Denied as denial:
                outcomes.append(denial.code)
            raise RuntimeError("probe interrupted")

        engine.call_tool.side_effect = probe
        result = self.verify_through_broker(broker, {"snapshot": self.rpc({})["snapshot"]})
        self.assertEqual(outcomes, ["OPERATION_IN_PROGRESS"])
        self.assertEqual(result["code"], "VERIFY_UNAVAILABLE")
        self.assertFalse(broker.installer.prepare_lock.locked())
        engine.close.assert_called_once()
        self.assertIsNone(store.read())

    def test_lost_verification_connection_is_unavailable_and_preserves_health(self):
        self.finish(create=True)
        self.enable_verification()
        view = self.rpc({"action": "verify", "snapshot": self.rpc({})["snapshot"]})
        before = store.read()
        client = FakeBrokerClient(mock.Mock(side_effect=ConnectionLost("connection closed")))
        with mock.patch.object(host, "ensure_broker", return_value=client):
            reply = rpcs.rpc_first_run(self.ctx)(
                {"action": "verify", "snapshot": view["snapshot"], "session": view["session"]}
            )
        self.assertEqual(reply["code"], "VERIFY_UNAVAILABLE")
        self.assertEqual(store.read(), before)

    def test_engine_broken_reaches_the_first_run_rpc_as_repair(self):
        self.finish(create=True)
        self.enable_verification()
        report = self.doctor.return_value
        components = [{**item, "probeStatus": "pass"} for item in report["components"]]
        components[-1].update(status="broken", probeStatus="skipped")
        reply = {
            "roots": {"setupRoot": report["setup_root"]},
            "tasks": {"play": {"ready": False}, "projectBuild": {"ready": True}},
            "components": components,
        }
        broker = FakeBrokerClient({"ok": True, "result": {"structuredContent": reply}})
        with mock.patch.object(host, "ensure_broker", return_value=broker):
            rpc = rpcs.rpc_first_run(self.ctx)
            self.assertEqual(rpc({"action": "verify", "snapshot": rpc({})["snapshot"]})["state"], "repair")
            self.assertEqual(rpc({})["state"], "repair")

    def test_background_maintenance_shares_admission_with_setup_and_keeps_reads_passive(self):
        from backend.setup import maintenance

        self.ctx.get_config = lambda key, default: True
        with maintenance.claim(update=True):
            self.assertEqual(self.rpc({})["state"], "welcome")
            self.assertEqual(self.begin()["code"], "STUDIO_BUSY")
        with maintenance.claim():
            self.assertEqual(self.rpc({"action": "maintain"})["code"], "STUDIO_BUSY")
        self.ctx.get_config = lambda key, default: False
        self.assertEqual(self.rpc({"action": "maintain"})["result"], "disabled")

    def test_successful_update_acknowledgement_can_be_replayed(self):
        import contextlib
        from backend.setup import maintenance

        self.finish(create=True)
        self.enable_verification()
        state = self.rpc({"action": "verify", "snapshot": self.rpc({})["snapshot"]})
        args = {"session": state["session"], "snapshot": state["snapshot"], "revision": "fixture-version"}
        origin = self.base / "owner"
        (origin / "plugins").mkdir(parents=True)
        (origin / "plugins" / paths.PLUGIN_ID).symlink_to(paths.PLUGIN_ROOT)
        profile = first_run._profile(self.target)
        with (
            mock.patch.object(studio_profile, "installed_in", return_value={"profile": "work", "linked": False}),
            mock.patch.object(maintenance.api, "profile_dir", return_value=origin),
            mock.patch.object(maintenance, "broker_stopped", side_effect=lambda: contextlib.nullcontext(None)),
            mock.patch.object(maintenance.api, "update_studio_plugin", return_value="updated") as native,
        ):
            self.assertEqual(maintenance.update(self.target, profile, args)["result"], "updated")
            self.assertEqual(maintenance.update(self.target, profile, args)["result"], "updated")
            native.assert_called_once_with(origin, paths.PLUGIN_ID)
