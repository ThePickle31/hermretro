"""An installed game's edited copy keeps its images' kept versions when it moves to a folder of its own
(backend/assets/moved.py, the ``library.game_moved`` listener).

Run alone: python -m unittest tests.backend.assets.test_moved_game
"""

import os
import sys
import time
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.assets import fence, listeners, versions  # noqa: E402 - the repository root goes on sys.path first
from backend.hermes import host  # noqa: E402
from tests.support import isolated_home  # noqa: E402


class MovedGame(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.base = host._data_dir() / "asset-versions"

    def folder(self, root, image):
        root, image = os.path.realpath(root), os.path.realpath(image)
        return self.base / versions._digest(f"{root}\0{image}")

    def test_the_versions_follow_the_remix_and_the_old_place_starts_clean(self):
        old_root, new_root = self.home.base / "Space Game", self.home.base / "Space Game (edited)"
        (new_root / "assets" / "sprites").mkdir(parents=True)
        (old_root / "assets" / "sprites").mkdir(parents=True)  # the update now in the old place
        image = new_root / "assets" / "sprites" / "hero.png"
        image.write_bytes(b"png")
        (old_root / "assets" / "sprites" / "hero.png").write_bytes(b"theirs")
        kept = self.folder(old_root, old_root / "assets" / "sprites" / "hero.png")
        kept.mkdir(parents=True)
        (kept / "1.png").write_bytes(b"v1")
        listeners.follow_moved_game(old="a" * 12, new="b" * 12, old_root=str(old_root), new_root=str(new_root))
        self.assertTrue((self.folder(new_root, image) / "1.png").is_file())
        self.assertFalse(kept.exists())

    def test_an_image_with_versions_of_its_own_keeps_them(self):
        old_root, new_root = self.home.base / "a", self.home.base / "b"
        (new_root).mkdir()
        image = new_root / "x.png"
        image.write_bytes(b"png")
        for folder in (self.folder(old_root, old_root / "x.png"), self.folder(new_root, image)):
            folder.mkdir(parents=True)
        listeners.follow_moved_game(old_root=str(old_root), new_root=str(new_root))
        self.assertTrue(self.folder(old_root, old_root / "x.png").is_dir())

    def test_a_deleted_games_versions_at_the_old_place_never_follow(self):
        old_root, new_root = self.home.base / "Space Game", self.home.base / "Space Game (edited)"
        (new_root / "assets").mkdir(parents=True)
        image = new_root / "assets" / "hero.png"
        image.write_bytes(b"png")
        kept = self.folder(old_root, old_root / "assets" / "hero.png")  # left by a game deleted from that folder
        kept.mkdir(parents=True)
        (kept / "1.png").write_bytes(b"v1")
        os.utime(kept / "1.png", (time.time() - 60,) * 2)
        fence.fence(os.path.realpath(old_root), time.time())
        listeners.follow_moved_game(old="a" * 12, new="b" * 12, old_root=str(old_root), new_root=str(new_root))
        self.assertFalse(self.folder(new_root, image).exists())

    def test_versions_moved_into_a_fenced_place_are_the_moved_games_and_move_back(self):
        old_root, new_root = self.home.base / "Space Game", self.home.base / "Space Game (edited)"
        (new_root / "assets").mkdir(parents=True)
        image = new_root / "assets" / "hero.png"
        image.write_bytes(b"png")
        kept = self.folder(old_root, old_root / "assets" / "hero.png")
        kept.mkdir(parents=True)
        (kept / "1.png").write_bytes(b"v1")
        os.utime(kept / "1.png", (time.time() - 60,) * 2)  # kept before another game was deleted from the new place
        left = self.folder(new_root, new_root / "assets" / "foe.png")  # that deleted game's, at the new place
        left.mkdir(parents=True)
        (left / "1.png").write_bytes(b"theirs")
        os.utime(left / "1.png", (time.time() - 60,) * 2)
        fence.fence(os.path.realpath(new_root), time.time() - 30)
        (new_root / "assets" / "foe.png").write_bytes(b"png")
        listeners.follow_moved_game(old_root=str(old_root), new_root=str(new_root))
        moved = self.folder(new_root, image)
        self.assertFalse(fence.stale(moved, Path(os.path.realpath(new_root))))
        self.assertEqual(versions._kept_versions(moved), [moved / "1.png"])
        # the game goes back (Keep both undone): its versions with it, the deleted game's never
        (old_root / "assets").mkdir(parents=True)
        for name in ("hero.png", "foe.png"):
            os.rename(new_root / "assets" / name, old_root / "assets" / name)
        listeners.follow_moved_game(old_root=str(new_root), new_root=str(old_root))
        self.assertEqual(versions._kept_versions(kept), [kept / "1.png"])
        self.assertTrue(left.is_dir())
        self.assertFalse(self.folder(old_root, old_root / "assets" / "foe.png").exists())

    def test_a_deleted_games_versions_of_the_same_image_never_block_the_moved_ones(self):
        old_root, new_root = self.home.base / "Space Game", self.home.base / "Space Game (edited)"
        (new_root / "assets").mkdir(parents=True)
        image = new_root / "assets" / "hero.png"
        image.write_bytes(b"png")
        kept = self.folder(old_root, old_root / "assets" / "hero.png")
        kept.mkdir(parents=True)
        (kept / "2.png").write_bytes(b"mine")
        left = self.folder(new_root, image)  # an earlier remix's, deleted from the folder this one gets
        left.mkdir(parents=True)
        (left / "1.png").write_bytes(b"theirs")
        os.utime(left / "1.png", (time.time() - 60,) * 2)
        fence.fence(os.path.realpath(new_root), time.time() - 30)
        listeners.follow_moved_game(old_root=str(old_root), new_root=str(new_root))
        moved = self.folder(new_root, image)
        self.assertEqual([path.read_bytes() for path in versions._kept_versions(moved)], [b"mine"])
        self.assertFalse(kept.exists(), "nothing of the edited copy's is left for the game that takes its old folder")

    def test_a_claim_never_writes_through_a_link(self):
        folder, target = self.base / "versions", self.home.base / "elsewhere.txt"
        folder.mkdir(parents=True)
        target.write_text("kept")
        os.utime(target, (1, 1))
        (folder / fence.CLAIMED).symlink_to(target)
        with self.assertRaises(OSError):
            fence.claim(folder)
        self.assertEqual((target.read_text(), target.stat().st_mtime), ("kept", 1))
        (folder / fence.CLAIMED).unlink()
        os.link(target, folder / fence.CLAIMED)  # a hard link to the same file
        with self.assertRaises(OSError):
            fence.claim(folder)
        self.assertEqual((target.read_text(), target.stat().st_mtime), ("kept", 1))
        linked = self.base / "linked"
        linked.symlink_to(self.home.base, target_is_directory=True)
        with self.assertRaises(OSError):
            fence.claim(linked)
        self.assertFalse((self.home.base / fence.CLAIMED).exists())

    def test_a_claim_is_newer_than_the_fence(self):
        folder = self.base / "versions"
        folder.mkdir(parents=True)
        (folder / "1.png").write_bytes(b"v1")
        os.utime(folder / "1.png", (time.time() - 60,) * 2)
        fence.fence(str(self.home.base), time.time() - 30)
        self.assertTrue(fence.stale(folder, self.home.base))
        fence.claim(folder)
        os.utime(folder / fence.CLAIMED, (time.time() - 90,) * 2)  # an old mark, claimed again
        fence.claim(folder)
        self.assertFalse(fence.stale(folder, self.home.base))


if __name__ == "__main__":
    unittest.main()
