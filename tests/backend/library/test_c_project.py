"""One rule names a game's project file of either kind (backend/catalog/project.py), as the engine does
(engine/src/project/project-descriptor.js): its .gbsproj, else its top-level gbdk.json."""

import json
import os
import sys
import unittest

from backend import catalog
from backend.catalog import c_sources, layout, ownership, project, shelf_reads
from tests.support import isolated_home, make_c_game, make_project

_opened: list[str] | None = None


def _record_open(event, args):
    if event == "open" and _opened is not None and isinstance(args[0], (str, bytes, os.PathLike)):
        _opened.append(os.path.realpath(args[0]))


sys.addaudithook(_record_open)


class ProjectFileRule(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base

    def folder(self, *names, card=None, at="game"):
        root = self.base / at
        root.mkdir()
        for name in names:
            (root / name).parent.mkdir(parents=True, exist_ok=True)
            (root / name).write_text("{}")
        if card is not None:
            (root / "game.json").write_text(json.dumps(card))
        return root

    def assertRule(self, root, files, chosen, kind):
        self.assertEqual(catalog.descriptors.project_files(root), [root / name for name in files])
        self.assertEqual(catalog.game_project_file(root), root / chosen if chosen else None)
        self.assertEqual(project.game_kind(root), kind)

    def test_only_a_gbsproj(self):
        root = self.folder("space.gbsproj")
        self.assertRule(root, ["space.gbsproj"], "space.gbsproj", "gbstudio")
        self.assertEqual(catalog.games.project_file(root), root / "space.gbsproj")
        self.assertFalse(catalog.project.written_in_c(root))

    def test_only_a_gbdk_json(self):
        root = self.folder("gbdk.json")
        self.assertRule(root, ["gbdk.json"], "gbdk.json", "gbdk")
        self.assertIsNone(catalog.games.project_file(root), "project_file keeps meaning the .gbsproj")
        self.assertTrue(catalog.project.written_in_c(root))
        self.assertEqual(project.project_kind(root), "gbdk")

    def test_both_is_a_gb_studio_game(self):
        root = self.folder("space.gbsproj", "gbdk.json")
        self.assertRule(root, ["space.gbsproj"], "space.gbsproj", "gbstudio")
        self.assertTrue(catalog.descriptors.is_project_file(root / "space.gbsproj"))
        self.assertFalse(
            catalog.descriptors.is_project_file(root / "gbdk.json"), "gbdk.json beside a .gbsproj is not one"
        )

    def test_neither_takes_the_kind_its_card_records(self):
        root = self.folder("README.md", card={"kind": "gbstudio"})
        self.assertRule(root, [], None, "gbstudio")
        self.assertEqual(project.project_kind(root), "gbstudio")
        (root / "game.json").write_text(json.dumps({"kind": "gbdk"}))
        self.assertEqual(project.game_kind(root), "gbdk")

    def test_neither_and_no_recorded_kind_is_todays_answer(self):
        for at, card in (("plain", None), ("unknown", {"kind": "basic"})):
            with self.subTest(card=card):
                root = self.folder("README.md", card=card, at=at)
                self.assertRule(root, [], None, None)
                self.assertEqual(project.project_kind(root), "gbdk")
                self.assertFalse(catalog.project.written_in_c(root))

    def test_the_name_is_compared_in_lower_case(self):
        root = self.folder("GBDK.JSON")
        self.assertRule(root, ["GBDK.JSON"], "GBDK.JSON", "gbdk")
        self.assertTrue(catalog.descriptors.is_project_file(root / "gbdk.json"), "its letter case aside")

    def test_a_gbdk_json_in_a_subfolder_is_not_the_games(self):
        root = self.folder("assets/gbdk.json", "src/gbdk.json")
        self.assertRule(root, [], None, None)

    def test_a_folder_named_gbdk_json_is_not_a_project_file(self):
        root = self.folder()
        (root / "gbdk.json").mkdir()
        self.assertRule(root, [], None, None)

    def test_a_link_counts_as_the_engine_counts_it(self):
        root = self.folder("real.json", "real.gbsproj.json")
        (root / "gbdk.json").symlink_to("real.json")
        self.assertRule(root, ["gbdk.json"], "gbdk.json", "gbdk")
        (root / "alias.gbsproj").symlink_to("real.gbsproj.json")
        self.assertRule(root, ["alias.gbsproj"], "alias.gbsproj", "gbstudio")
        self.assertFalse(
            catalog.descriptors.is_project_file(root / "real.gbsproj.json"), "what a link names is not one"
        )

    def test_a_c_games_title_is_its_gbdk_json_name(self):
        root = make_c_game(self.base, "Dot Run")
        self.assertEqual(project.project_title(root), "Dot Run")
        (root / "gbdk.json").write_text(json.dumps({"name": "  Dot Run Deluxe "}))
        self.assertEqual(project.project_title(root), "Dot Run Deluxe")
        self.assertEqual(catalog.project.canonical_rom(root), "build/game.gbc", "a C game is always a colour game")


class GameCallers(unittest.TestCase):
    """The callers that mean "a game with a project" take a C game's gbdk.json as its project."""

    def setUp(self):
        self.base = isolated_home(self).base

    def test_a_source_path_build_is_an_experiment_in_either_kind(self):
        for root in (make_project(self.base, "Studio"), make_c_game(self.base, "Dot")):
            with self.subTest(root=root.name):
                self.assertTrue(project.game_build(root, {}))
                self.assertTrue(project.game_build(root, {"outputPath": "build/game.gbc"}))
                self.assertFalse(project.game_build(root, {"sourcePath": "scratch/probe.c"}))
        loose = self.base / "loose"
        (loose / "src").mkdir(parents=True)
        self.assertTrue(project.game_build(loose, {"sourcePath": "src/main.c"}), "no project: the build is its own")

    def test_a_c_game_is_editable_by_its_gbdk_json(self):
        root = make_c_game(self.base)
        self.assertTrue(ownership.editable(root))
        (root / "gbdk.json").unlink()
        self.assertFalse(ownership.editable(root), "C sources alone are not a game")
        (root / "main.c").write_text("void main(void) {}\n")
        self.assertFalse(ownership.editable(root))

    def test_a_c_game_installed_without_its_source_is_not_editable(self):
        root = make_c_game(self.base)
        layout.write_state(root, layout.INSTALL_FILE, {"mode": "game"})
        self.assertFalse(ownership.editable(root))


class ProjectTitleReads(unittest.TestCase):
    """A C game's title is read from its gbdk.json only as a file of the game, within the engine's limit for one; a GB
    Studio game's .gbsproj is read as on dev, a linked one included."""

    def setUp(self):
        self.base = isolated_home(self).base.resolve()  # macOS: /var is a link to /private/var
        self.outside = self.base / "outside.json"
        self.outside.write_text(json.dumps({"name": "Elsewhere"}))
        self.root = make_c_game(self.base, "Dot Run", built=False)

    def titles(self) -> tuple[str, str]:
        """The title as the library reads it and as the Games shelf does, with no file outside the game opened."""
        global _opened
        _opened = []
        try:
            plain = project.project_title(self.root)
            with shelf_reads.reading():
                shelf = project.project_title(self.root)
            self.assertNotIn(str(self.outside), _opened)
        finally:
            _opened = None
        return plain, shelf

    def padded(self, size: int) -> None:
        text = json.dumps({"name": "Big"})
        (self.root / "gbdk.json").write_text(text + " " * (size - len(text)))

    def test_a_regular_gbdk_json_names_the_game(self):
        self.assertEqual(self.titles(), ("Dot Run", "Dot Run"))

    def test_a_linked_gbdk_json_is_never_followed(self):
        (self.root / "gbdk.json").unlink()
        (self.root / "gbdk.json").symlink_to(self.outside)
        self.assertEqual(self.titles(), ("dot-run", "dot-run"), "the title of a game with no readable project")

    def test_a_gbdk_json_is_read_within_the_engines_limit(self):
        self.padded(c_sources.MAX_FILE_BYTES)
        self.assertEqual(self.titles(), ("Big", "Big"))
        self.padded(c_sources.MAX_FILE_BYTES + 1)
        self.assertEqual(self.titles(), ("dot-run", "dot-run"))

    def test_a_linked_gbsproj_is_read_as_on_dev(self):
        root = make_project(self.base, "Studio")
        [descriptor] = catalog.descriptors.project_files(root)
        descriptor.unlink()
        descriptor.symlink_to(self.outside)
        self.assertEqual(project.project_title(root), "Elsewhere")


if __name__ == "__main__":
    unittest.main()
