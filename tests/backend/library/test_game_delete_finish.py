"""Delete when a step fails part way (backend/library/deletion.py, delete_records.py): a failed last move leaves the
game for Delete to run again, a failed record step does not stop the others or the chats, and a full delete leaves no
Chromatic record of the game."""

import os
import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.hermes import host as hermes_host  # noqa: E402 - the repository root goes on sys.path first
from backend.library import device_records, install_updates, layout  # noqa: E402
from backend.system import paths, trash  # noqa: E402
from tests.backend.library.delete_case import DeleteCase  # noqa: E402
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
