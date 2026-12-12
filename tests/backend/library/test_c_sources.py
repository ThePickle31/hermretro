"""A C game's sources are read as the engine stages them (backend/catalog/c_sources.py, engine/src/build/c-sources.js):
its project file under the name it has, src/ and assets/, no link followed, no special file opened, the engine's limits
checked before anything is hashed. Where the engine refuses to build, there is no source digest, so its ROM is never
called current."""

import hashlib
import os
import shutil
import threading
import unittest
from pathlib import Path
from unittest import mock

from backend.catalog import c_sources, freshness, games, pipeline
from tests.support import isolated_home, make_c_game, make_rom, recorded_build

MIB = 1024 * 1024
# tests/engine/c-build-sources.test.mjs: the library's fixed value, over the project file's real name GBDK.JSON.
MIXED_VECTOR = "1552b2182a6373e1744a7c4eb457d8254aa3618c86672067f18b17fefc566fae"
VECTOR_FILES = {
    "src/é.c": b"int e;",
    "GBDK.JSON": b"{}",
    "src/a/z.c": b"int z;",
    "assets/tiles.bin": bytes([0, 1]),
    "src/a.s": b"; a",
}


def write(root: Path, name: str, data: bytes = b"x") -> Path:
    path = root / name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    return path


class Reads:
    """Every folder listed and every file opened while a test runs, by its path."""

    def __init__(self, test: unittest.TestCase):
        self.paths = []
        listing, opening = os.scandir, os.open

        def scandir(path=".", *args):
            self.paths.append(os.fspath(path))
            return listing(path, *args)

        def open_(path, *args, **kwargs):
            self.paths.append(os.fspath(path))
            return opening(path, *args, **kwargs)

        for name, stand_in in (("scandir", scandir), ("open", open_)):
            patch = mock.patch.object(os, name, stand_in)
            patch.start()
            test.addCleanup(patch.stop)

    def under(self, folder: Path) -> list[str]:
        real = Path(os.path.realpath(folder))
        return [path for path in self.paths if Path(os.path.realpath(path)).is_relative_to(real)]


class MixedCaseProjectFile(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base.resolve()
        self.root = self.base / "vector"
        for name, data in VECTOR_FILES.items():
            write(self.root, name, data)
        if "GBDK.JSON" not in os.listdir(self.root):
            self.skipTest("this filesystem does not keep the case of GBDK.JSON")
        write(self.root, "build/game.gbc", make_rom())
        self.registry = games.Registry(self.base / "lib")
        self.game = self.registry.upsert(str(self.root))["id"]

    def build(self) -> dict:
        rom = self.root / "build" / "game.gbc"
        sha256 = hashlib.sha256(rom.read_bytes()).hexdigest()
        structured = {"success": True, "builder": "gbdk", "outputPath": str(rom), "rom": {"sha256": sha256}}
        self.registry.observe(
            "rom_build",
            {},
            structured,
            False,
            lane_root=str(self.root),
            conversation_id="c",
            build_sources=MIXED_VECTOR,
        )
        return self.registry.get(self.game)["lastBuild"]

    def test_the_digest_names_the_project_file_as_the_disk_does(self):
        self.assertEqual(freshness.source_digest(self.root), MIXED_VECTOR)
        self.assertEqual(freshness.source_files(self.root)[0], self.root / "GBDK.JSON")

    def test_the_rom_is_current_after_a_build_and_stale_after_an_edit(self):
        last = self.build()
        self.assertIsNone(pipeline.rom_state(self.root, last)["problem"])
        self.assertIsNone(pipeline.gate("chromatic_present_game", self.root, last))
        write(self.root, "GBDK.JSON", b'{"name": "Dot"}')
        self.assertEqual(pipeline.rom_state(self.root, last)["problem"], pipeline.CHANGED)
        self.assertEqual(pipeline.gate("chromatic_present_game", self.root, last)["code"], "BUILD_FIRST")


class Links(unittest.TestCase):
    """A link anywhere the build reads: no digest, and nothing it points to is listed or opened."""

    def setUp(self):
        self.base = isolated_home(self).base.resolve()
        self.root = make_c_game(self.base)
        self.outside = self.base / "outside"
        write(self.outside, "secret.c", b"int secret;")
        write(self.outside, "deep/more.c", b"int more;")
        self.last = recorded_build(self.root)
        self.assertIsNotNone(self.last["sources"])

    def assertRefused(self):
        reads = Reads(self)
        self.assertIsNone(freshness.c_source_digest(self.root, cached=True))
        self.assertIsNone(freshness.source_digest(self.root))
        self.assertIsNone(freshness.c_build_files(self.root))
        self.assertEqual(pipeline.rom_state(self.root, self.last)["problem"], pipeline.UNBUILDABLE)
        self.assertEqual(reads.under(self.outside), [])

    def test_src_linked_outside(self):
        shutil.rmtree(self.root / "src")
        (self.root / "src").symlink_to(self.outside, target_is_directory=True)
        self.assertRefused()

    def test_assets_linked_outside(self):
        (self.root / "assets").symlink_to(self.outside, target_is_directory=True)
        self.assertRefused()

    def test_a_linked_file_inside_src(self):
        (self.root / "src" / "secret.c").symlink_to(self.outside / "secret.c")
        self.assertRefused()

    def test_a_linked_folder_inside_src(self):
        (self.root / "src" / "deep").symlink_to(self.outside / "deep", target_is_directory=True)
        self.assertRefused()

    def test_a_dangling_link(self):
        (self.root / "src" / "gone.c").symlink_to(self.outside / "missing.c")
        self.assertRefused()

    def test_a_fifo_is_never_opened(self):
        fifo = self.root / "src" / "pipe.c"
        os.mkfifo(fifo)
        reads = Reads(self)
        answers = []
        walk = threading.Thread(target=lambda: answers.append(freshness.c_source_digest(self.root)), daemon=True)
        walk.start()
        walk.join(30)
        if walk.is_alive():
            os.close(os.open(fifo, os.O_WRONLY | os.O_NONBLOCK))
            self.fail("the walk opened the FIFO")
        self.assertEqual(answers, [None])
        self.assertNotIn(str(fifo), reads.paths)
        self.assertEqual(pipeline.rom_state(self.root, self.last)["problem"], pipeline.UNBUILDABLE)


class Limits(unittest.TestCase):
    """The engine's limits, each at its edge and one past it; past one, nothing is hashed."""

    def setUp(self):
        self.base = isolated_home(self).base.resolve()
        hashed = mock.patch.object(c_sources, "file_sha256", wraps=c_sources.file_sha256)
        self.hashed = hashed.start()
        self.addCleanup(hashed.stop)

    def game(self, name: str, sizes: dict[str, int]) -> Path:
        root = self.base / name
        write(root, "gbdk.json", b"{}")
        for relative, size in sizes.items():
            write(root, relative, b"")
            os.truncate(root / relative, size)
        return root

    def assertEdge(self, sizes: dict[str, int], past: dict[str, int]):
        self.assertIsNotNone(freshness.c_source_digest(self.game("edge", sizes)))
        self.hashed.reset_mock()
        self.assertIsNone(freshness.c_source_digest(self.game("past", past)))
        self.assertEqual(self.hashed.call_count, 0)

    def test_files(self):
        many = {f"src/{index:04}.c": 1 for index in range(c_sources.MAX_FILES - 1)}
        self.assertEdge(many, {**many, "assets/one-more.bin": 1})

    def test_bytes_of_one_file(self):
        self.assertEdge({"assets/big.bin": c_sources.MAX_FILE_BYTES}, {"assets/big.bin": c_sources.MAX_FILE_BYTES + 1})

    def test_bytes_in_all(self):
        rest = c_sources.MAX_TOTAL_BYTES - 2 - 2 * c_sources.MAX_FILE_BYTES
        sizes = {"assets/a.bin": c_sources.MAX_FILE_BYTES, "assets/b.bin": c_sources.MAX_FILE_BYTES, "src/c.c": rest}
        self.assertEdge(sizes, {**sizes, "src/c.c": rest + 1})


class ShelfCache(unittest.TestCase):
    def setUp(self):
        self.root = make_c_game(isolated_home(self).base)

    def test_a_listing_hashes_the_sources_again_only_after_they_change(self):
        first = freshness.c_source_digest(self.root, cached=True)
        with mock.patch.object(c_sources, "file_sha256", wraps=c_sources.file_sha256) as hashed:
            self.assertEqual(freshness.c_source_digest(self.root, cached=True), first)
            self.assertEqual(hashed.call_count, 0)
            write(self.root, "src/extra.h", b"#define X 1\n")
            changed = freshness.c_source_digest(self.root, cached=True)
            self.assertGreater(hashed.call_count, 0)
        self.assertNotEqual(changed, first)
        self.assertEqual(changed, freshness.source_digest(self.root))


if __name__ == "__main__":
    unittest.main()
