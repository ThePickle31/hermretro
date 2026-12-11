"""A C game's source digest is the engine's (engine/src/build/c-sources.js): exactly gbdk.json, src/ and assets/ by
its staging rules. Its build record keeps the digest the engine reported of what it compiled."""

import hashlib
import json
import os
import unittest
from pathlib import Path

from backend.library import freshness, games, pipeline
from tests.support import isolated_home, make_c_game

# tests/engine/c-build-sources.test.mjs: "the sources digest has the library's fixed value".
ENGINE_VECTOR = "e9717eb1afbbc696a58ebaf09a567e17b222f3f58e23c9de6826d1c74998f6dc"
VECTOR_FILES = {
    "src/é.c": b"int e;",
    "gbdk.json": b"{}",
    "src/a/z.c": b"int z;",
    "assets/tiles.bin": bytes([0, 1]),
    "src/a.s": b"; a",
}


def write(root: Path, name: str, data: bytes = b"x") -> Path:
    path = root / name
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
    return path


class CSourceDigest(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.root = self.base / "vector"
        for name, data in VECTOR_FILES.items():
            write(self.root, name, data)

    def test_the_digest_is_the_engines_fixed_vector(self):
        self.assertEqual(freshness.source_digest(self.root), ENGINE_VECTOR)

    def test_the_files_in_the_order_of_their_paths_utf8_bytes(self):
        listed = [path.relative_to(self.root).as_posix() for path in freshness.source_files(self.root)]
        self.assertEqual(listed, sorted(VECTOR_FILES, key=lambda name: name.encode()))
        self.assertEqual(listed, ["assets/tiles.bin", "gbdk.json", "src/a.s", "src/a/z.c", "src/é.c"])

    def test_what_the_build_does_not_read_changes_nothing(self):
        for name in (
            "scratch/probe.c",
            "docs/game/PLAN.md",
            "art/hero.png",
            "README.md",
            "game.json",
            "build/game.gbc",
            "captures/shot.png",
            "src/.hidden.c",
            "src/.git/x.c",
            "src/__pycache__/x.pyc",
            "src/old.c.bak",
            "assets/new.bin.new",
            "assets/.DS_Store",
            "notes.c",
        ):
            with self.subTest(name=name):
                write(self.root, name)
                self.assertEqual(freshness.source_digest(self.root), ENGINE_VECTOR)

    def test_a_change_to_what_the_build_reads_changes_it(self):
        for name, data in (
            ("src/é.c", b"int e = 1;"),
            ("src/new.h", b"#define N 1"),
            ("assets/tiles.bin", bytes([0, 2])),
            ("assets/music/song.bin", b"\1"),
            ("gbdk.json", b'{"name": "Dot"}'),
            ("src/notes.md", b"# not compiled, but staged"),
        ):
            with self.subTest(name=name):
                before = freshness.source_digest(self.root)
                write(self.root, name, data)
                self.assertNotEqual(freshness.source_digest(self.root), before)

    def test_a_deleted_or_renamed_source_changes_it(self):
        (self.root / "src" / "a.s").rename(self.root / "src" / "b.s")
        self.assertNotEqual(freshness.source_digest(self.root), ENGINE_VECTOR)

    def test_a_link_leaves_no_digest_as_the_engine_refuses_to_build(self):
        os.symlink(self.root / "src" / "a.s", self.root / "src" / "linked.s")
        self.assertIsNone(freshness.source_digest(self.root))


class CBuildRecord(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base.resolve()
        self.registry = games.Registry(self.base / "lib")
        self.root = make_c_game(self.base)
        self.rom = self.root / "build" / "game.gbc"
        self.game = self.registry.upsert(str(self.root))["id"]

    def build(self, *, failed=False, build_sources=None, sources_before=None) -> dict:
        sha = hashlib.sha256(self.rom.read_bytes()).hexdigest()
        structured = {"success": not failed, "builder": "gbdk", "outputPath": str(self.rom), "rom": {"sha256": sha}}
        self.registry.observe(
            "rom_build",
            {"outputPath": "build/game.gbc"},
            structured,
            failed,
            lane_root=str(self.root),
            conversation_id="chat",
            sources_before=sources_before,
            build_sources=build_sources,
        )
        return self.registry.get(self.game)["lastBuild"]

    def test_the_build_record_keeps_the_digest_the_engine_reported(self):
        reported = freshness.source_digest(self.root)
        (self.root / "src" / "main.c").write_text("// saved while it compiled\n")
        last = self.build(build_sources=reported, sources_before=reported)
        self.assertEqual(last["sources"], reported, "what the compiler read, never a later reading of the folder")
        self.assertEqual(pipeline.rom_state(self.root, last)["problem"], pipeline.CHANGED)

    def test_the_rom_is_current_after_a_build_and_stale_after_an_edit(self):
        last = self.build(build_sources=freshness.source_digest(self.root))
        state = pipeline.rom_state(self.root, last)
        self.assertEqual((state["path"], state["problem"]), (str(self.rom), None))
        (self.root / "assets").mkdir()
        (self.root / "assets" / "tiles.bin").write_bytes(b"\0")
        self.assertEqual(pipeline.rom_state(self.root, last)["problem"], pipeline.CHANGED)

    def test_a_build_with_no_reported_digest_is_recorded_as_today(self):
        before = freshness.source_digest(self.root)
        self.assertEqual(self.build(sources_before=before)["sources"], before)
        (self.root / "src" / "main.c").write_text("// changed\n")
        self.assertNotIn("sources", self.build(sources_before=before), "a file changed while it ran")
        last = self.build(failed=True, sources_before=freshness.source_digest(self.root))
        self.assertEqual((last["ok"], "sources" in last), (False, False))

    def test_a_c_games_card_records_the_rom_it_built(self):
        self.build(build_sources=freshness.source_digest(self.root))
        card = json.loads((self.root / "game.json").read_text())
        self.assertEqual(card["romSha256"], hashlib.sha256(self.rom.read_bytes()).hexdigest())
        self.assertEqual((card["kind"], card["format"]), ("gbdk", 2))


if __name__ == "__main__":
    unittest.main()
