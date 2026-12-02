"""Caching follows the bytes an iframe can load and the freshness of its mutable routes."""

import os
import re
import shutil
import unittest
from unittest import mock

from backend.library import game_id
from backend.player import assets, frame, skins
from backend.player.server import PlayerServer
from tests.backend.player.http_client import fetch
from tests.backend.player.test_player_server import PNG, make_export
from tests.support import isolated_home


class PlayerAssetCache(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_export(self.home.base)
        self.web = self.root / "build/web"
        game = game_id(self.root)
        server = PlayerServer(lambda identifier: self.root if identifier == game else None)
        self.addCleanup(server.close)
        self.base = server.base(game)
        self.demo = server.base(frame.DEMO_ID)

    def document(self, base):
        status, headers, body = fetch(base + "index.html")
        self.assertEqual((status, headers["Cache-Control"], headers["ETag"]), (200, "no-store", None))
        return body.decode()

    def asset_url(self, base, name):
        return (
            base
            + re.search(
                rf'"(?:\./)?([^" ]*{re.escape(name)}(?:\?hermretro_asset_sha256=[a-f0-9]{{64}})?)"', self.document(base)
            )[1]
        )

    def cached(self, url, policy):
        status, headers, body = fetch(url)
        self.assertEqual((status, headers["Cache-Control"]), (200, policy))
        etag = headers["ETag"]
        self.assertRegex(etag, r'^"[a-f0-9]{64}"$')
        for method in ("GET", "HEAD"):
            status, conditional, raw = fetch(url, method=method, headers={"If-None-Match": f'"old", W/{etag}'})
            self.assertEqual((status, conditional["ETag"], raw), (304, etag, b""))
            self.assertEqual(conditional["Cache-Control"], policy)
            self.assertEqual(conditional["Access-Control-Allow-Origin"], "*")
        return etag, body

    def test_an_export_rebuild_changes_only_the_changed_asset_urls(self):
        script = self.asset_url(self.base, "js/script.js")
        css = self.asset_url(self.base, "css/style.css")
        self.cached(script, "private, max-age=31536000, immutable")
        etag, _ = self.cached(css, "private, max-age=31536000, immutable")
        (self.web / "css/style.css").write_bytes(b"main{}")
        self.assertEqual(self.asset_url(self.base, "js/script.js"), script)
        fresh = self.asset_url(self.base, "css/style.css")
        self.assertNotEqual(fresh, css)
        status, headers, _ = fetch(css, headers={"If-None-Match": etag})
        self.assertEqual((status, headers["Cache-Control"]), (404, "no-store"))
        self.assertEqual(fetch(fresh)[2], b"main{}")
        status, headers, body = fetch(self.base + "css/style.css", headers={"If-None-Match": etag})
        self.assertEqual((status, headers["Cache-Control"], body), (200, "private, no-cache", b"main{}"))

    def test_large_export_files_keep_the_streaming_route(self):
        body = b"/* larger stylesheet */"
        (self.web / "css/style.css").write_bytes(body)
        with mock.patch("backend.player.assets.MAX_ASSET_BYTES", 16):
            css = self.asset_url(self.base, "css/style.css")
            self.assertEqual(css, self.base + "css/style.css")
            status, headers, received = fetch(css)
            self.assertEqual((status, headers["Cache-Control"], received), (200, "no-store", body))

    def test_custom_export_query_strings_keep_their_validator_route(self):
        index = self.web / "index.html"
        html = index.read_text().replace('src="js/binjgb.js"', 'src="js/binjgb.js?v=1"')
        index.write_text(html.replace('src="js/script.js"', 'src="js/script.js?v=custom"'))
        (self.web / "js/binjgb.js").write_bytes(b"// binjgb factory")
        html = self.document(self.base)
        for rel in ("js/binjgb.js?v=1", "js/script.js?v=custom"):
            self.assertIn(f'src="{rel}"', html)
            self.cached(self.base + rel, "private, no-cache")
        self.assertEqual(fetch(self.base + "js/binjgb.js?hermretro_asset_sha256=1")[0], 404)

    def test_deferred_player_queues_its_playback_hook_when_the_vendor_calls_binjgb(self):
        index = self.web / "index.html"
        html = index.read_text().replace('src="js/script.js"', 'defer src="js/script.js?v=custom"')
        index.write_text(html)
        html = self.document(self.base)
        startup = html.index("Binjgb=options=>{if(!playbackBound)queueMicrotask")
        handoff = html.index('new CustomEvent("hermretro-player-runtime"')
        runtime = html.index("return Promise.all", startup)
        self.assertLess(startup, handoff)
        self.assertLess(handoff, runtime)
        self.assertLess(runtime, html.index('<script defer src="js/script.js?v=custom">'))

    def test_repeated_and_over_budget_export_references_do_not_repeat_file_reads(self):
        folder = self.web / "js"
        (folder / "one.js").write_bytes(b"one")
        (folder / "two.js").write_bytes(b"two")
        first = '<script src="js/one.js"></script>'
        second = '<script src="js/two.js"></script>'
        with (
            mock.patch.object(assets, "MAX_ASSET_BYTES", 3),
            mock.patch.object(assets, "read_asset", wraps=assets.read_asset) as read,
        ):
            html = assets.version_web_assets(first + first + second, self.web)
        self.assertEqual(read.call_count, 1)
        self.assertEqual(html.count(assets.digest(b"one")), 2)
        self.assertTrue(html.endswith(second))

    def test_annotation_snapshot_skips_links_including_the_fallback_colors(self):
        modules = self.home.base / "annotation-fixture"
        modules.mkdir()
        target = self.home.base / "unrelated"
        target.write_bytes(b"not part of the module graph")
        (modules / "view.js").symlink_to(target)
        (modules / "device-colors.js").symlink_to(target)
        (modules / "other.js").mkdir()
        (modules / "bridge.js").write_bytes(b"export {}")
        with mock.patch.object(skins, "rail_entries", return_value=[]):
            colors = frame.device_colors(modules / "device-colors.js")
            self.assertIsNone(colors)
        self.assertEqual(assets.annotation_snapshot(modules, colors)[1], {"bridge.js": b"export {}"})

    def test_annotation_read_closes_descriptor_when_the_stream_cannot_open(self):
        path = self.web / "js/script.js"
        open_fd, opened = os.open, []

        def tracked_open(*args, **kwargs):
            opened.append(open_fd(*args, **kwargs))
            return opened[-1]

        with (
            mock.patch.object(assets.os, "open", side_effect=tracked_open),
            mock.patch.object(assets.os, "fdopen", side_effect=OSError),
        ):
            self.assertIsNone(assets.annotation_bytes(path))
        [descriptor] = opened
        with self.assertRaises(OSError):
            os.fstat(descriptor)

    def test_a_new_annotation_module_gets_a_new_graph_url(self):
        modules = self.home.base / "annotations"
        shutil.copytree(frame.annotations_dir(), modules)
        with mock.patch("backend.player.server.annotations_dir", return_value=modules):
            bridge = self.asset_url(self.demo, "bridge.js")
            sibling = bridge.removesuffix("bridge.js") + "view.js"
            _, body = self.cached(sibling, "private, max-age=31536000, immutable")
            (modules / "view.js").write_bytes(body + b"\n// Updated player view")
            fresh = self.asset_url(self.demo, "bridge.js")
            self.assertNotEqual(fresh, bridge)
            self.assertEqual(fetch(sibling)[2], body)
            self.assertNotEqual(fetch(fresh.removesuffix("bridge.js") + "view.js")[2], body)

    def test_personal_skin_art_revalidates_and_skin_metadata_versions_the_module(self):
        personal = self.home.home / "skins/supply-co"
        personal.mkdir(parents=True)
        skin = personal / "skin.png"
        bundled = (skins.SKINS_DIR / "supply-co/skin.png").read_bytes()
        skin.write_bytes(bundled)
        bridge = self.asset_url(self.demo, "bridge.js")
        art = bridge.removesuffix("bridge.js") + "chromatic-supply-co.png"
        etag, _ = self.cached(art, "private, no-cache")
        skin.write_bytes(PNG)
        status, headers, body = fetch(art, headers={"If-None-Match": etag})
        self.assertEqual((status, headers["Cache-Control"], body), (200, "private, no-cache", PNG))
        self.assertNotEqual(headers["ETag"], etag)
        self.assertEqual(self.asset_url(self.demo, "bridge.js"), bridge)
        (personal / "skin.json").write_text('{"name":"Personal Cloud"}')
        new_bridge = self.asset_url(self.demo, "bridge.js")
        self.assertNotEqual(new_bridge, bridge)
        self.assertIn(b"Personal Cloud", fetch(new_bridge.removesuffix("bridge.js") + "device-colors.js")[2])

    def test_wasm_identity_and_mutable_rom_and_config_revalidate(self):
        digest = re.search(r'binjgb-([a-f0-9]{64})\.wasm', self.document(self.base))[1]
        wasm = self.base + f"codex-annotations/binjgb-{digest}.wasm"
        self.cached(wasm, "private, max-age=31536000, immutable")
        (self.web / "js/binjgb.wasm").write_bytes(b"updated runtime")
        self.assertEqual(fetch(wasm)[0], 404)
        self.assertNotIn(digest, self.document(self.base))
        for rel, changed in (("rom/test.gbc", b"new rom"), ("gbstudio.json", b'{"rom":"rom/test.gbc"}')):
            url = self.base + rel
            etag, _ = self.cached(url, "private, no-cache")
            (self.web / rel).write_bytes(changed)
            status, headers, body = fetch(url, headers={"If-None-Match": etag})
            self.assertEqual((status, body), (200, changed))
            self.assertNotEqual(headers["ETag"], etag)
