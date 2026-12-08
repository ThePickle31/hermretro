"""Delete when a step fails part way (backend/library/deletion.py, delete_records.py): a failed last move leaves the
game for Delete to run again, a failed record step does not stop the others or the chats, and a full delete leaves no
Chromatic record of the game."""

import errno
import os
import sys
import threading
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.hermes import host as hermes_host  # noqa: E402 - the repository root goes on sys.path first
from backend.library import (  # noqa: E402 - the repository root goes on sys.path first
    deletion,
    device_records,
    install_git,
    install_stage,
    install_updates,
    installs,
    layout,
    release,
)
from backend.library.install_source import resolve  # noqa: E402 - the repository root goes on sys.path first
from backend.setup import reset  # noqa: E402 - the repository root goes on sys.path first
from backend.system import capture_staging, paths, trash  # noqa: E402 - the repository root goes on sys.path first
from tests.backend.library.delete_case import DeleteCase  # noqa: E402
from tests.backend.library.test_concurrent_updates import PEER  # noqa: E402
from tests.backend.library.test_device_records import FACTS, admission, finished  # noqa: E402
from tests.support import make_installed_game, make_library_game  # noqa: E402


class FailedMove(DeleteCase):
    def test_the_game_stays_for_delete_to_run_again_when_its_last_move_fails(self):
        game, root = make_installed_game(self.home, chat="chat-1")
        self.hermes.add(self.profile_home, "chat-1")
        slot = self.slot(root)
        real = trash.move

        def move(path):
            if path == root:
                raise trash.TrashError("TRASH_FAILED", f"{path} could not be moved.")
            return real(path)

        with mock.patch.object(trash, "move", move):
            failed = self.refused("TRASH_FAILED", game, root, "everything")
        self.assertEqual(failed.details["trashed"], [str(slot)])
        self.assertEqual(failed.details["part"], "everything")  # the page reads the game again
        self.assertTrue(root.is_dir())  # its card stays, with its records and chats
        self.assertIsNotNone(self.registry.get(game))
        self.assertIn("chat-1", self.hermes.rows[self.profile_home])
        done = self.delete(game, root, "everything")
        self.assertEqual(done["trashed"], [str(root)])
        self.assertEqual(done["deleted"], ["chat-1"])

    def test_a_disk_error_after_the_first_move_names_what_moved(self):
        game, root = make_installed_game(self.home)
        slot = self.slot(root)
        real = trash._placeholder

        def placeholder(files_fd, name, folder):
            if name == root.name:  # the slot is in the trash; there is no room for the game's entry
                raise OSError(28, "No space left on device")
            return real(files_fd, name, folder)

        with mock.patch.object(trash, "_placeholder", placeholder):
            failed = self.refused("TRASH_FAILED", game, root, "everything")
        self.assertEqual(failed.details["trashed"], [str(slot)])
        self.assertEqual(failed.details["part"], "everything")  # the page reads the game again
        self.assertIn("No space left on device", failed.message)
        self.assertTrue(root.is_dir())
        self.assertEqual(self.trashed(), {slot.name})
        self.assertEqual(os.listdir(self.trash.parent / "info"), [f"{slot.name}.trashinfo"])  # none left for the game

    def test_any_disk_error_from_the_trash_names_what_moved(self):
        game, root = make_installed_game(self.home)
        slot = self.slot(root)
        real = trash.move

        def move(path):
            if path == root:
                raise OSError(5, "Input/output error")
            return real(path)

        with mock.patch.object(trash, "move", move):
            failed = self.refused("TRASH_FAILED", game, root, "everything")
        self.assertEqual(failed.details["trashed"], [str(slot)])
        self.assertTrue(failed.message.startswith(f"{root} could not be moved to the trash."))


class FailedRecord(DeleteCase):
    def test_a_disk_error_in_one_record_step_does_not_stop_the_others_or_the_chats(self):
        game, root = make_installed_game(self.home, chat="chat-1")
        identity = layout.game_identity(root)
        self.hermes.add(self.profile_home, "chat-1")
        with install_updates._changing() as data:
            data[identity] = {"attemptAt": 1, "seen": None}
        snapshots = hermes_host._data_dir() / "snapshots" / game
        snapshots.mkdir(parents=True)
        with mock.patch.object(self.registry, "remove", side_effect=OSError(28, "No space left on device")):
            failed = self.refused("DELETE_UNFINISHED", game, root, "everything")
        self.assertEqual(failed.details["unfinished"], ["its library entry"])
        self.assertIn("its library entry", failed.message)
        self.assertEqual(failed.details["trashed"], [str(root)])
        self.assertEqual(failed.details["deleted"], ["chat-1"])
        self.assertNotIn(identity, install_updates.read())
        self.assertFalse(snapshots.exists())

    def test_a_failed_record_and_a_chat_left_are_both_told(self):
        game, root = make_library_game(self.home, chat="chat-1")
        self.hermes.add(self.profile_home, "chat-1")
        self.hermes.refuse = {"chat-1"}
        with mock.patch.object(self.registry, "remove", side_effect=OSError(30, "Read-only file system")):
            failed = self.refused("DELETE_UNFINISHED", game, root, "everything")
        self.assertEqual(failed.details["left"], ["chat-1"])
        self.assertIn("could not be deleted", failed.message)

    def test_a_failed_install_record_still_deletes_the_sources_chats(self):
        game, root = make_installed_game(self.home, source=True, chat="their-chat")
        self.hermes.add(self.profile_home, "their-chat")
        with mock.patch.object(layout, "write_state", side_effect=OSError(28, "No space left on device")):
            failed = self.refused("DELETE_UNFINISHED", game, root, "source")
        self.assertEqual(failed.details["unfinished"], ["its install record"])
        self.assertTrue(failed.message.startswith("Its source is in the trash"))
        self.assertEqual(failed.details["deleted"], ["their-chat"])
        self.assertNotIn("session", self.registry.get(game))


class CachedReviews(DeleteCase):
    def review(self, **options):
        game, root = make_installed_game(self.home, **options)
        record = release.installed(root)
        source = resolve(record["source"], allow_local=True)
        prefix = install_stage._identity(layout.game_identity(root))
        [archive] = paths.install_review_dir().glob(f"{prefix}-*.zip")
        return game, root, source, record["commit"], archive

    def staging(self, name):
        folder = self.home.base / name
        folder.mkdir()
        return folder

    def test_delete_reports_and_retries_an_unlink_failure_after_the_game_is_gone(self):
        game, root, source, commit, archive = self.review(source=True, chat="chat-1")
        self.hermes.add(self.profile_home, "chat-1")
        _, _, other_source, other_commit, other_archive = self.review(identifier="cd" * 16, title="Other")
        unlink = os.unlink

        def refuse_archive(name, **options):
            if name == archive.name:
                raise PermissionError(errno.EACCES, "read-only archive")
            return unlink(name, **options)

        with mock.patch.object(os, "unlink", side_effect=refuse_archive):
            # Delete in a gateway that did not inspect either link.
            with mock.patch.object(install_stage, "_entries", {}):
                failed = self.refused("DELETE_UNFINISHED", game, root, "everything")
            self.assertEqual(failed.details["unfinished"], ["its cached install reviews"])
            self.assertEqual(failed.details["trashed"], [str(root)])
            self.assertEqual(failed.details["deleted"], ["chat-1"])
            self.assertFalse(root.exists())
            self.assertIsNone(self.registry.get(game))
            self.assertTrue(archive.exists())
            marker = archive.parent / install_stage._MARKER
            self.assertIn(archive.name, marker.read_text())  # older gateways require an empty marker
            self.assertIsNone(install_stage.restore(source, commit, self.staging("revoked")))
            self.assertIsNotNone(install_stage.restore(other_source, other_commit, self.staging("unaffected")))

        swept = threading.Event()
        prune = install_stage._prune

        def after_sweep(root, directory, **options):
            result = prune(root, directory, **options)
            if root == archive.parent:
                swept.set()
            return result

        # Startup drives the same retry as the timer, with no memory or installed game to recover the identity from.
        with (
            mock.patch.object(install_stage, "_entries", {}),
            mock.patch.object(install_stage, "_prune", side_effect=after_sweep),
        ):
            install_stage.start_cleanup()
            self.assertTrue(swept.wait(PEER))
        self.assertFalse(archive.exists())
        self.assertEqual(marker.read_bytes(), b"")
        self.assertIsNone(install_stage.restore(source, commit, self.staging("after-retry")))
        self.assertTrue(other_archive.exists())

    def test_delete_leaves_the_game_and_active_capture_if_it_cannot_fence_the_review(self):
        game, root, source, commit, archive = self.review()
        captures = root / "captures"
        captures.mkdir()
        media = b"capture in staging"
        with (
            capture_staging.open_directory(captures) as parent,
            capture_staging.runtime_directory() as records,
            capture_staging.stage_directory(parent, "", records=records) as staged,
        ):
            with capture_staging.new_file(staged, "media", "wb") as output:
                output.write(media)
            [active] = captures.iterdir()
            with mock.patch.object(install_stage, "_write_pending", side_effect=PermissionError("read-only cache")):
                failed = self.refused("IO_ERROR", game, root, "everything")
            self.assertEqual((active / "media").read_bytes(), media)
        self.assertIn("Cached install reviews could not be marked for removal", failed.message)
        self.assertTrue(root.is_dir())
        self.assertEqual(self.trashed(), set())
        self.assertTrue(archive.exists())
        self.assertIsNotNone(install_stage.restore(source, commit, self.staging("unmoved")))

    def test_trash_failure_undoes_the_review_fence_and_preserves_the_claim(self):
        game, root, source, commit, archive = self.review()
        real = trash.move

        def move(path):
            if path == root:
                self.assertIn(archive.name, (archive.parent / install_stage._MARKER).read_text())
                raise OSError(errno.EIO, "trash refused")
            return real(path)

        with mock.patch.object(trash, "move", side_effect=move):
            failed = self.refused("TRASH_FAILED", game, root, "everything")
        self.assertEqual(failed.details["trashed"], [])
        self.assertTrue(root.is_dir())
        self.assertTrue(archive.exists())
        self.assertIsNotNone(install_stage.restore(source, commit, self.staging("untrashed")))
        self.delete(game, root, "everything")
        self.assertFalse(archive.exists())

    def test_a_trash_failure_reports_a_fence_that_could_not_be_rolled_back(self):
        game, root, source, commit, archive = self.review()
        slot = self.slot(root)
        move, write_pending = trash.move, install_stage._write_pending

        def refuse_game(path):
            if path == root:
                raise OSError(errno.EIO, "trash refused")
            return move(path)

        def refuse_rollback(directory, names):
            if not names:
                raise OSError(errno.ENOSPC, "cache is out of space")
            write_pending(directory, names)

        with (
            mock.patch.object(trash, "move", side_effect=refuse_game),
            mock.patch.object(install_stage, "_write_pending", side_effect=refuse_rollback),
        ):
            failed = self.refused("TRASH_FAILED", game, root, "everything")
        self.assertEqual(failed.details["trashed"], [str(slot)])
        self.assertIn("Cached install reviews are pending cleanup.", failed.message)
        self.assertTrue(root.is_dir())
        size = archive.stat().st_size
        self.assertEqual(install_stage.clear_cache(), (size, []))
        self.assertEqual(install_stage.clear_cache(), (0, []))
        self.assertIsNone(install_stage.restore(source, commit, self.staging("after-clear")))

    def test_capture_cancellation_error_reports_pending_archive_cleanup(self):
        game, root, _, _, archive = self.review()
        write_pending = install_stage._write_pending

        def refuse_rollback(directory, names):
            if not names:
                raise OSError(errno.ENOSPC, "cache is out of space")
            write_pending(directory, names)

        with (
            mock.patch.object(deletion, "cancel_copies", side_effect=OSError(errno.EIO, "capture error")),
            mock.patch.object(install_stage, "_write_pending", side_effect=refuse_rollback),
        ):
            failed = self.refused("IO_ERROR", game, root, "everything")
        self.assertEqual(failed.message, "capture error. Cached install reviews are pending cleanup.")
        self.assertTrue(root.is_dir())
        self.assertIn(archive.name, (archive.parent / install_stage._MARKER).read_text())

    def test_install_with_a_verified_copy_can_finish_after_delete_and_reset_waits(self):
        game, root, source, commit, archive = self.review()
        copied, finish = threading.Event(), threading.Event()
        unpack = install_stage._unpack
        move = trash.move

        def use_copy(copy, target):
            copied.set()
            self.assertTrue(finish.wait(PEER))
            unpack(copy, target)

        def move_with_review_fenced(path):
            if path == root:
                self.assertIn(archive.name, (archive.parent / install_stage._MARKER).read_text())
            return move(path)

        with (
            ThreadPoolExecutor(max_workers=1) as pool,
            mock.patch.object(install_stage, "_unpack", side_effect=use_copy),
            mock.patch.object(install_git, "fetch", wraps=install_git.fetch) as fetch,
            mock.patch.object(trash, "move", side_effect=move_with_review_fenced),
        ):
            install = pool.submit(
                installs.install,
                source,
                commit,
                workers=self.workers,
                registry=self.registry,
                games_dir=paths.games_dir(),
                allow_local=True,
            )
            try:
                self.assertTrue(copied.wait(PEER))
                self.assertEqual(reset.clear("games", self.home.data, [])["code"], "GAME_BUSY")
                self.delete(game, root, "everything")
                self.assertFalse(archive.exists())
                self.assertIsNone(install_stage.restore(source, commit, self.staging("after-delete")))
            finally:
                finish.set()
            self.assertEqual(install.result(PEER)["commit"], commit)
        fetch.assert_not_called()


class ChromaticRecords(DeleteCase):
    def test_a_full_delete_leaves_no_page_flash_or_receipt_of_the_game(self):
        game, root = make_installed_game(self.home)
        identity = layout.game_identity(root)
        device = paths.device_dir()
        facts = {**FACTS, "identity": identity}
        device_records.write_page(device, identity, {"requestId": "r-1", "phase": "settled", "outcome": "unknown"})
        device_records.bind(device, "r-1", facts, admission("r-1"), 0)
        device_records.settle(device, finished("r-1", "2099-01-01T00:00:01.000Z"), lambda _identity: True)
        device_records.bind(device, "r-2", facts, admission("r-2"), 0)  # a flash still pending
        other = {**facts, "identity": "cd" * 16}
        device_records.bind(device, "r-3", other, admission("r-3"), 0)
        self.delete(game, root, "everything")
        self.assertIsNone(device_records.page_record(device, identity))
        self.assertIsNone(device_records.last_flashed(device, identity))
        self.assertEqual(device_records.pending(device), ["r-3"])  # another game's stays


if __name__ == "__main__":
    unittest.main()
