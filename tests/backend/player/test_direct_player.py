"""Verified direct playback goes through the ordinary player RPC and pins every frame to its own settings."""

import json
import os
import re
import unittest
from unittest.mock import patch
from urllib.parse import urljoin

from backend.library import direct_play, rpcs
from backend.hermes import host
from backend.player.server import PlayerServer
from tests.backend.player.http_client import fetch
from tests.support import direct_receipt, isolated_home, make_project, record_build


class DirectPlayer(unittest.TestCase):
    def setUp(self):
        self.root = make_project(isolated_home(self).base.resolve(), "Bolt", web=False)
        self.rom = self.root / "build/game.gbc"
        self.receipt = direct_receipt(self.root)
        self.entry = record_build(self.root, directPlayer=self.receipt)
        self.identifier = self.entry["id"]
        self.server = PlayerServer(host._game_root)
        self.addCleanup(self.server.close)
        server_patch = patch.object(rpcs.player_server, "get_server", return_value=self.server)
        server_patch.start()
        self.addCleanup(server_patch.stop)
        self.player = rpcs.rpc_player(None)

    def open_player(self):
        result = self.player({"id": self.identifier})
        self.assertTrue(result["ok"], result)
        return result

    def test_frame_uses_the_verified_config_and_rom_without_a_web_export(self):
        result = self.open_player()
        url = result["url"]
        self.assertIn(f'/direct-{result["buildId"]}/', url)
        status, _, document = fetch(url)
        self.assertEqual(status, 200)
        self.assertIn(b"<title>Bolt &amp; /titlescript</title>", document)
        self.assertIn(b'<meta name="author" content="A &amp; tag" />', document)
        self.assertIn(b"background-color:#123456;", document)
        status, _, config = fetch(urljoin(url, "gbstudio.json"))
        self.assertEqual((status, json.loads(config)), (200, self.receipt["config"]))
        self.assertEqual(fetch(urljoin(url, self.receipt["config"]["rom"]))[2], self.rom.read_bytes())
        wasm = re.search(rb"codex-annotations/binjgb-[0-9a-f]{64}\.wasm", document)[0].decode()
        self.assertEqual(fetch(urljoin(url, wasm))[2][:4], b"\0asm")
        description = host._registry().describe(self.entry)
        self.assertTrue(description["webExport"])
        self.assertEqual(description["web"]["buildId"], result["buildId"])

    def test_same_rom_new_settings_invalidate_the_old_frame_and_capture_generation(self):
        initial = self.open_player()
        url = initial["url"]
        generation = re.search(rb'"generation": "([a-f0-9]{32})"', fetch(url)[2])[1].decode()
        settings = self.root / "project" / "settings.gbsres"
        settings.write_text(json.dumps({"_resourceType": "settings", "customControlsA": ["v"]}))
        self.assertEqual(fetch(urljoin(url, "gbstudio.json"))[0], 409)
        replacement = direct_receipt(self.root)
        replacement["config"]["customControls"]["a"] = ["v"]
        record_build(self.root, directPlayer=replacement)
        latest = self.open_player()
        self.assertEqual(initial["romSha256"], latest["romSha256"])
        self.assertNotEqual(url, latest["url"])
        for rel in ("index.html", "gbstudio.json", "rom/bolt.gbc", "js/script.js"):
            self.assertEqual(fetch(urljoin(url, rel))[0], 409, rel)
        status, _, _ = fetch(
            urljoin(latest["url"], "codex-captures"),
            "POST",
            b"",
            {"x-codex-preview-capture": generation},
        )
        self.assertEqual(status, 409)

    def test_missing_or_changed_rom_and_hidden_source_changes_make_the_pin_stale(self):
        url = self.open_player()["url"]
        route = urljoin(url, "rom/bolt.gbc")
        hidden = self.root / "project" / ".source"
        hidden.write_bytes(b"hidden addition")
        self.assertEqual(fetch(route)[0], 409)
        hidden.unlink()
        self.assertEqual(fetch(route)[0], 200)
        info = self.rom.stat()
        self.rom.write_bytes(b"a" * info.st_size)
        os.utime(self.rom, ns=(info.st_atime_ns, info.st_mtime_ns))
        self.assertEqual(fetch(route)[0], 409)
        self.rom.unlink()
        self.assertEqual(fetch(url)[0], 409)
        self.assertFalse(self.player({"id": self.identifier})["ok"])

    def test_frame_validation_never_reads_canonical_settings_again(self):
        url = self.open_player()["url"]
        with patch.object(direct_play.project, "canonical_rom", side_effect=AssertionError("unexpected settings read")):
            self.assertEqual(fetch(urljoin(url, "js/script.js"))[0], 200)
            self.assertEqual(fetch(urljoin(url, "gbstudio.json"))[0], 200)

    def test_changing_the_library_descriptor_invalidates_the_direct_receipt(self):
        url = self.open_player()["url"]
        (self.root / "00-other.gbsproj").write_text('{"name": "Other"}')
        self.assertEqual(fetch(url)[0], 409)
        self.assertEqual(fetch(urljoin(url, "rom/bolt.gbc"))[0], 409)
        self.assertFalse(self.player({"id": self.identifier})["ok"])

    def test_direct_frame_stops_at_the_project_root_entry_budget(self):
        url = self.open_player()["url"]
        with (
            patch.object(direct_play, "MAX_SOURCE_ENTRIES", 1),
            patch.object(direct_play, "source_revision", side_effect=AssertionError("unexpected source walk")),
        ):
            self.assertEqual(fetch(url)[0], 409)

    def test_source_revision_stops_at_the_shared_byte_budget(self):
        url = self.open_player()["url"]
        extra = self.root / "assets" / "large"
        extra.parent.mkdir(exist_ok=True)
        extra.write_bytes(b"x" * 65)
        with patch.object(direct_play, "MAX_SOURCE_BYTES", 64):
            self.assertIsNone(direct_play.source_revision(self.root, self.receipt["descriptor"]))
            self.assertEqual(fetch(urljoin(url, "gbstudio.json"))[0], 409)

    def test_old_web_export_is_available_as_fallback(self):
        web = self.root / "build" / "web"
        (web / "rom").mkdir(parents=True)
        (web / "js").mkdir()
        (web / "rom" / "old.gb").write_bytes(b"older ROM")
        (web / "index.html").write_text('<html><head></head><script src="js/script.js"></script></html>')
        (web / "gbstudio.json").write_text('{"rom":"rom/old.gb"}')
        (web / "js" / "binjgb.wasm").write_bytes(b"\0asm")
        initial = self.open_player()
        (self.root / "project" / "scene.gbsres").write_text('{"changed": true}')
        result = self.open_player()
        self.assertNotEqual(result["url"], initial["url"])
        self.assertNotIn("buildId", result)
        self.assertEqual(fetch(urljoin(result["url"], "rom/old.gb"))[2], b"older ROM")
