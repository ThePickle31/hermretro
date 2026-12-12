"""Whether a game written in C may be published: the same checks as a GB Studio game, each by its kind."""

import json
import os
import shutil
import unittest
from pathlib import Path

from backend.catalog import build_record, cartridge, game_card, layout, release
from backend.catalog.freshness import source_digest
from backend.catalog.project import file_sha256
from backend.library.publish import publish_copy, publish_ready
from tests.backend.library.publish.publish_fakes import prepare_release
from tests.support import complete_card, isolated_home, make_c_game, make_rom


def codes(findings: list[dict]) -> list[str]:
    return [item["code"] for item in findings]


def ready_c_game(root: Path) -> Path:
    """A built game written in C with what a publish asks of any game: its card, cover, README and licence."""
    complete_card(root)
    (root / "README.md").write_text("# Dot Run\n\nSteer a dot around the screen.\n")
    game_card.set_fields(root, {"license": "MIT"})
    layout.ensure(root)
    record(root)
    return root


def record(root: Path) -> None:
    rom = root / "build" / "game.gbc"
    build_record.record_build(root, str(rom), file_sha256(rom), None)


def last_build(root: Path) -> dict:
    """The library's record of a C build: the ROM it made and the digest of the sources it compiled."""
    return {"ok": True, "sha256": file_sha256(root / "build" / "game.gbc"), "sources": source_digest(root)}


# The cartridge a C build writes for each saveKiB (engine/src/build/c-build.js): MBC5, or MBC5+RAM+BATTERY with the
# RAM size code of 8, 32 or 128 KiB.
SAVES = {0: (0x19, 0), 8: (0x1B, 2), 32: (0x1B, 3), 128: (0x1B, 4)}


class CReady(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = ready_c_game(make_c_game(self.home.base))
        (self.root / "assets").mkdir()
        (self.root / "assets" / "hero.png").write_bytes(b"png")
        self.built = last_build(self.root)

    def readiness(self, last=None) -> dict:
        return prepare_release(self.root, last or self.built)

    def game_problems(self, last=None) -> list[str]:
        return codes(prepare_release(self.root, last or self.built, source=False)["problems"])

    def test_a_built_c_game_is_ready_and_installable(self):
        ready = self.readiness()
        self.assertEqual(ready["problems"], [])
        self.assertEqual(publish_ready.installable(self.root, source=True), [])

    def test_its_publish_holds_its_kinds_files_and_nothing_local(self):
        for name in (
            "scratch/tool.py", "docs/plan.md", "captures/shot.png", "save-states/one.state", "artifacts/x.bin",
            "src/.hidden.c", "src/main.c.bak", "src/main.c.new", "src/__pycache__/x.pyc", "src/.git/HEAD",
            "project/scene.gbsres", "plugins/plugin.js", "art/sprites/hero.mjs", "assets/music/theme.uge",
            "build/game.gbc.debug/game.sym", "build/notes.txt", ".hermretro/notes.json", "notes.txt",
            "space-game.gbsproj.txt",
        ):  # fmt: skip
            (self.root / name).parent.mkdir(parents=True, exist_ok=True)
            (self.root / name).write_text("x")
        outside = self.home.base / "outside.c"
        outside.write_text("int x;\n")
        (self.root / "src" / "linked.c").symlink_to(outside)
        (self.root / "art" / "linked").symlink_to(self.home.base)
        self.assertEqual(
            release.files(self.root, source=True),
            [".gitignore", "CHANGELOG.md", "LICENSE", "README.md", "art/sprites/hero.mjs", "assets/hero.png",
             "assets/music/theme.uge", "build/game.gbc", "cover.png", "game.json", "gbdk.json", "src/main.c"],
        )  # fmt: skip
        self.assertEqual(
            release.files(self.root, source=False),
            [".gitignore", "CHANGELOG.md", "LICENSE", "README.md", "build/game.gbc", "cover.png", "game.json"],
        )

    def test_the_rom_is_old_after_an_edit_to_what_its_build_reads(self):
        for name, edit in (
            ("src", lambda: (self.root / "src" / "main.c").write_text("void main(void) { }\n")),
            ("new source", lambda: (self.root / "src" / "more.c").write_text("int y;\n")),
            ("deleted source", lambda: (self.root / "src" / "main.c").unlink()),
            ("assets", lambda: (self.root / "assets" / "hero.png").write_bytes(b"other")),
            ("gbdk.json", lambda: (self.root / "gbdk.json").write_text(json.dumps({"name": "Dot", "saveKiB": 8}))),
        ):
            with self.subTest(name):
                saved = {path: path.read_bytes() for path in self.root.rglob("*") if path.is_file()}
                edit()
                self.assertIn("ROM_OLD", self.game_problems())
                for path in self.root.rglob("*"):
                    if path.is_file() and path not in saved:
                        path.unlink()
                for path, data in saved.items():
                    path.write_bytes(data)
                self.assertNotIn("ROM_OLD", self.game_problems())

    def test_an_edit_the_build_never_reads_leaves_the_rom_current(self):
        for name in ("scratch/tool.py", "art/sprites/hero.mjs", "docs/plan.md", "src/main.c.bak", "src/.notes.c"):
            (self.root / name).parent.mkdir(parents=True, exist_ok=True)
            (self.root / name).write_text("changed")
        self.assertEqual(self.game_problems(), [])

    def test_an_asset_with_a_gbsres_beside_it_is_never_called_unused(self):
        (self.root / "assets" / "hero.h").write_text("const unsigned char hero[] = {0};\n")
        (self.root / "assets" / "hero.h.gbsres").write_text(json.dumps({"id": "4e5f9d6a-bdbc-43e6-8c34-22f5bb5dea05"}))
        (self.root / "src" / "main.c").write_text('#include "../assets/hero.h"\nvoid main(void) {}\n')
        ready = self.readiness(last_build(self.root))
        self.assertEqual(ready["problems"], [])
        self.assertNotIn("UNUSED_ASSET", codes(ready["warnings"]))

    def test_an_unbuilt_c_game_can_share_only_source(self):
        (self.root / "build" / "game.gbc").unlink()
        self.assertIn("NO_ROM", self.game_problems())
        ready = self.readiness()
        self.assertEqual(ready["problems"], [])
        self.assertIn("ROM_OMITTED", codes(ready["warnings"]))
        self.assertNotIn("build/game.gbc", [item["path"] for item in ready["manifest"]])

    def test_a_failed_or_unrecorded_build_is_not_its_rom(self):
        self.assertIn("ROM_OLD", self.game_problems({**self.built, "ok": False}))
        self.assertIn("ROM_OLD", self.game_problems({**self.built, "sources": None}))

    def test_a_c_game_without_src_has_no_source(self):
        shutil.rmtree(self.root / "src")
        found = self.readiness()["problems"]
        self.assertIn(("NO_SOURCE", "src"), [(item["code"], item["path"]) for item in found])

    def test_each_save_size_a_c_build_writes_is_a_cartridge(self):
        for save, (kind, ram) in SAVES.items():
            with self.subTest(saveKiB=save):
                rom = make_rom(64 * 1024, kind=kind, ram=ram)
                info = cartridge.check_bytes(rom)
                self.assertEqual((info["problems"], info["cartridgeType"]), ([], kind))
                (self.root / "build" / "game.gbc").write_bytes(rom)
                record(self.root)
                self.assertEqual(self.game_problems(last_build(self.root)), [])

    def test_a_rom_no_cartridge_can_be_is_refused(self):
        for name, rom in (
            ("type", make_rom(kind=0x22, ram=0)),
            ("checksum", make_rom()[:0x14D] + b"\0" + make_rom()[0x14E:]),
            ("not colour", make_rom(colour=False, kind=0x19, ram=0)),
        ):
            with self.subTest(name):
                (self.root / "build" / "game.gbc").write_bytes(rom)
                record(self.root)
                self.assertIn("ROM_UNFIT", self.game_problems(last_build(self.root)))

    def test_a_linked_source_leaves_the_rom_unheld_to_it(self):
        outside = self.home.base / "outside"
        outside.mkdir()
        (outside / "extra.c").write_text("int z;\n")
        for name, link in (("src/extra.c", outside / "extra.c"), ("src/lib", outside), ("assets", outside)):
            with self.subTest(name):
                place = self.root / name
                moved = place.with_name(place.name + "-kept") if place.exists() else None
                if moved:
                    place.rename(moved)
                place.symlink_to(link)
                copy = self.home.base / "copy" / name.replace("/", "-")
                problems, digest = publish_copy.snapshot(self.root, copy)
                self.assertEqual((codes(problems), digest), (["SOURCE_UNREADABLE"], None))
                place.unlink()
                if moved:
                    moved.rename(place)

    def test_the_publishs_copy_holds_the_rom_to_exactly_the_source_it_carries(self):
        copy = self.home.base / "copy"
        problems, digest = publish_copy.snapshot(self.root, copy)
        self.assertEqual((problems, digest), ([], self.built["sources"]))
        self.assertFalse((copy / "build" / "game.gbc.debug").exists())
        self.assertEqual(source_digest(copy), digest)

    def test_a_gbdk_json_under_another_letter_case_is_its_project_file(self):
        if os.path.exists(self.root / "GBDK.json"):
            self.skipTest("this disk ignores letter case")
        (self.root / "gbdk.json").rename(self.root / "GBDK.json")
        self.assertIn("GBDK.json", release.files(self.root, source=True))
        built = last_build(self.root)
        self.assertEqual(self.game_problems(built), [])
        (self.root / "GBDK.json").write_text(json.dumps({"name": "Dot", "saveKiB": 8}))
        self.assertIn("ROM_OLD", self.game_problems(built), "its build compiled GBDK.json under that name")
