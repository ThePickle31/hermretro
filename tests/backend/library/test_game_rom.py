"""The game's one ROM: every build of a project writes ``build/game.gbc`` (``build/game.gb`` for a monochrome
project), and the library reads that file as the game, never another ROM left in ``build/``."""

import json
import os
import unittest
from unittest import mock

from backend.library import games, project
from tests.support import isolated_home, make_project


class GameRom(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_project(self.home.base, "Rom Game")

    def color_mode(self, mode):
        (self.root / "project" / "settings.gbsres").write_text(json.dumps({"colorMode": mode}))

    def test_the_rom_is_named_by_the_projects_colour_mode(self):
        self.assertEqual(project.canonical_rom(self.root), "build/game.gbc")
        for mode, rom in (("mono", "build/game.gb"), ("mixed", "build/game.gbc"), ("color", "build/game.gbc")):
            with self.subTest(mode=mode):
                self.color_mode(mode)
                self.assertEqual(project.canonical_rom(self.root), rom)

    def test_an_older_single_file_project_names_its_rom_from_its_own_settings(self):
        descriptor = self.root / "rom-game.gbsproj"
        descriptor.write_text(json.dumps({"name": "Rom Game", "settings": {"colorMode": "mono"}}))
        self.assertEqual(project.canonical_rom(self.root), "build/game.gb")

    def test_a_c_game_names_its_colour_rom_whatever_gb_studio_settings_it_holds(self):
        (self.root / "gbdk.json").write_text(json.dumps({"name": "Rom Game"}))
        for descriptor in self.root.glob("*.gbsproj"):
            descriptor.unlink()
        self.color_mode("mono")
        self.assertEqual(project.canonical_rom(self.root), "build/game.gbc")

    def test_a_game_without_a_project_file_names_its_rom_without_reading_its_card(self):
        for descriptor in self.root.glob("*.gbsproj"):
            descriptor.unlink()
        (self.root / "game.json").write_text(json.dumps({"kind": "gbdk"}))
        with mock.patch.object(project, "_json", wraps=project._json) as read:
            self.assertEqual(project.canonical_rom(self.root), "build/game.gbc")
        self.assertNotIn(self.root / "game.json", [call.args[0] for call in read.call_args_list])

    def test_a_newer_rom_left_in_build_is_not_the_game(self):
        stray = self.root / "build" / "playtest.gbc"
        stray.write_bytes(b"\4" * 1024)
        later = (self.root / "build" / "game.gbc").stat().st_mtime + 60
        os.utime(stray, (later, later))
        artifacts, _built = project.build_artifacts(self.root, {})
        self.assertEqual(artifacts["rom"]["path"], str(self.root / "build" / "game.gbc"))

    def test_the_games_own_rom_wins_over_an_older_recorded_build(self):
        older = self.root / "build" / "project.gb"
        older.write_bytes(b"\5" * 512)
        artifacts, _built = project.build_artifacts(self.root, {"ok": True, "rom": str(older)})
        self.assertEqual(artifacts["rom"]["path"], str(self.root / "build" / "game.gbc"))

    def test_a_game_built_before_the_one_rom_keeps_its_recorded_build(self):
        (self.root / "build" / "game.gbc").unlink()
        older = self.root / "build" / "project.gb"
        older.write_bytes(b"\5" * 512)
        artifacts, _built = project.build_artifacts(self.root, {"ok": True, "rom": str(older)})
        self.assertEqual(artifacts["rom"]["path"], str(older))

    def test_a_game_built_before_the_one_rom_without_a_record_shows_its_newest_rom(self):
        (self.root / "build" / "game.gbc").unlink()
        older = self.root / "build" / "project.gb"
        older.write_bytes(b"\5" * 512)
        artifacts, built = project.build_artifacts(self.root, {})
        self.assertEqual(artifacts["rom"]["path"], str(older))
        self.assertIsNotNone(built)

    def test_after_a_colour_mode_change_the_newer_of_the_games_roms_counts(self):
        color = self.root / "build" / "game.gbc"
        mono = self.root / "build" / "game.gb"
        mono.write_bytes(b"\6" * 512)
        later = color.stat().st_mtime + 60
        os.utime(mono, (later, later))
        self.assertEqual(project.build_artifacts(self.root, {})[0]["rom"]["path"], str(mono))

    def test_the_registry_records_the_rom_the_build_wrote(self):
        registry = games.Registry(self.home.base / "library")
        rom = self.root / "build" / "game.gbc"
        registry.observe(
            "rom_build",
            {},
            {"success": True, "outputPath": str(rom)},
            False,
            lane_root=str(self.root),
            conversation_id="c",
        )
        self.assertEqual(registry.get(games.game_id(self.root))["lastBuild"]["rom"], str(rom))
