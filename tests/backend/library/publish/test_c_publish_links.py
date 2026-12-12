"""What a publish of a game written in C reads of the game: its project file, ``src/``, ``assets/`` and ``art/`` listed as
its build lists them (``c_sources``), so a link or a special file anywhere there refuses the publish with what to do,
and nothing outside the game is ever listed or opened. A GB Studio game's publish leaves a link in ``art/`` out, as on
``dev``; a C game's is refused."""

import os
import shutil
import tempfile
import threading
import unittest
from unittest import mock
from pathlib import Path

from backend.catalog import c_sources, release
from backend.library.publish import publish_copy
from tests.backend.library.publish.test_c_ready import ready_c_game
from tests.backend.library.test_c_sources import MIXED_VECTOR, VECTOR_FILES, write
from tests.support import isolated_home, make_c_game, make_game_folder


class Opened:
    """Every folder listed and every file or folder opened while a test runs, by its path: an open relative to a folder
    opened before is resolved through that folder."""

    def __init__(self, test: unittest.TestCase):
        self.paths, held = [], {}
        listing, opening = os.scandir, os.open

        def scandir(path=".", *args):
            self.paths.append(held.get(path, path) if isinstance(path, int) else os.fspath(path))
            return listing(path, *args)

        def open_(path, flags, mode=0o777, *, dir_fd=None):
            full = os.path.join(held[dir_fd], path) if dir_fd in held else os.fspath(path)
            handle = opening(path, flags, mode, dir_fd=dir_fd)
            held[handle] = full
            self.paths.append(full)
            return handle

        for name, stand_in in (("scandir", scandir), ("open", open_)):
            patch = mock.patch.object(os, name, stand_in)
            patch.start()
            test.addCleanup(patch.stop)

    def under(self, folder: Path) -> list[str]:
        real = Path(os.path.realpath(folder))
        return [path for path in self.paths if Path(os.path.realpath(path)).is_relative_to(real)]


class Refused(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base.resolve()
        self.root = ready_c_game(make_c_game(self.base))
        write(self.root, "assets/hero.png", b"png")
        write(self.root, "art/hero.png", b"png")
        self.outside = self.base / "outside"
        write(self.outside, "secret.c", b"int secret;")
        write(self.outside, "deep/more.c", b"int more;")

    def snapshot(self) -> tuple[list[dict], str | None, Opened]:
        opened = Opened(self)
        problems, digest = publish_copy.snapshot(self.root, Path(tempfile.mkdtemp(dir=self.base)))
        return problems, digest, opened

    def assertRefused(self, why: str):
        problems, digest, opened = self.snapshot()
        self.assertEqual(([item["code"] for item in problems], digest), (["SOURCE_UNREADABLE"], None))
        self.assertIn(why, problems[0]["message"])
        self.assertIn(publish_copy.C_REFUSED, problems[0]["message"])
        self.assertNotIn("source files", problems[0]["message"])
        self.assertEqual(opened.under(self.outside), [])

    def test_a_ready_c_game_is_copied_with_its_digest(self):
        problems, digest, opened = self.snapshot()
        self.assertEqual((problems, digest is not None), ([], True))
        self.assertEqual(opened.under(self.outside), [])

    def test_src_linked_outside(self):
        shutil.rmtree(self.root / "src")
        (self.root / "src").symlink_to(self.outside, target_is_directory=True)
        self.assertRefused("src is a link")

    def test_a_linked_file_inside_src(self):
        (self.root / "src" / "secret.c").symlink_to(self.outside / "secret.c")
        self.assertRefused("src/secret.c is a link")

    def test_a_linked_folder_inside_assets(self):
        (self.root / "assets" / "deep").symlink_to(self.outside / "deep", target_is_directory=True)
        self.assertRefused("assets/deep is a link")

    def test_a_dangling_link(self):
        (self.root / "src" / "gone.c").symlink_to(self.outside / "missing.c")
        self.assertRefused("src/gone.c is a link")

    def test_gbdk_json_linked_outside(self):
        (self.root / "gbdk.json").unlink()
        (self.root / "gbdk.json").symlink_to(self.outside / "secret.c")
        self.assertRefused("gbdk.json is a link")

    def test_a_link_in_art(self):
        (self.root / "art" / "secret.c").symlink_to(self.outside / "secret.c")
        self.assertRefused("art/secret.c is a link")

    def test_a_fifo_is_never_opened(self):
        for name in ("src/pipe.c", "art/pipe.png"):
            with self.subTest(name):
                fifo = self.root / name
                os.mkfifo(fifo)
                answers = []
                walk = threading.Thread(target=lambda found=answers: found.append(self.snapshot()), daemon=True)
                walk.start()
                walk.join(30)
                if walk.is_alive():
                    os.close(os.open(fifo, os.O_WRONLY | os.O_NONBLOCK))
                    self.fail("the publish opened the FIFO")
                [(problems, digest, opened)] = answers
                self.assertEqual(([item["code"] for item in problems], digest), (["SOURCE_UNREADABLE"], None))
                self.assertIn(f"{name} is a link or not a regular file", problems[0]["message"])
                self.assertNotIn(str(fifo), opened.paths)
                fifo.unlink()

    def test_a_fifo_for_gbdk_json_is_never_opened_and_is_not_missing_source(self):
        (self.root / "gbdk.json").unlink()
        for name in ("gbdk.json", "GBDK.JSON"):
            with self.subTest(name):
                fifo = self.root / name
                os.mkfifo(fifo)
                answers = []
                walk = threading.Thread(target=lambda into=answers: into.append(self.snapshot()), daemon=True)
                walk.start()
                walk.join(30)
                if walk.is_alive():
                    os.close(os.open(fifo, os.O_WRONLY | os.O_NONBLOCK))
                    self.fail("the publish opened the FIFO")
                [(problems, digest, opened)] = answers
                self.assertEqual(([item["code"] for item in problems], digest), (["SOURCE_UNREADABLE"], None))
                self.assertEqual(problems[0]["path"], name)
                self.assertIn(f"{name} is not a regular file", problems[0]["message"])
                self.assertIn(publish_copy.C_REFUSED, problems[0]["message"])
                self.assertNotIn(str(fifo), opened.paths)
                fifo.unlink()

    def test_a_file_past_the_builds_limit_is_refused(self):
        big = write(self.root, "assets/big.bin", b"")
        os.truncate(big, c_sources.MAX_FILE_BYTES + 1)
        problems, digest, _opened = self.snapshot()
        self.assertEqual(([item["code"] for item in problems], digest), (["FILE_TOO_LARGE"], None))


class CopiedDigest(unittest.TestCase):
    def test_a_gbdk_json_in_capitals_is_published_and_held_under_its_name(self):
        root = isolated_home(self).base.resolve() / "vector"
        for name, data in VECTOR_FILES.items():
            write(root, name, data)
        if "GBDK.JSON" not in os.listdir(root):
            self.skipTest("this filesystem does not keep the case of GBDK.JSON")
        self.assertIn("GBDK.JSON", release.files(root, source=True))
        problems, digest = publish_copy.snapshot(root, root.parent / "copy")
        self.assertEqual((problems, digest), ([], MIXED_VECTOR), "the engine's digest of the same files")
        self.assertIn("GBDK.JSON", os.listdir(root.parent / "copy"))


class GBStudioArt(unittest.TestCase):
    def test_a_gb_studio_publish_leaves_a_link_in_art_out(self):
        base = isolated_home(self).base.resolve()
        root = make_game_folder(base / "space", source=True)
        write(root, "art/hero.png", b"png")
        (root / "art" / "linked.png").symlink_to(root / "art" / "hero.png")
        problems, digest = publish_copy.snapshot(root, base / "copy")
        self.assertEqual(problems, [])
        self.assertIsNotNone(digest)
        self.assertIn("art/hero.png", release.files(root, source=True))
        self.assertNotIn("art/linked.png", release.files(root, source=True))


if __name__ == "__main__":
    unittest.main()
