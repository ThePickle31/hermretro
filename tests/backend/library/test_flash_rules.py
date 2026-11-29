"""Which ROM the Games page's Install on Chromatic may put on a cartridge (``backend/library/flash_rules.py``): the
eligibility table, read from the game's own records, and what the page is shown before the broker checks it."""

import hashlib
import os
import sys
import time
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.hermes import host as hermes_host  # noqa: E402 - the repository root goes on sys.path first
from backend.library import flash_rules, layout, play, shelf  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home, make_installed_game, make_library_game, make_rom, record_build  # noqa: E402 - the repository root goes on sys.path first


def install_record(root: Path, **changes) -> None:
    record = layout.state(root, layout.INSTALL_FILE)
    layout.write_state(root, layout.INSTALL_FILE, {**record, **changes})


class FlashRules(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.registry = hermes_host._registry()

    def last(self, identifier: str) -> dict:
        return shelf.last_build(self.registry.load()["games"][identifier])

    def shown(self, identifier: str) -> dict:
        [game] = [game for game in self.registry.library() if game["id"] == identifier]
        return game["flash"]

    def mine(self) -> tuple[str, Path]:
        identifier, root = make_library_game(self.home)
        (root / "build" / "game.gbc").write_bytes(make_rom())
        record_build(root)
        return identifier, root

    def test_my_game_flashes_its_current_build(self):
        identifier, root = self.mine()
        found = flash_rules.checked(root, self.last(identifier))
        self.assertTrue(found["ok"], found)
        self.assertEqual(found["relative"], "build/game.gbc")
        self.assertEqual(found["sha256"], hashlib.sha256(make_rom()).hexdigest())
        self.assertEqual(found["sizeBytes"], len(make_rom()))
        self.assertIsNone(found["commit"])
        self.assertEqual(self.shown(identifier), {"ok": True})

    def test_my_game_must_be_built_from_its_sources_as_they_stand(self):
        identifier, root = self.mine()
        scene = root / "project" / "scene.gbsres"
        scene.write_text('{"changed": true}')
        later = time.time() + 60
        os.utime(scene, (later, later))
        self.assertEqual(flash_rules.checked(root, self.last(identifier))["code"], "CHANGED")
        self.assertEqual(self.shown(identifier), {"ok": True})  # its sources are the broker's digest, never a file time
        (root / "build" / "game.gbc").unlink()
        self.assertEqual(flash_rules.checked(root, self.last(identifier))["code"], "NOT_BUILT")

    def test_the_page_decides_by_the_build_record_never_by_file_times(self):
        identifier, root = self.mine()
        scene = root / "project" / "scene.gbsres"
        later = time.time() + 60
        os.utime(scene, (later, later))  # saved again, the same bytes
        self.assertTrue(flash_rules.checked(root, self.last(identifier))["ok"])
        self.assertEqual(self.shown(identifier), {"ok": True})
        (root / "build" / "game.gbc").write_bytes(make_rom(fill=9))  # a ROM its last build did not make
        self.assertEqual(flash_rules.checked(root, self.last(identifier))["code"], "CHANGED")
        self.assertEqual(self.shown(identifier), {"ok": False, "code": "CHANGED"})
        entry = self.registry.load()["games"][identifier]
        self.assertEqual(
            flash_rules.advisory(root, "ready", {"rom": {"sha256": "x"}}, entry["lastBuild"])["code"], "CHANGED"
        )

    def test_a_rom_no_cartridge_holds_is_refused(self):
        identifier, root = make_library_game(self.home)  # its ROM is 512 bytes of nothing
        self.assertEqual(flash_rules.checked(root, self.last(identifier))["code"], "NOT_A_ROM")

    def test_a_game_alone_flashes_exactly_its_checked_rom(self):
        identifier, root = make_installed_game(self.home)
        found = flash_rules.checked(root, None)
        self.assertTrue(found["ok"], found)
        self.assertEqual(found["identity"], layout.game_identity(root))
        self.assertEqual(found["commit"], layout.state(root, layout.INSTALL_FILE)["commit"])
        self.assertEqual(self.shown(identifier), {"ok": True})
        (root / "build" / "game.gb").write_bytes(make_rom(colour=False))  # another canonical name never counts
        self.assertEqual(flash_rules.checked(root, None)["relative"], "build/game.gbc")
        (root / "build" / "game.gbc").write_bytes(make_rom(fill=7))
        self.assertEqual(flash_rules.checked(root, None)["code"], "ROM_CHANGED")
        self.assertEqual(self.shown(identifier), {"ok": False, "code": "ROM_CHANGED"})
        (root / "build" / "game.gbc").unlink()
        self.assertEqual(flash_rules.checked(root, None)["code"], "NOT_BUILT")
        self.assertEqual(self.shown(identifier), {"ok": False, "code": "NOT_BUILT"})

    def test_a_game_with_its_source_needs_its_authors_checksum_or_a_build_here(self):
        identifier, root = make_installed_game(self.home, source=True)
        self.assertTrue(flash_rules.checked(root, None)["ok"])  # its author published romSha256
        record = layout.state(root, layout.INSTALL_FILE)
        install_record(root, rom={**record["rom"], "published": False})
        self.assertEqual(flash_rules.checked(root, None)["code"], "NO_PROVENANCE")
        self.assertEqual(self.shown(identifier), {"ok": False, "code": "NO_PROVENANCE"})
        sha256 = record["rom"]["sha256"]
        install_record(root, testBuild={"sha256": sha256, "commit": record["commit"], "matches": True, "t": 1})
        self.assertTrue(flash_rules.checked(root, None)["ok"])
        install_record(root, testBuild={"sha256": sha256, "commit": "0" * 40, "matches": True, "t": 1})
        self.assertEqual(flash_rules.checked(root, None)["code"], "NO_PROVENANCE")
        install_record(root, testBuild={"sha256": "1" * 64, "commit": record["commit"], "matches": False, "t": 1})
        self.assertEqual(flash_rules.checked(root, None)["code"], "NO_PROVENANCE")

    def test_a_remix_of_a_game_alone_flashes_its_kept_rom(self):
        identifier, root = make_installed_game(self.home)
        play.keep_rom(root, play.rom_only_record(root))
        (root / layout.STATE_DIR / layout.INSTALL_FILE).unlink()
        found = flash_rules.checked(root, None)
        self.assertTrue(found["ok"], found)
        self.assertIsNone(found["commit"])
        (root / "build" / "game.gbc").write_bytes(make_rom(fill=3))
        self.assertEqual(flash_rules.checked(root, None)["code"], "ROM_CHANGED")
        self.assertEqual(self.shown(identifier), {"ok": False, "code": "ROM_CHANGED"})

    def test_every_refusal_has_its_sentence(self):
        for code in ("NOT_BUILT", "CHANGED", "ROM_CHANGED", "NO_PROVENANCE", "NOT_A_ROM"):
            self.assertTrue(flash_rules.REASONS[code].endswith("."))


if __name__ == "__main__":
    unittest.main()
