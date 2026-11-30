"""Caching follows the bytes an iframe can load and the freshness of its mutable routes."""

import re
import shutil
import unittest
from unittest import mock

from backend.library import game_id
from backend.player import frame, skins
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
