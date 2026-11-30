"""What Delete may move (backend/library/deletion.py): the previous version only while it is this installed game's
alone, never through a link on its way from the games folder or with a library game inside it, and a plan that makes
no trash folder and probes none for a game it refuses."""

import os
import shutil
import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import device_records, install_updates, layout  # noqa: E402 - the repository root goes on sys.path first
from backend.system import paths, trash  # noqa: E402
from tests.backend.library.delete_case import DeleteCase  # noqa: E402
from tests.support import make_installed_game, make_library_game  # noqa: E402


class SharedSlot(DeleteCase):
    def test_a_copy_of_an_installed_game_leaves_its_previous_version_and_records(self):
        original, root = make_installed_game(self.home)
        identity = layout.game_identity(root)
        slot = self.slot(root)
        copy = root.parent / "Copy"
        shutil.copytree(root, copy)
        copied = self.registry.upsert(str(copy))["id"]
        with install_updates._changing() as data:
            data[identity] = {"attemptAt": 1, "seen": None}
        device_records.write_page(paths.device_dir(), identity, {"requestId": "r-1", "phase": "settled"})
        done = self.delete(copied, copy, "everything")
        self.assertEqual(done["trashed"], [str(copy)])
        self.assertTrue(slot.is_dir())  # the original's Go back
        self.assertIn(identity, install_updates.read())
        self.assertIsNotNone(device_records.page_record(paths.device_dir(), identity))
        self.assertIsNotNone(self.registry.get(original))

    def test_a_game_of_the_users_own_never_takes_a_previous_version(self):
        game, root = make_library_game(self.home)
        layout.write_state(root, layout.IDENTITY_FILE, {"id": "ab" * 16})
        slot = self.slot(root)
        done = self.delete(game, root, "everything")
        self.assertEqual(done["trashed"], [str(root)])
        self.assertTrue(slot.is_dir())


class SlotBoundary(DeleteCase):
    def test_a_link_on_the_way_to_the_previous_version_is_refused(self):
        game, root = make_installed_game(self.home)
        slot = self.slot(root)
        installs = slot.parent.parent
        outside = self.home.base / "outside"
        installs.rename(outside)
        installs.symlink_to(outside)
        plan = self.plan(game, root)
        self.assertEqual(plan["choices"], [{"part": "everything", "ok": False, "code": "OUTSIDE_GAMES"}])
        self.refused("OUTSIDE_GAMES", game, root, "everything")
        self.assertTrue((outside / slot.parent.name / slot.name).is_dir())
        self.assertTrue(root.is_dir())

    def test_a_library_game_inside_the_previous_version_is_refused(self):
        game, root = make_installed_game(self.home)
        slot = self.slot(root)
        (slot / "inner.gbsproj").write_text("{}")
        self.registry.upsert(str(slot))
        self.refused("NESTED_GAME", game, root, "everything")
        self.assertTrue(slot.is_dir())


class Probe(DeleteCase):
    def test_a_plan_makes_no_trash_folder(self):
        game, root = make_library_game(self.home)
        home_trash = Path(os.environ["XDG_DATA_HOME"]) / "Trash"
        self.assertFalse(home_trash.exists())
        self.assertEqual(self.plan(game, root)["trash"], {"ok": True})
        self.assertFalse(home_trash.exists())
        self.delete(game, root, "everything")
        self.assertTrue((home_trash / "files" / root.name).is_dir())

    def test_a_refused_game_is_not_probed(self):
        elsewhere = self.home.base / "mine" / "Game"
        elsewhere.mkdir(parents=True)
        (elsewhere / "game.gbsproj").write_text("{}")
        entry = self.registry.upsert(str(elsewhere))
        with mock.patch.object(trash, "destination", side_effect=AssertionError("probed")):
            self.assertEqual(self.plan(entry["id"], elsewhere)["choices"][0]["code"], "OUTSIDE_GAMES")


if __name__ == "__main__":
    unittest.main()
