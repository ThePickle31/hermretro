"""A deleted game's image versions (backend/assets/fence.py, the ``library.game_deleted`` listener): the next game in
its folder starts with none of them, whatever key they were filed under, and keeps what it kept after.

Run alone: python -m unittest tests.backend.assets.test_deleted_game
"""

import os
import sys
import time
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.assets import fence, listeners, versions  # noqa: E402 - the repository root goes on sys.path first
from backend.hermes import host  # noqa: E402
from tests.support import isolated_home  # noqa: E402


class DeletedGame(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.base = host._data_dir() / "asset-versions"
        self.root = Path(os.path.realpath(self.home.base)) / "Space Game"
        (self.root / "assets" / "sprites").mkdir(parents=True)
        self.image = self.root / "assets" / "sprites" / "hero.png"
        self.image.write_bytes(b"png")

    def kept(self, folder: Path, name: str, at: float) -> Path:
        folder.mkdir(parents=True, exist_ok=True)
        path = folder / name
        path.write_bytes(b"old")
        os.utime(path, (at, at))
        return path

    def test_the_old_games_versions_are_removed_and_never_shown(self):
        folder = self.base / versions._digest(f"{self.root}\0{self.image}")
        self.kept(folder, "1.png", time.time() - 60)
        listeners.fence_deleted_game(id="a" * 12, root=str(self.root), part="everything")
        self.assertEqual(versions._versions_dir(self.image, self.root), folder)
        self.assertFalse(folder.exists())

    def test_a_fenced_folder_that_cannot_be_removed_is_never_shown(self):
        folder = self.base / versions._digest(f"{self.root}\0{self.image}")
        self.kept(folder, "1.png", time.time() - 60)
        listeners.fence_deleted_game(root=str(self.root))
        os.chmod(folder, 0o500)  # its files cannot be removed
        self.addCleanup(os.chmod, folder, 0o700)
        with self.assertRaises(OSError):
            versions._versions_dir(self.image, self.root)
        with versions._preview_history(self.image, self.root) as folder:
            self.assertIsNone(folder)

    def test_a_renamed_images_versions_too(self):
        renamed = self.root / "assets" / "sprites" / "old-name.png"  # an image the deleted game renamed away
        folder = self.base / versions._digest(f"{self.root}\0{renamed}")
        self.kept(folder, "1.png", time.time() - 60)
        listeners.fence_deleted_game(root=str(self.root))
        self.assertTrue(fence.stale(folder, self.root))
        versions._versions_dir(renamed, self.root)
        self.assertFalse(folder.exists())

    def test_a_path_only_legacy_folder_is_never_adopted(self):
        legacy = self.base / versions._digest(str(self.image))
        self.kept(legacy, "1.png", time.time() - 60)
        listeners.fence_deleted_game(root=str(self.root))
        with mock.patch.object(versions, "AssetOwners", side_effect=AssertionError("asked who holds the image")):
            folder = versions._versions_dir(self.image, self.root)
        self.assertFalse(folder.exists())
        self.assertTrue(legacy.is_dir())

    def test_versions_kept_after_the_fence_stay(self):
        listeners.fence_deleted_game(root=str(self.root))
        folder = self.base / versions._digest(f"{self.root}\0{self.image}")
        self.kept(folder, "2.png", time.time() + 60)
        self.assertEqual(versions._versions_dir(self.image, self.root), folder)
        self.assertTrue((folder / "2.png").is_file())

    def test_another_folder_is_not_fenced(self):
        listeners.fence_deleted_game(root=str(self.root))
        other = self.home.base / "Other"
        self.assertIsNone(fence.fenced_at(other))
        folder = self.base / "x"
        self.kept(folder, "1.png", time.time() - 60)
        self.assertFalse(fence.stale(folder, other))


if __name__ == "__main__":
    unittest.main()
