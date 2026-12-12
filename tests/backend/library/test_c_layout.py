"""A game written in C is laid out as a GB Studio one is, with its own source folders, kind and format
(backend/catalog/layout.py), and deleted part by part by them (backend/library/deletion.py)."""

import json
import shutil
import unittest
from pathlib import Path

from backend.library import deletion
from backend.catalog import game_card, layout, licence, release
from tests.support import git, isolated_home, make_c_game, make_project


def files_of(root: Path) -> dict[str, bytes]:
    return {str(path.relative_to(root)): path.read_bytes() for path in sorted(root.rglob("*")) if path.is_file()}


def codes(report: dict, kind: str = "problems") -> list[tuple[str, str]]:
    return [(item["code"], item["path"]) for item in report[kind]]


class CGameLayout(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.root = make_c_game(self.base, "Dot Run")
        game_card.scaffold(self.root, "Dot Run", license=licence.DEFAULT)

    def card(self):
        return game_card.load(self.root)

    def test_a_c_game_is_laid_out_as_a_gb_studio_one(self):
        written = layout.ensure(self.root)
        self.assertEqual(
            sorted(written), [".gitignore", ".hermretro/identity.json", "CHANGELOG.md", "LICENSE", "game.json"]
        )
        card = self.card()
        self.assertRegex(card["id"], r"^[0-9a-f]{32}$")
        self.assertEqual(card["id"], layout.game_identity(self.root))
        self.assertEqual(
            {key: card[key] for key in ("gameVersion", "rom", "kind", "format")},
            {"gameVersion": "0.0.1", "rom": "build/game.gbc", "kind": "gbdk", "format": 2},
        )
        self.assertEqual((self.root / "CHANGELOG.md").read_text(), "# Changelog\n")
        self.assertTrue((self.root / "LICENSE").read_text().strip())
        self.assertEqual((self.root / ".gitignore").read_text(), layout.gitignore(self.root))
        self.assertIn("!/build/game.gbc", (self.root / ".gitignore").read_text().splitlines())
        self.assertFalse((self.root / "README.md").exists(), "the README is the agent's to write")
        self.assertEqual(layout.ensure(self.root), [], "a second pass changes nothing")
        self.assertFalse(layout.needs_migration(self.root))
        self.assertEqual(layout.check(self.root), {"ok": True, "problems": [], "warnings": []})

    def test_the_build_folder_and_its_symbols_stay_out_of_git(self):
        layout.ensure(self.root)
        git(self.root, "init", "-q")
        status = git(self.root, "status", "--porcelain", "--ignored", "--untracked-files=all").splitlines()
        self.assertIn("!! build/game.gbc.debug/game.noi", status)
        self.assertIn("?? build/game.gbc", status, "the ROM is committed")
        self.assertIn("?? src/main.c", status)

    def test_a_c_game_is_always_format_2_or_newer(self):
        for given, kept in ((1, 2), (None, 2), ("two", 2), (2, 2), (3, 3)):
            with self.subTest(given=given):
                game_card.set_fields(self.root, {"format": given})
                layout.ensure(self.root)
                self.assertEqual(self.card()["format"], kept)
        self.assertEqual(codes(layout.check(self.root)), [("FORMAT_NEWER", "game.json")])

    def test_the_kind_is_put_back_after_a_hand_edit(self):
        layout.ensure(self.root)
        game_card.set_fields(self.root, {"kind": "gbstudio"})
        self.assertTrue(layout.needs_migration(self.root))
        layout.ensure(self.root)
        self.assertEqual(self.card()["kind"], "gbdk")

    def test_a_complete_c_game_has_no_finding(self):
        layout.ensure(self.root)
        for name in ("assets", "art", "docs", "scratch", "captures"):
            (self.root / name).mkdir(exist_ok=True)
        self.assertEqual(layout.check(self.root), {"ok": True, "problems": [], "warnings": []})

    def test_a_c_game_without_its_src_folder(self):
        layout.ensure(self.root)
        shutil.rmtree(self.root / "src")
        self.assertEqual(codes(layout.check(self.root)), [("NO_SOURCE", "src")])
        self.assertIn("src/", layout.check(self.root)["problems"][0]["message"])

    def test_a_stray_folder_and_gb_studio_folders_are_unknown_in_a_c_game(self):
        layout.ensure(self.root)
        for name in ("project", "plugins", "stray"):
            (self.root / name).mkdir()
        report = layout.check(self.root)
        self.assertTrue(report["ok"])
        self.assertEqual(
            codes(report, "warnings"),
            [("UNKNOWN_ENTRY", "plugins"), ("UNKNOWN_ENTRY", "project"), ("UNKNOWN_ENTRY", "stray")],
        )

    def test_a_c_game_that_was_not_laid_out(self):
        self.assertEqual(codes(layout.check(self.root)), [("NOT_LAID_OUT", "game.json")])

    def test_every_top_level_name_of_each_kind(self):
        studio = make_project(self.base, "Studio")
        expected = {
            "game": ["game.json", "cover.png", "README.md", "CHANGELOG.md", "LICENSE", ".gitignore"],
            "local": ["build", "captures", "save-states", "docs", "scratch", ".hermretro", "notes.txt", "other.c"],
        }
        for root, source, local in (
            (self.root, ["gbdk.json", "src", "assets", "art"], ["project", "plugins", "studio.gbsproj"]),
            (studio, ["studio.gbsproj", "project", "assets", "plugins", "art"], ["src", "gbdk.json"]),
        ):
            with self.subTest(game=root.name):
                for kind, names in {**expected, "source": source, "local": expected["local"] + local}.items():
                    for name in names:
                        self.assertEqual(layout.kind_of(root, name), kind, name)

    def test_a_gb_studio_game_keeps_its_layout_and_gains_its_kind(self):
        studio = make_project(self.base, "Studio")
        layout.ensure(studio)
        card = game_card.load(studio)
        del card["kind"]
        (studio / "game.json").write_text(json.dumps(card))  # as a hermretro before kinds laid it out
        before = files_of(studio)
        self.assertTrue(layout.needs_migration(studio))
        self.assertEqual(layout.ensure(studio), ["game.json"])
        after = files_of(studio)
        self.assertEqual({name for name in before if before[name] != after[name]}, {"game.json"})
        self.assertEqual(game_card.load(studio), {**card, "kind": "gbstudio"}, "format 1 stays")
        self.assertEqual(game_card.load(studio)["format"], 1)
        settled = files_of(studio)
        self.assertEqual(layout.ensure(studio), [])
        self.assertEqual(files_of(studio), settled, "byte for byte once it is laid out")


class CGameDeletion(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.root = make_c_game(self.base, "Dot Run")
        layout.ensure(self.root)

    def test_each_part_of_a_c_game(self):
        (self.root / "assets").mkdir()
        (self.root / "art").mkdir()
        (self.root / "build" / "web").mkdir()
        self.assertEqual(deletion.paths_for(self.root, "everything", None), [self.root])
        self.assertEqual(
            deletion.paths_for(self.root, "game", None),
            [self.root / "build/game.gbc", self.root / "build/game.gbc.debug", self.root / "build/web"],
        )
        self.assertEqual(
            deletion.paths_for(self.root, "source", None),
            [self.root / name for name in ("gbdk.json", "src", "assets", "art")],
        )

    def test_a_gb_studio_games_parts_are_unchanged(self):
        studio = make_project(self.base, "Studio")
        (studio / "build" / "game.gb.debug").mkdir()
        self.assertEqual(
            deletion.paths_for(studio, "game", None),
            [studio / "build/game.gbc", studio / "build/game.gb.debug", studio / "build/web"],
        )
        self.assertEqual(deletion.paths_for(studio, "source", None), [studio / "studio.gbsproj", studio / "project"])

    def test_a_c_game_has_nothing_to_delete_apart_unless_installed_with_its_source(self):
        self.assertEqual(deletion.choices(self.root), [{"part": "everything", "ok": True}])
        self.assertIsNone(release.installed(self.root))


if __name__ == "__main__":
    unittest.main()
