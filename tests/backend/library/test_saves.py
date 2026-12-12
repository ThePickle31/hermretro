import os
import stat
import unittest
from pathlib import Path
from unittest import mock

from backend import library
from backend.library import games
from backend.player import captures_paused
from backend.system import paths
from tests.support import isolated_home

SAVE = b"\7" * 8192


class Saves(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.registry = games.Registry(paths.library_dir())
        self.root = self.game("comet")
        self.gid = self.registry.upsert(str(self.root))["id"]
        self.saves = paths.library_dir() / "saves"

    def game(self, name: str) -> Path:
        root = self.base / name
        root.mkdir()
        (root / f"{name}.gbsproj").write_text("{}")
        return root

    def keep(self, data=SAVE, identifier=None):
        identifier = identifier or self.gid
        revision = library.battery_save(self.registry, identifier)[1]
        return library.keep_battery_save(self.registry, identifier, data, revision, library.save_epoch())

    def test_the_save_moves_with_its_game_and_back(self):
        self.keep()
        moved = self.root.rename(self.base / "comet-edited")
        old, new = self.registry.move(str(self.root), str(moved))
        self.assertEqual(library.battery_save(self.registry, new)[0], SAVE)
        self.assertFalse((self.saves / f"{old}.sav").exists())
        moved.rename(self.root)
        self.registry.move(str(moved), str(self.root))
        self.assertEqual(library.battery_save(self.registry, old)[0], SAVE)
        self.assertFalse((self.saves / f"{new}.sav").exists())

    def test_a_move_the_library_could_not_record_leaves_the_save_with_its_game(self):
        self.keep()
        moved = self.root.rename(self.base / "comet-edited")
        with mock.patch.object(games.Registry, "_save", side_effect=OSError("disk full")):
            with self.assertRaises(OSError):
                self.registry.move(str(self.root), str(moved))
        self.assertEqual((self.saves / f"{self.gid}.sav").read_bytes(), SAVE)

    def test_an_upload_read_before_a_delete_or_the_games_reset_publishes_nothing_after_it(self):
        revision, epoch = library.battery_save(self.registry, self.gid)[1], library.save_epoch()
        self.registry.remove(self.gid)
        with self.assertRaises(library.SaveChanged):
            library.keep_battery_save(self.registry, self.gid, SAVE, revision, epoch)
        self.registry.upsert(str(self.root))
        revision, epoch = library.battery_save(self.registry, self.gid)[1], library.save_epoch()
        with captures_paused(saves=True):
            pass
        with self.assertRaises(library.SaveChanged):
            library.keep_battery_save(self.registry, self.gid, SAVE, revision, epoch)
        self.assertFalse(self.saves.exists())

    def test_clearing_logs_and_captures_leaves_an_open_players_save_alone(self):
        revision, epoch = library.battery_save(self.registry, self.gid)[1], library.save_epoch()
        with captures_paused():
            pass
        library.keep_battery_save(self.registry, self.gid, SAVE, revision, epoch)
        self.assertEqual(library.battery_save(self.registry, self.gid)[0], SAVE)

    def test_no_save_is_read_written_or_removed_through_a_link(self):
        outside = self.base / "outside"
        outside.mkdir()
        (outside / f"{self.gid}.sav").write_bytes(b"secret")
        self.saves.symlink_to(outside)
        self.assertIsNone(library.battery_save(self.registry, self.gid))
        with self.assertRaises(OSError):
            library.keep_battery_save(self.registry, self.gid, SAVE, "0" * 64, library.save_epoch())
        with self.assertRaises(OSError):
            self.registry.remove(self.gid)
        self.assertEqual((outside / f"{self.gid}.sav").read_bytes(), b"secret")
        self.registry.upsert(str(self.root))
        self.saves.unlink()
        self.saves.mkdir()
        (self.saves / f"{self.gid}.sav").symlink_to(outside / f"{self.gid}.sav")
        self.assertEqual(library.battery_save(self.registry, self.gid)[0], b"")
        self.keep()
        self.assertEqual((outside / f"{self.gid}.sav").read_bytes(), b"secret")
        os.link(self.saves / f"{self.gid}.sav", outside / "second-name")
        self.assertEqual(library.battery_save(self.registry, self.gid)[0], b"")

    def test_saves_are_this_users_alone(self):
        self.saves.mkdir(mode=0o755)
        self.saves.chmod(0o755)
        previous = os.umask(0o022)
        self.addCleanup(os.umask, previous)
        self.keep()
        self.assertEqual(stat.S_IMODE(self.saves.stat().st_mode), 0o700)
        self.assertEqual(stat.S_IMODE((self.saves / f"{self.gid}.sav").stat().st_mode), 0o600)
