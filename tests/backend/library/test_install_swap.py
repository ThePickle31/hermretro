"""Putting another version of an installed game in place (backend/library/install_swap.py): the reservation, carrying
the user's files, the change's folder, and what a failure at each step of an update or a go back leaves.

Run alone: python -m unittest tests.backend.library.test_install_swap
"""

import json
import os
import sys
import unittest
from contextlib import ExitStack
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import install_carry, install_locks, install_previous, install_swap, layout  # noqa: E402 - the repository root goes first
from backend.library.install_swap import SwapError  # noqa: E402
from backend.system import capture_lock, capture_staging  # noqa: E402
from tests.backend.library.swap_fixture import FakeRegistry, SwapCase, files_everywhere, tree  # noqa: E402


class Reserving(SwapCase):
    def test_a_reservation_takes_the_id_lock_then_the_hold_and_releases_both(self):
        workers = mock.Mock()
        with install_swap.reserve(self.root, workers):
            workers.hold.assert_called_once_with(self.root)
            with self.assertRaises(SwapError) as busy:  # another change of the game, in another thread
                self.in_thread(lambda: install_locks.id_lock(self.games, "ab" * 16, wait=0).__enter__())
            self.assertEqual(busy.exception.code, "GAME_BUSY")
        workers.release.assert_called_once_with(self.root)

    def test_a_refusal_at_either_step_changes_nothing(self):
        before = tree(self.root)
        with install_locks.id_lock(self.games, "ab" * 16):
            workers = mock.Mock()
            with self.assertRaises(SwapError) as busy:
                self.in_thread(lambda: install_swap.reserve(self.root, workers).__enter__())
            self.assertEqual(busy.exception.code, "GAME_BUSY")
            workers.hold.assert_not_called()
        held = mock.Mock(**{"hold.side_effect": type("Busy", (Exception,), {"code": "GAME_BUSY", "message": "open"})()})
        with self.assertRaises(SwapError) as busy, install_swap.reserve(self.root, held):
            pass
        self.assertEqual((busy.exception.code, busy.exception.message), ("GAME_BUSY", "open"))
        held.release.assert_not_called()
        self.assertEqual(tree(self.root), before)
        with install_swap.reserve(self.root, mock.Mock()):
            pass  # the id lock was released

    def test_a_game_away_between_another_changes_renames_is_busy(self):
        away = self.root.with_name("away")
        self.root.rename(away)  # another update has it in its change's folder for an instant
        workers = mock.Mock()
        with self.assertRaises(SwapError) as busy, install_swap.reserve(self.root, workers):
            pass
        self.assertEqual(busy.exception.code, "GAME_BUSY")
        workers.hold.assert_not_called()
        self.assertFalse((self.games / install_locks.STATE / "unknown.lock").exists())


class Replacing(SwapCase):
    def test_the_users_folders_merge_and_conflicts_keep_both_copies(self):
        (self.root / "build" / "game.sym").write_text("symbols")
        theirs = (self.staged / "build" / "game.gbc").read_bytes().decode("latin-1")
        (self.root / "build" / "web").mkdir()
        (self.root / "build" / "web" / "index.html").write_text("old export")
        (self.root / "captures" / "SHOT.png").write_text("mine")
        (self.staged / "captures").mkdir()  # a new version with a file of that name, letter case aside
        (self.staged / "captures" / "shot.png").write_text("theirs")
        (self.staged / "Docs").mkdir()  # and a folder of that name (letter case aside)
        (self.staged / "Docs" / "plan.md").write_text("theirs")
        result = install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
        files = tree(self.root)
        self.assertEqual((files["Docs/plan.md"], files["Docs/plan (yours).md"]), ("theirs", "plan"))
        self.assertEqual((files["build/game.sym"], files["build/game.gbc"]), ("symbols", theirs))
        self.assertEqual((files["captures/shot.png"], files["captures/SHOT (yours).png"]), ("theirs", "mine"))
        self.assertNotIn("build/web/index.html", files)
        self.assertEqual(files["project/scene.gbsres"], '{"v": 2}')
        self.assertEqual(len(result["kept"]), 2)
        self.assertEqual(os.listdir(self.recovered), [])  # the change's folder is gone

    def test_the_old_version_is_kept_as_the_previous_one_and_the_one_before_is_retired(self):
        older = install_previous.slot_folder(self.games, "ab" * 16)
        older.mkdir(parents=True)
        (older / "marker").write_text("the version before")
        registry = FakeRegistry()
        install_swap.replace(self.root, self.staged, registry, slot=self.slot)
        self.assertEqual([call[0] for call in registry.calls], ["forget_builds", "upsert"])
        self.assertEqual(json.loads((older / "project" / "scene.gbsres").read_text()), {})  # the old version
        self.assertEqual(layout.state(older, layout.SLOT_FILE), self.slot)
        self.assertFalse((older / "marker").exists() or (older / "docs").exists())  # the user's files are in the game
        self.assertFalse((self.root / ".hermretro" / layout.SLOT_FILE).exists())
        self.assertEqual(os.listdir(self.recovered), [])

    def test_update_carries_published_captures_and_cancels_only_recorded_private_copies(self):
        folder = self.root / "captures"
        (folder / "shot.png").write_bytes(b"published capture")
        info = folder.stat()
        matching_name = f"{capture_staging.COPY_STAGE_PREFIX}{info.st_dev:x}-{info.st_ino:x}-" + "a" * 32
        user_folder = folder / matching_name
        user_folder.mkdir(mode=0o700)
        (user_folder / "media").write_bytes(b"the user's unrelated file")
        self.assertFalse((self.staged / "captures").exists())
        with (
            capture_staging.open_directory(folder) as capture_dir,
            capture_staging.runtime_directory() as records,
            ExitStack() as copy,
        ):
            with capture_lock.capture_changes():
                local = copy.enter_context(
                    capture_staging.stage_directory(capture_dir, capture_staging.COPY_STAGE_PREFIX, records=records)
                )
                stream = copy.enter_context(capture_staging.new_file(local, "media", "wb"))
            stream.write(b"private stage")
            install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
            stream.write(b"the open file can finish after unlink")
            self.assertEqual({path.name for path in folder.iterdir()}, {matching_name, "shot.png"})
            self.assertEqual((user_folder / "media").read_bytes(), b"the user's unrelated file")
            self.assertEqual((folder / "shot.png").read_bytes(), b"published capture")

    def test_unrelated_copy_does_not_stop_an_update_with_a_search_only_captures_folder(self):
        folder = self.root / "captures"
        media = folder / "shot.png"
        media.write_bytes(b"published capture")
        unrelated = self.games / "unrelated-captures"
        unrelated.mkdir()
        mode = folder.stat().st_mode & 0o777
        with (
            capture_staging.open_directory(unrelated) as capture_dir,
            capture_staging.runtime_directory() as records,
            ExitStack() as copy,
        ):
            with capture_lock.capture_changes():
                copy.enter_context(
                    capture_staging.stage_directory(capture_dir, capture_staging.COPY_STAGE_PREFIX, records=records)
                )
            folder.chmod(0o300)
            try:
                install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
                self.assertEqual(media.read_bytes(), b"published capture")
                self.assertEqual(len(list(unrelated.iterdir())), 1)
            finally:
                folder.chmod(mode)

    def test_a_version_that_cannot_play_is_not_kept_for_go_back(self):
        (self.root / "build" / "game.gbc").unlink()  # its ROM was deleted (Delete Game)
        install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
        self.assertFalse(install_previous.slot_folder(self.games, "ab" * 16).exists())

    def test_reinstall_keeps_no_previous_version(self):
        install_swap.replace(self.root, self.staged, FakeRegistry(), slot=None)
        self.assertFalse(install_previous.slot_folder(self.games, "ab" * 16).exists())
        self.assertEqual(os.listdir(self.recovered), [])

    def test_the_lock_file_held_while_changing_follows_the_game(self):
        before = os.stat(self.root / ".hermretro" / "folder.lock").st_ino
        install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
        self.assertEqual(os.stat(self.root / ".hermretro" / "folder.lock").st_ino, before)

    def test_a_file_written_after_the_carry_is_carried_by_the_second_pass(self):
        real_carry = install_swap.carry

        def carry(old, new, moved, kept):
            real_carry(old, new, moved, kept)
            if old == self.root:  # the old folder gets a new file between step 1 and step 2
                (self.root / "late.txt").write_text("late")

        with mock.patch.object(install_swap, "carry", side_effect=carry):
            install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
        self.assertEqual((self.root / "late.txt").read_text(), "late")


class FailingSteps(SwapCase):
    """A failure injected at each step of the replace table leaves exactly what the table says (README, "Changing
    an installed game"), with every file still on disk."""

    def fail(self, step, *, slot=True, undo_fails=False):
        real_rename, real_replace = os.rename, os.replace
        calls = {"carry": 0}
        real_carry = install_carry.carry

        def rename(source, target):
            source, target = Path(source), Path(target)
            if step == "aside" and source == self.root:
                raise OSError("disk error")
            if step == "into_place" and target == self.root and source.name == "incoming":
                raise OSError("disk error")
            if undo_fails and target == self.root and source.name == "previous":
                raise OSError("disk error")
            if step == "slot" and source.name == "previous" and "previous" in target.parts[-2:-1]:
                raise OSError("disk error")
            return real_rename(source, target)

        def carry(old, new, moved, kept):
            calls["carry"] += 1
            real_carry(old, new, moved, kept)
            if (step == "carry" and calls["carry"] == 1) or (step == "late_carry" and calls["carry"] == 2):
                raise OSError("disk error")

        def write(root, name, data):
            if step == "slot_record" and name == layout.SLOT_FILE:
                raise OSError("disk full")
            return real_write(root, name, data)

        real_write = layout.write_state
        registry = FakeRegistry(fail="upsert" if step == "register" else None)
        with (
            mock.patch.object(install_swap.os, "rename", side_effect=rename),
            mock.patch.object(install_swap.os, "replace", side_effect=real_replace),
            mock.patch.object(install_swap, "carry", side_effect=carry),
            mock.patch.object(install_swap.layout, "write_state", side_effect=write),
            self.assertRaises(SwapError) as failed,
        ):
            install_swap.replace(self.root, self.staged, registry, slot=self.slot if slot else None)
        return failed.exception

    def test_steps_0_to_2_undo_everything_and_say_nothing_was_changed(self):
        for step in ("slot_record", "carry", "aside", "into_place"):
            with self.subTest(step):
                self.setUp()
                before = tree(self.root)
                failure = self.fail(step)
                self.assertEqual(failure.code, "SWAP_FAILED", failure.message)
                self.assertEqual(tree(self.root), before)
                self.assertFalse((self.root / ".hermretro" / layout.SLOT_FILE).exists())
                self.assertEqual(os.listdir(self.recovered), [])

    def test_an_undo_that_fails_keeps_everything_in_the_changes_folder_and_names_it(self):
        failure = self.fail("into_place", undo_fails=True)
        self.assertEqual(failure.code, "RECOVERY_NEEDED")
        kept = Path(failure.details["kept"])
        self.assertIn(str(kept), failure.message)
        self.assertEqual(json.loads((kept / "previous" / "game.json").read_text())["title"], "Space Game")
        self.assertEqual(files_everywhere(self.games, "plan"), 1)  # the user's file, once, in the kept copy

    def test_steps_3_and_4_leave_the_new_game_and_name_the_old_copy(self):
        for step in ("late_carry", "register"):
            with self.subTest(step):
                self.setUp()
                failure = self.fail(step)
                self.assertEqual(failure.code, "RECOVERY_NEEDED")
                self.assertTrue(failure.message.startswith("The update is in place"))
                self.assertEqual(json.loads((self.root / "project" / "scene.gbsres").read_text()), {"v": 2})
                self.assertTrue((Path(failure.details["kept"]) / "previous" / "game.json").is_file())
                self.assertEqual(files_everywhere(self.games, "plan"), 1)

    def test_step_5_leaves_the_new_game_registered_and_names_the_old_copy(self):
        failure = self.fail("slot")
        self.assertEqual(failure.code, "RECOVERY_NEEDED")
        self.assertEqual(json.loads((self.root / "project" / "scene.gbsres").read_text()), {"v": 2})
        self.assertTrue((Path(failure.details["kept"]) / "previous" / "game.json").is_file())


if __name__ == "__main__":
    unittest.main()
