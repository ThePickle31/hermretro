"""How a game's art/ is organized (backend/library/organization.py): the layout warnings it gives and the line
endings tidy fixes, never touching anything outside art/ or a file GB Studio keeps byte for byte.

Run alone: python -m unittest tests.backend.library.test_organization
"""

import os
import stat
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import layout, organization  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home, make_project  # noqa: E402 - the repository root goes on sys.path first


class Organization(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_project(self.home.base, "Tidy Game")
        layout.ensure(self.root)
        self.art = self.root / "art"
        self.art.mkdir()

    def write(self, relative: str, data: bytes = b"x\n") -> Path:
        path = self.art / relative
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
        return path

    def found(self) -> list[tuple[str, str]]:
        return [(item["code"], item["path"]) for item in organization.check(self.root)]

    def test_art_that_mirrors_assets_gives_no_warning(self):
        for relative in (
            "sprites/hero.png",
            "sprites/hero.mjs",
            "sprites/hero.json",
            "sprites/hero.png.gbsres",
            "sprites/bosses/rolling_can.png",  # an asset's own name, and a folder of its own below the kind
            "backgrounds/level-1.png",
            "music/town/theme.uge",
            "cover/cover.py",
            "levels.json",
            "palette.gpl",
            "hero.aseprite",
            ".DS_Store",  # hidden, as a publish leaves it out
            "sprites/hero.png.bak",  # GB Studio's leftover
        ):
            self.write(relative)
        self.assertEqual(self.found(), [])
        self.assertEqual(layout.check(self.root)["warnings"], [])

    def test_each_thing_out_of_place_is_named_with_what_to_do(self):
        self.write("imports/beetle.png")
        self.write("imports/boulder.png")
        self.write("sprites/Big Hero.png")
        self.write("sprites/notes.docx")
        self.write("sprites/draw.py", b"print(1)\r\n")
        self.write("notes.md", b"no newline")
        self.assertEqual(
            self.found(),
            [
                ("ART_FORMAT", "art/notes.md"),
                ("ART_FOLDER", "art/imports"),
                ("ART_NAME", "art/sprites/Big Hero.png"),
                ("ART_FORMAT", "art/sprites/draw.py"),
                ("ART_FILE", "art/sprites/notes.docx"),
            ],
        )
        warnings = layout.check(self.root)
        self.assertTrue(warnings["ok"], "organization never blocks")
        self.assertIn("ART_FOLDER", [item["code"] for item in warnings["warnings"]])
        self.assertTrue(all(item["message"] for item in organization.check(self.root)))

    def test_tidy_fixes_only_line_endings_of_the_agents_text_and_keeps_the_mode(self):
        script = self.write("sprites/draw.py", b"print(1)\r\nprint(2)")
        script.chmod(0o755)
        notes = self.write("notes.md", b"# Notes\n")
        native = self.write("sprites/hero.json", b'{"_resourceType":"sprite"}')  # GB Studio's, byte for byte
        latin = self.write("old.txt", "caf\xe9\r\n".encode("latin-1"))
        self.assertEqual(organization.tidy(self.root), ["art/sprites/draw.py"])
        self.assertEqual(script.read_bytes(), b"print(1)\nprint(2)\n")
        self.assertEqual(stat.S_IMODE(script.stat().st_mode), 0o755)
        self.assertEqual(notes.read_bytes(), b"# Notes\n")
        self.assertEqual(native.read_bytes(), b'{"_resourceType":"sprite"}')
        self.assertEqual(latin.read_bytes(), "caf\xe9\r\n".encode("latin-1"), "not UTF-8: left as it is")
        self.assertEqual(self.found(), [("ART_FORMAT", "art/old.txt")])
        self.assertEqual(organization.tidy(self.root), [])

    def test_a_linked_art_folder_or_file_is_never_read_or_written(self):
        outside = self.home.base / "outside"
        outside.mkdir()
        (outside / "draw.py").write_bytes(b"print(1)\r\n")
        (outside / "Bad Name.png").write_bytes(b"png")
        self.write("sprites/ok.png")
        (self.art / "sprites" / "linked.py").symlink_to(outside / "draw.py")
        (self.art / "elsewhere").symlink_to(outside)
        self.assertEqual(self.found(), [])
        self.assertEqual(organization.tidy(self.root), [])
        os.rename(self.art, self.home.base / "real-art")
        self.art.symlink_to(outside)
        self.assertEqual((self.found(), organization.tidy(self.root)), ([], []))
        self.assertEqual((outside / "draw.py").read_bytes(), b"print(1)\r\n")

    def test_a_file_that_cannot_be_read_never_breaks_the_check(self):
        broken = self.write("sprites/draw.py", b"print(1)")
        broken.chmod(0)
        try:
            self.assertEqual(self.found(), [] if os.geteuid() else [("ART_FORMAT", "art/sprites/draw.py")])
            self.assertTrue(layout.check(self.root)["ok"])
        finally:
            broken.chmod(0o644)


if __name__ == "__main__":
    unittest.main()
