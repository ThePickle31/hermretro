"""Verified direct playback goes through the ordinary player RPC and pins every frame to its own settings."""

import http.client
import json
import os
import re
import unittest
from collections import OrderedDict
from pathlib import Path
from unittest.mock import Mock, patch
from urllib.parse import urljoin, urlsplit

from backend.hermes import host
from backend.library import direct_play, games, rpcs, shelf
from backend.player import http_response, server as player_server
from backend.player.server import PlayerServer
from tests.backend.player.http_client import fetch, multipart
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

    def test_streamed_capture_uses_the_verified_direct_build_identity(self):
        result = self.open_player()
        url = result["url"]
        generation = re.search(rb'"generation": "([a-f0-9]{32})"', fetch(url)[2])[1].decode()
        media = b"direct player recording"
        body, content_type = multipart(
            [
                ("kind", b"video", None, None),
                ("metadata", b'{"width":160}', None, None),
                ("media", media, "recording.webm", "video/webm"),
            ]
        )
        headers = {"Content-Type": content_type, "x-codex-preview-capture": generation}
        # A direct token cannot authorize a write through the unpinned export route.
        self.assertEqual(fetch(self.server.base(self.identifier) + "codex-captures", "POST", body, headers)[0], 409)
        status, _, raw = fetch(urljoin(url, "codex-captures"), "POST", body, headers)
        self.assertEqual(status, 200, raw)
        capture = json.loads(raw)
        sidecar = json.loads(Path(capture["metadataPath"]).read_bytes())
        self.assertEqual(sidecar["sourceRevision"], self.receipt["sourceRevision"])
        self.assertEqual(sidecar["romSha256"], result["romSha256"])
        self.assertEqual(fetch(self.server.capture_url(self.identifier, capture["id"]))[2], media)

        published = set((self.root / "captures").iterdir())
        read_capture = player_server.read_capture

        def edit_after_upload(*args):
            parsed = read_capture(*args)
            (self.root / self.receipt["descriptor"]).write_text("{}")
            return parsed

        with patch.object(player_server, "read_capture", side_effect=edit_after_upload):
            status, response_headers, _ = fetch(urljoin(url, "codex-captures"), "POST", body, headers)
        self.assertEqual(status, 409)
        self.assertNotEqual(response_headers.get("Connection"), "close")  # the upload was fully read
        self.assertEqual(set((self.root / "captures").iterdir()), published)

    def test_rom_uses_the_verified_sha_for_revalidation_and_still_rejects_changed_bytes(self):
        result = self.open_player()
        url = urljoin(result["url"], self.receipt["config"]["rom"])
        etag = f'"{result["romSha256"]}"'
        with patch.object(http_response, "digest", side_effect=AssertionError("response hashed the ROM twice")):
            status, headers, body = fetch(url)
            self.assertEqual((status, headers["ETag"], body), (200, etag, self.rom.read_bytes()))
            status, headers, body = fetch(url, headers={"If-None-Match": etag})
            self.assertEqual((status, headers["ETag"], body), (304, etag, b""))
            self.rom.write_bytes(b"modified ROM")
            self.assertEqual(fetch(url, headers={"If-None-Match": etag})[0], 409)

    def test_a_cancelled_rom_response_closes_without_a_second_write_and_keeps_serving(self):
        url = urljoin(self.open_player()["url"], self.receipt["config"]["rom"])
        status_codes = []
        send = player_server._Handler._send

        def send_or_disconnect(handler, status, *args, **kwargs):
            if handler.headers.get("x-test-disconnect"):
                status_codes.append(status)
                raise BrokenPipeError("iframe was replaced")
            return send(handler, status, *args, **kwargs)

        with (
            patch.object(player_server._Handler, "_send", send_or_disconnect),
            patch.object(player_server.logger, "exception") as logged,
        ):
            target = urlsplit(url)
            connection = http.client.HTTPConnection(target.hostname, target.port, timeout=5)
            try:
                connection.request("GET", target.path, headers={"x-test-disconnect": "1"})
                with self.assertRaises(http.client.RemoteDisconnected):
                    connection.getresponse()
            finally:
                connection.close()
            self.assertEqual(status_codes, [200])
            logged.assert_not_called()
            self.assertEqual(fetch(url)[2], self.rom.read_bytes())

        with (
            patch.object(player_server._Handler, "_direct_rom", side_effect=RuntimeError("unexpected failure")),
            self.assertLogs(player_server.logger, level="ERROR") as log,
        ):
            self.assertEqual(fetch(url)[0], 500)
        self.assertIn("hermretro player server failed on GET", log.output[0])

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

    def add_web_fallback(self):
        web = self.root / "build" / "web"
        (web / "rom").mkdir(parents=True)
        (web / "js").mkdir()
        (web / "rom" / "old.gb").write_bytes(b"older ROM")
        (web / "index.html").write_text('<html><head></head><script src="js/script.js"></script></html>')
        (web / "gbstudio.json").write_text('{"rom":"rom/old.gb"}')
        (web / "js" / "binjgb.wasm").write_bytes(b"\0asm")

    def test_old_web_export_is_available_as_fallback(self):
        self.add_web_fallback()
        initial = self.open_player()
        (self.root / "project" / "scene.gbsres").write_text('{"changed": true}')
        result = self.open_player()
        self.assertNotEqual(result["url"], initial["url"])
        self.assertNotIn("buildId", result)
        self.assertEqual(fetch(urljoin(result["url"], "rom/old.gb"))[2], b"older ROM")

    def test_play_from_the_catalog_falls_back_after_a_same_size_edit_with_restored_mtime(self):
        self.add_web_fallback()
        ctx = Mock()
        ctx.get_config.return_value = False
        with patch.object(games, "FIRST_CARDS_PER_SECTION", 0):
            catalog = rpcs.rpc_games(ctx)({"summary": True, "catalog": True})
        self.assertEqual(catalog["games"][0]["state"], "unchecked")
        descriptor = self.root / self.receipt["descriptor"]
        stamp = descriptor.stat()
        original = descriptor.read_bytes()
        changed = original.replace(b"Bolt", b"Volt")
        self.assertNotEqual(original, changed)
        descriptor.write_bytes(changed)
        os.utime(descriptor, ns=(stamp.st_atime_ns, stamp.st_mtime_ns))
        result = self.open_player()
        self.assertNotIn("buildId", result)
        self.assertEqual(fetch(urljoin(result["url"], "rom/old.gb"))[2], b"older ROM")


class DirectShelf(unittest.TestCase):
    def setUp(self):
        self.root = make_project(isolated_home(self).base.resolve(), "Shelf", web=True)
        self.entry = record_build(self.root, directPlayer=direct_receipt(self.root))
        self.last = self.entry["lastBuild"]
        cache = patch.object(direct_play, "_shelf_cache", OrderedDict())
        cache.start()
        self.addCleanup(cache.stop)

    def listed(self):
        return host._registry().library()[0]

    def test_only_the_shelf_reuses_the_verified_build_without_payload_reads(self):
        first = self.listed()
        self.assertIn("buildId", first["web"])
        with (
            patch.object(direct_play.project, "file_sha256", wraps=direct_play.project.file_sha256) as source,
            patch.object(direct_play, "read_rom", wraps=direct_play.read_rom) as rom,
        ):
            self.assertEqual(self.listed(), first)
            source.assert_not_called()
            rom.assert_not_called()
            artifacts, _ = shelf.artifacts_for(self.root, self.last, require_web_rom=True)
            self.assertEqual(artifacts["web"], first["web"])
            self.assertTrue(source.called)
            rom.assert_called_once()

    def test_source_edit_and_rom_replacement_invalidate_the_warm_shelf(self):
        first = self.listed()["web"]
        source = self.root / self.last["directPlayer"]["descriptor"]
        before = source.read_bytes()
        times = source.stat()
        source.write_bytes(before.replace(b"Shelf", b"Shift"))
        os.utime(source, ns=(times.st_atime_ns, times.st_mtime_ns))
        self.assertNotIn("buildId", self.listed()["web"])
        source.write_bytes(before)
        os.utime(source, ns=(times.st_atime_ns, times.st_mtime_ns))
        self.assertEqual(self.listed()["web"], first)
        rom = self.root / self.last["directPlayer"]["romPath"]
        data = rom.read_bytes()
        rom.unlink()
        rom.write_bytes(bytes([data[0] ^ 1]) + data[1:])
        self.assertNotIn("buildId", self.listed()["web"])
        rom.unlink()
        self.assertTrue(self.listed()["webExport"])
        (self.root / "build/web/index.html").unlink()
        self.assertFalse(self.listed()["webExport"])

    def test_denied_read_access_cannot_reuse_a_warm_receipt(self):
        self.assertIn("buildId", self.listed()["web"])
        access = os.access
        descriptor = self.root / self.last["directPlayer"]["descriptor"]

        def denied(path, mode, **options):
            return path != descriptor and access(path, mode, **options)

        with patch.object(direct_play.os, "access", side_effect=denied):
            self.assertNotIn("buildId", self.listed()["web"])
        self.assertIn("buildId", self.listed()["web"])

    def test_rom_swapped_during_verification_does_not_publish_a_shelf_entry(self):
        read = direct_play.read_rom
        rom = self.root / self.last["directPlayer"]["romPath"]

        def swapped(root, receipt):
            data = read(root, receipt)
            rom.unlink()
            rom.write_bytes(bytes([data[0] ^ 1]) + data[1:])
            return data

        with patch.object(direct_play, "read_rom", side_effect=swapped):
            self.assertNotIn("buildId", self.listed()["web"])
        self.assertFalse(direct_play._shelf_cache)
