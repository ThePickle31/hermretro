import json
import shutil
from unittest import mock

from backend.setup import first_run
from backend.setup.profile import first_run_adopt, first_run_profile, studio_profile
from backend.toolchain import first_run_store as store
from tests.backend.setup import test_first_run


class Adopt(test_first_run.FirstRunFixture):
    def move(self, kept=None):
        """The profile restored from a backup: the same path, a new inode. ``kept``: where the old folder goes."""
        original = kept or self.base / "backup"
        self.target.rename(original)
        shutil.copytree(original, self.target, symlinks=True)
        if kept is None:
            shutil.rmtree(original)

    def restart(self):
        self.rpc = first_run.handler(self.ctx, self.doctor, self.ensure)

    def adopt(self, view=None):
        view = view or self.rpc({})
        return self.rpc({"action": "adopt", **{key: view[key] for key in ("session", "snapshot", "adoptable")}})

    def marker(self):
        return json.loads((self.target / studio_profile.MARKER).read_text())

    def verified_session_studio(self):
        start = self.create_selected_studio()
        args = {"session": start["session"], "snapshot": self.rpc({})["snapshot"]}
        self.assertTrue(self.skip_providers(args)["ok"])
        self.assertTrue(self.rpc({"action": "skip_image", **args})["ok"])
        self.enable_verification()
        self.assertEqual(self.rpc({"action": "verify", **args})["state"], "ready")

    def verified_legacy_studio(self):
        self.finish(create=True)
        self.enable_verification()
        self.assertEqual(self.rpc({"action": "verify", "snapshot": self.rpc({})["snapshot"]})["state"], "ready")

    def test_adoption_rebinds_both_and_keeps_settled_state(self):
        self.verified_session_studio()
        with store.locked():
            record = store.read()
            record.update(provider_import={"request": "kept"}, repair_paused=True)
            store.save(record)
        before = store.read()
        self.move()
        view = self.rpc({})
        self.assertEqual(view["state"], "conflict")
        self.assertIsNotNone(view["adoptable"])
        self.assertEqual(self.adopt()["state"], "connect")
        self.restart()  # the studio's plugin reloaded by the page, binding it to the adopted folder
        self.assertEqual(self.rpc({})["state"], "ready")
        after = store.read()
        self.assertEqual(after["profile"], store.incarnation(self.target))
        self.assertEqual(after["adopted_from"], before["profile"])
        self.assertEqual({**after, "profile": before["profile"]}, {**before, "adopted_from": before["profile"]})
        self.assertEqual(self.marker()["incarnation"], store.incarnation(self.target))
        self.assertEqual(self.marker()["setup_session"], before["session"])

    def test_legacy_records_are_adoptable_and_tools_keep_their_own_evidence(self):
        self.verified_legacy_studio()
        self.move()
        self.restart()
        self.assertEqual(self.adopt()["state"], "ready")
        first_run.paths.setup_root().rename(self.base / "old-tools")
        self.assertEqual(self.rpc({})["state"], "repair")
        self.ensure.assert_not_called()

    def test_a_paused_legacy_record_keeps_its_pause(self):
        self.finish(create=True)
        first_run.pause_tool_repair()
        self.move()
        adopted = self.adopt()
        self.assertEqual(adopted["state"], "repair")
        self.assertTrue(adopted["repair_paused"])

    def test_only_a_marker_and_record_of_one_folder_are_adoptable(self):
        self.created("An unrelated profile")
        self.assertIsNone(self.rpc({})["adoptable"])
        self.assertEqual(self.adopt({**self.rpc({}), "adoptable": "forged"})["code"], "SETUP_CHANGED")
        shutil.rmtree(self.target)
        self.finish(create=True)
        self.move()
        self.assertIsNone(self.rpc({})["adoptable"])
        self.enable_verification()
        shutil.rmtree(self.target)
        self.verified_legacy_studio()
        self.move()
        marker = self.target / studio_profile.MARKER
        valid = marker.read_text()
        for broken in ({"made_by": "another"}, {"at": "today"}, {"from_profile": ""}):
            marker.write_text(json.dumps({**json.loads(valid), **broken}))
            self.assertIsNone(self.rpc({})["adoptable"])
        marker.write_text(valid)
        with store.locked():
            record = store.read()
            store.save({**record, "profile": [0, 1]})
        self.assertIsNone(self.rpc({})["adoptable"])
        old = record["profile"]
        for adopted_from, incarnation in (([0, 2], old), (None, None), (old, ["bad", old[1]]), ("x", "x")):
            with store.locked():
                store.save({**record, "profile": [0, 1], "adopted_from": adopted_from})
            marker.write_text(json.dumps({**json.loads(valid), "incarnation": incarnation}))
            self.assertIsNone(self.rpc({})["adoptable"], (adopted_from, incarnation))
        marker.write_text(valid)
        with store.locked():
            store.save(record)
        deleted = studio_profile.hermes_api.profile_tombstone(self.target)
        deleted.parent.mkdir(exist_ok=True)
        deleted.touch()
        self.assertIsNone(self.rpc({})["adoptable"])

    def test_a_changed_marker_invalidates_the_shown_proof(self):
        self.verified_session_studio()
        self.move()
        view = self.rpc({})
        marker = self.target / studio_profile.MARKER
        marker.write_text(json.dumps({**self.marker(), "setup_session": "0" * 32}))
        before = (marker.read_text(), store.record_path().read_text())
        self.assertEqual(self.adopt(view)["code"], "SETUP_CHANGED")
        self.assertEqual((marker.read_text(), store.record_path().read_text()), before)
        view = self.rpc({})
        for session in (None, "0" * 32):
            self.assertEqual(self.adopt({**view, "session": session})["code"], "SETUP_CHANGED")
            self.assertEqual((marker.read_text(), store.record_path().read_text()), before)

    def test_an_interrupted_adoption_reads_as_conflict_until_pressed_again(self):
        self.verified_session_studio()
        self.move()
        self.restart()
        with mock.patch.object(first_run_adopt, "_write_incarnation", side_effect=OSError("interrupted")):
            self.assertFalse(self.adopt()["ok"])
        view = self.rpc({})
        self.assertEqual(view["state"], "conflict")
        self.assertIsNotNone(view["adoptable"])
        with self.assertRaises(studio_profile.StudioProfileError) as taken:
            self.finish()
        self.assertEqual(taken.exception.code, "NAME_TAKEN")
        with self.assertRaises(store.FirstRunError):
            first_run_profile.create(self.home, self.target, view["session"], run=self.run_command)
        verify = {"action": "verify", "session": view["session"], "snapshot": view["snapshot"]}
        self.assertEqual(self.rpc(verify)["code"], "STUDIO_REQUIRED")
        self.assertEqual(self.adopt()["state"], "ready")

    def interrupt(self, view=None):
        with mock.patch.object(first_run_adopt, "_write_incarnation", side_effect=OSError("interrupted")):
            self.assertFalse(self.adopt(view)["ok"])

    def test_a_folder_replaced_again_after_an_interrupted_adoption_is_adoptable(self):
        self.verified_session_studio()
        before = store.read()
        self.move(kept=self.base / "first")
        self.restart()
        self.interrupt()
        self.move(kept=self.base / "second")
        self.restart()
        shown = self.rpc({})
        self.assertEqual(shown["state"], "conflict")
        self.assertIsNotNone(shown["adoptable"])
        self.interrupt(shown)
        self.assertEqual(store.read()["profile"], store.incarnation(self.target))
        self.assertEqual(store.read()["adopted_from"], before["profile"])
        self.assertEqual(self.marker()["incarnation"], before["profile"])
        again = self.rpc({})
        self.assertEqual(again["state"], "conflict")
        self.assertNotIn(again["adoptable"], (None, shown["adoptable"]))
        self.assertEqual(self.adopt(shown)["code"], "SETUP_CHANGED")
        self.assertEqual(self.adopt(again)["state"], "ready")
        after = store.read()
        self.assertEqual(self.marker()["incarnation"], store.incarnation(self.target))
        self.assertEqual({**after, "profile": before["profile"]}, {**before, "adopted_from": before["profile"]})

    def restore_from_before_an_adoption(self, **marker):
        """A finished adoption, then the folder as it was before it, back at a new inode. ``marker``: changed in it."""
        backup = self.base / "before"
        shutil.copytree(self.target, backup, symlinks=True)
        self.move(kept=self.base / "first")
        self.restart()
        self.assertEqual(self.adopt()["state"], "ready")
        self.target.rename(self.base / "second")
        shutil.copytree(backup, self.target, symlinks=True)
        if marker:
            (self.target / studio_profile.MARKER).write_text(json.dumps({**self.marker(), **marker}))
        self.restart()
        return self.rpc({})

    def test_a_folder_from_before_an_adoption_is_adoptable_with_the_session_setup_takes(self):
        self.verified_session_studio()
        view = self.restore_from_before_an_adoption()
        self.assertEqual(view["state"], "conflict")
        self.assertEqual(self.adopt(view)["state"], "ready")
        self.assertEqual(self.marker()["incarnation"], store.incarnation(self.target))

    def test_a_folder_from_before_an_adoption_with_another_session_is_not_adoptable(self):
        self.verified_session_studio()
        for session in (None, "0" * 32):
            view = self.restore_from_before_an_adoption(setup_session=session)
            self.assertEqual(view["state"], "conflict")
            self.assertIsNone(view["adoptable"], session)
            shutil.rmtree(self.target)
            (self.base / "second").rename(self.target)
            shutil.rmtree(self.base / "first")
            shutil.rmtree(self.base / "before")
            self.restart()

    def test_a_legacy_folder_from_before_an_adoption_is_adoptable_without_a_session(self):
        self.verified_legacy_studio()
        self.assertIsNone(self.marker().get("setup_session"))
        view = self.restore_from_before_an_adoption()
        self.assertEqual(self.adopt(view)["state"], "ready")

    def test_a_folder_replaced_during_adoption_gets_no_write(self):
        self.verified_session_studio()
        self.move()
        replace = first_run_adopt._replace
        pinned = self.base / "pinned"

        def replace_after_swap(*args):
            self.move(kept=pinned)
            self.replacement = (self.target / studio_profile.MARKER).read_bytes()
            replace(*args)

        with mock.patch.object(first_run_adopt, "_replace", side_effect=replace_after_swap):
            self.assertEqual(self.adopt()["code"], "SETUP_CHANGED")
        self.assertEqual((self.target / studio_profile.MARKER).read_bytes(), self.replacement)
        self.assertEqual(
            [path.name for path in (pinned / studio_profile.MARKER).parent.iterdir()], [studio_profile.MARKER.name]
        )

    def test_repair_from_another_profile_cannot_rebind_a_moved_studio(self):
        self.verified_legacy_studio()
        self.move()
        before = self.marker()
        with self.assertRaises(studio_profile.StudioProfileError) as taken:
            self.finish()
        self.assertEqual(taken.exception.code, "NAME_TAKEN")
        self.assertEqual(self.marker(), before)

    def test_a_marker_a_released_repair_rebound_is_adoptable_rather_than_a_recovery(self):
        self.verified_session_studio()
        self.move()
        marker = self.target / studio_profile.MARKER
        marker.write_text(json.dumps({**self.marker(), "incarnation": store.incarnation(self.target)}))
        view = self.rpc({})
        self.assertEqual(view["state"], "conflict")
        self.assertIsNotNone(view["adoptable"])
        self.restart()
        self.assertEqual(self.adopt()["state"], "ready")
        self.assertNotIn("adopted_from", store.read())
