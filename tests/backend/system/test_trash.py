"""backend/system/trash.py: the freedesktop trash (run on any POSIX system, under the test's own XDG_DATA_HOME) and
macOS's NSFileManager call (injected, or its messages through a fake sender: no test touches the real trash)."""

import ctypes
import os
import stat
import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.system import trash  # noqa: E402 - the repository root goes on sys.path first
from backend.system.trash import Freedesktop, TrashError  # noqa: E402
from tests.support import isolated_home  # noqa: E402


class FreedesktopCase(unittest.TestCase):
    """The freedesktop trash on any system: ``trash.destination`` and ``trash.move`` reach it on macOS too, never the
    system's own trash."""

    def setUp(self):
        self.home = isolated_home(self)
        patch = mock.patch.object(trash, "_system", lambda: Freedesktop)
        patch.start()
        self.addCleanup(patch.stop)


class HomeTrash(FreedesktopCase):
    def setUp(self):
        super().setUp()
        self.trash = Path(os.environ["XDG_DATA_HOME"]) / "Trash"
        self.games = self.home.base / "games"
        self.games.mkdir()

    def game(self, name="Space Game") -> Path:
        folder = self.games / name
        (folder / "build").mkdir(parents=True)
        (folder / "build" / "game.gbc").write_bytes(b"rom")
        return folder

    def test_a_folder_goes_to_the_home_trash_with_its_record(self):
        folder = self.game()
        self.assertEqual(Freedesktop.destination(folder), self.trash)
        self.assertFalse(self.trash.exists())  # a probe makes nothing
        moved = Freedesktop.move(folder)
        self.assertEqual(moved, self.trash / "files" / "Space Game")
        self.assertFalse(folder.exists())
        self.assertEqual((moved / "build" / "game.gbc").read_bytes(), b"rom")
        info = (self.trash / "info" / "Space Game.trashinfo").read_text()
        lines = info.splitlines()
        self.assertEqual(lines[0], "[Trash Info]")
        self.assertEqual(lines[1], "Path=" + str(folder).replace(" ", "%20"))
        self.assertRegex(lines[2], r"^DeletionDate=\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d$")
        for made in (self.trash, self.trash / "info", self.trash / "files"):
            self.assertEqual(stat.S_IMODE(made.stat().st_mode), 0o700)

    def test_a_file_goes_onto_its_own_placeholder(self):
        rom = self.game() / "build" / "game.gbc"
        moved = Freedesktop.move(rom)
        self.assertEqual(moved.read_bytes(), b"rom")
        self.assertFalse(rom.exists())

    def test_a_clash_on_either_name_takes_the_next_and_replaces_nothing(self):
        Freedesktop._trash_for(self.game(), make=True)  # makes the trash
        (self.trash / "info" / "Space Game.trashinfo").write_text("someone else's")
        (self.trash / "files" / "Space Game.2").mkdir()
        (self.trash / "files" / "Space Game.2" / "theirs").write_text("keep")
        moved = Freedesktop.move(self.games / "Space Game")
        self.assertEqual(moved.name, "Space Game.3")
        self.assertEqual((self.trash / "info" / "Space Game.trashinfo").read_text(), "someone else's")
        self.assertEqual((self.trash / "files" / "Space Game.2" / "theirs").read_text(), "keep")
        self.assertFalse((self.trash / "info" / "Space Game.2.trashinfo").exists())  # released with its clash
        self.assertTrue((self.trash / "info" / "Space Game.3.trashinfo").is_file())

    def test_a_rename_that_fails_leaves_no_record_or_placeholder(self):
        folder = self.game()
        with mock.patch.object(trash.os, "rename", side_effect=OSError(18, "Invalid cross-device link")):
            with self.assertRaises(TrashError) as failed:
                Freedesktop.move(folder)
        self.assertEqual(failed.exception.code, "TRASH_FAILED")
        self.assertTrue(folder.is_dir())
        self.assertEqual(os.listdir(self.trash / "info"), [])
        self.assertEqual(os.listdir(self.trash / "files"), [])

    def test_a_reservation_that_cannot_be_removed_again_is_named_with_the_systems_reason(self):
        folder = self.game()
        read_only = OSError(30, "Read-only file system")  # the disk turned read-only after the name was reserved
        with (
            mock.patch.object(trash.os, "rename", side_effect=read_only),
            mock.patch.object(trash.os, "rmdir", side_effect=read_only),
            mock.patch.object(trash.os, "unlink", side_effect=read_only),
            self.assertRaises(TrashError) as failed,
        ):
            Freedesktop.move(folder)
        self.assertEqual(failed.exception.code, "TRASH_FAILED")
        self.assertEqual(
            failed.exception.message,
            f"{folder} could not be moved to the trash (Read-only file system). Left empty in the trash: "
            f"{self.trash / 'files' / 'Space Game'}, {self.trash / 'info' / 'Space Game.trashinfo'}.",
        )
        self.assertTrue(folder.is_dir())

    def test_a_disk_error_while_reserving_a_name_leaves_no_record_or_placeholder(self):
        class Full:  # the record's file is made, then the disk is full
            def __init__(self, handle, _mode):
                self.handle = handle

            def __enter__(self):
                return self

            def __exit__(self, *_failure):
                os.close(self.handle)

            def write(self, _data):
                raise OSError(28, "No space left on device")

        folder = self.game()
        for failing in (
            mock.patch.object(trash.os, "fdopen", Full),
            mock.patch.object(trash, "_placeholder", side_effect=OSError(28, "No space left on device")),
        ):
            with failing, self.assertRaises(TrashError) as failed:
                Freedesktop.move(folder)
            self.assertEqual(failed.exception.code, "TRASH_FAILED")
            self.assertIn("No space left on device", failed.exception.message)
            self.assertTrue(folder.is_dir())
            self.assertEqual(os.listdir(self.trash / "info"), [])
            self.assertEqual(os.listdir(self.trash / "files"), [])

    def test_the_home_trash_must_be_the_users_own_no_one_elses_to_write_and_no_link(self):
        Freedesktop._trash_for(self.game(), make=True)
        os.chmod(self.trash, 0o755)  # a desktop's own home trash: only its owner writes to it
        self.assertTrue(trash.destination(self.games / "Space Game")["ok"])
        os.chmod(self.trash, 0o775)
        self.assertEqual(trash.destination(self.games / "Space Game")["code"], "NO_TRASH")
        os.chmod(self.trash, 0o700)
        (self.trash / "files").rename(self.home.base / "elsewhere")
        (self.trash / "files").symlink_to(self.home.base / "elsewhere")
        with self.assertRaises(TrashError) as refused:
            Freedesktop.move(self.games / "Space Game")
        self.assertEqual(refused.exception.code, "NO_TRASH")
        self.assertTrue((self.games / "Space Game").is_dir())

    def test_a_link_is_moved_as_the_link(self):
        target = self.game()
        link = self.games / "Link"
        link.symlink_to(target)
        moved = Freedesktop.move(link)
        self.assertTrue(moved.is_symlink())
        self.assertTrue(target.is_dir())


class TopDirectoryTrash(FreedesktopCase):
    """A path on another disk than the home trash goes to that disk's own trash."""

    def setUp(self):
        super().setUp()
        self.top = self.home.base / "disk"
        (self.top / "games" / "Space Game").mkdir(parents=True)
        self.game = self.top / "games" / "Space Game"
        for patch in (
            mock.patch.object(trash, "_device", lambda _path: -1),  # the home trash is on another disk
            mock.patch.object(trash, "mount_point", lambda _path: self.top),
        ):
            patch.start()
            self.addCleanup(patch.stop)

    def test_the_users_folder_of_a_sticky_shared_trash(self):
        shared = self.top / ".Trash"
        shared.mkdir()
        os.chmod(shared, 0o1777)
        moved = Freedesktop.move(self.game)
        self.assertEqual(moved, shared / str(os.getuid()) / "files" / "Space Game")
        info = (shared / str(os.getuid()) / "info" / "Space Game.trashinfo").read_text()
        self.assertIn("Path=games/Space%20Game\n", info)  # relative to the disk's top directory

    def test_a_shared_trash_without_the_sticky_bit_is_passed_over(self):
        (self.top / ".Trash").mkdir()
        moved = Freedesktop.move(self.game)
        self.assertEqual(moved, self.top / f".Trash-{os.getuid()}" / "files" / "Space Game")

    def test_an_unusable_users_folder_in_the_shared_trash_falls_back(self):
        shared = self.top / ".Trash"
        (shared / str(os.getuid())).mkdir(parents=True)
        os.chmod(shared, 0o1777)
        os.chmod(shared / str(os.getuid()), 0o777)
        self.assertEqual(Freedesktop.destination(self.game), self.top / f".Trash-{os.getuid()}")

    def test_a_disk_that_keeps_no_owner_or_mode_has_no_trash(self):
        real_lstat = os.lstat

        def lstat(path, *args, **kwargs):
            info = real_lstat(path, *args, **kwargs)
            if ".Trash" in str(path):  # what exFAT reports: every folder open to everyone
                return os.stat_result((info.st_mode | 0o077, *tuple(info)[1:]))
            return info

        with mock.patch.object(trash.os, "lstat", lstat):
            with self.assertRaises(TrashError) as refused:
                Freedesktop.move(self.game)  # the probe cannot know before the trash is made
            answer = trash.destination(self.game)  # once made, it says so too
        self.assertEqual(refused.exception.code, "NO_TRASH")
        self.assertEqual(answer["code"], "NO_TRASH")
        self.assertTrue(self.game.is_dir())


class MacTrash(unittest.TestCase):
    def setUp(self):
        self.calls = mock.Mock()
        patch = mock.patch.object(trash.Mac, "foundation", self.calls)
        patch.start()
        self.addCleanup(patch.stop)
        platform = mock.patch.object(trash.sys, "platform", "darwin")
        platform.start()
        self.addCleanup(platform.stop)

    def test_the_system_moves_it_and_says_where(self):
        self.calls.trash.return_value = ("/Volumes/Games/.Trashes/501/Space Game", None)
        self.assertEqual(trash.move(Path("/games/Space Game")), Path("/Volumes/Games/.Trashes/501/Space Game"))
        self.calls.trash.assert_called_once_with("/games/Space Game")

    def test_a_failure_says_what_the_system_said_and_moves_nothing(self):
        self.calls.trash.return_value = (None, "The volume does not support a trash.")
        with self.assertRaises(TrashError) as failed:
            trash.move(Path("/games/Space Game"))
        self.assertEqual(failed.exception.code, "TRASH_FAILED")
        self.assertIn("does not support a trash", failed.exception.message)

    def test_a_volume_with_no_trash_is_no_trash(self):
        self.calls.trash_folder.return_value = (None, "No trash on this volume.")
        self.assertEqual(trash.destination(Path("/Volumes/Card/game"))["code"], "NO_TRASH")
        self.calls.trash_folder.return_value = ("/Volumes/Card/.Trashes/501", None)
        self.assertEqual(
            trash.destination(Path("/Volumes/Card/game")), {"ok": True, "trash": "/Volumes/Card/.Trashes/501"}
        )


class MacProbe(unittest.TestCase):
    """The real Foundation adapter's messages, through a fake Objective-C sender (no runtime is loaded)."""

    def test_the_probe_asks_for_the_trash_with_create_no(self):
        sent = []
        answers = {
            b"URLForDirectory:inDomain:appropriateForURL:create:error:": 4,
            b"UTF8String": b"/Volumes/Card/.Trashes/501",
        }

        def send(_restype, _receiver, selector, *arguments):
            sent.append((selector, arguments))
            return answers.get(selector, 1)

        foundation = trash._Foundation.__new__(trash._Foundation)
        foundation.objc, foundation.send = mock.Mock(), send
        self.assertEqual(foundation.trash_folder("/Volumes/Card/game"), ("/Volumes/Card/.Trashes/501", None))
        probe = [arguments for selector, arguments in sent if selector.startswith(b"URLForDirectory:")]
        self.assertEqual(len(probe), 1)
        self.assertEqual(probe[0][3], (ctypes.c_bool, False))  # create:NO: a probe makes no trash folder


if __name__ == "__main__":
    unittest.main()
