"""Guests of the player server (backend/player/guests.py): a ROM played from memory under its own token, which opens
nothing but that guest's own frame."""

import hashlib
import json
import re
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend import player  # noqa: E402 - the repository root goes on sys.path first
from backend.player import frame, guests  # noqa: E402 - as above
from backend.player import server as player_server  # noqa: E402 - as above
from tests.backend.player.http_client import fetch  # noqa: E402 - as above
from tests.support import isolated_home  # noqa: E402 - as above

ROM = bytes(range(256)) * 128


class Guests(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        self.server = player_server.get_server()
        self.guest = player.guest_url(ROM, True, 'Bolt <b>"Bounce"</b> & co\n')
        self.sha = hashlib.sha256(ROM).hexdigest()
        self.base = self.guest["url"].removesuffix("index.html")
        self.token = self.base.split("/")[3]

    def test_the_url_carries_its_own_token_and_the_roms_hash(self):
        self.assertEqual(self.guest["romSha256"], self.sha)
        self.assertRegex(self.token, r"^[0-9a-f]{64}$")
        self.assertNotEqual(self.token, self.server.token)
        self.assertEqual(self.base, f"http://127.0.0.1:{self.server.port}/{self.token}/rom-{self.sha}/")

    def test_the_frame_is_the_bundled_player_with_no_capture_saver_and_no_annotation_host(self):
        status, headers, body = fetch(self.guest["url"])
        html = body.decode()
        self.assertEqual(
            (status, headers["Access-Control-Allow-Origin"], headers["Cache-Control"]), (200, "*", "no-store")
        )
        context = json.loads(re.search(r'id="codex-web-annotations-context">(.*?)</script>', html).group(1))
        self.assertEqual(
            context,
            {
                "romSha256": self.sha,
                "romPath": "rom/game.gbc",
                "sourceRevision": "hermes-guest-" + self.sha[:16],
                "runtimeSha256": hashlib.sha256((frame.demo_web_dir() / "js" / "binjgb.wasm").read_bytes()).hexdigest(),
            },
        )
        self.assertIn("<script data-guest>", html)
        self.assertIn("<title>Bolt bBounce/b &amp; co</title>", html)  # the title is text, whatever it holds
        untitled = fetch(player.guest_url(ROM, True)["url"])[2].decode()
        self.assertIn("<title>Game</title>", untitled)
        self.assertNotIn(self.server.token, html)
        head = fetch(self.guest["url"], "HEAD")
        self.assertEqual((head[0], head[1]["Content-Length"], head[2]), (200, str(len(body)), b""))

    def test_its_config_names_the_rom_and_the_rom_is_the_bytes_given(self):
        status, _headers, raw = fetch(self.base + "gbstudio.json")
        self.assertEqual((status, json.loads(raw)["rom"]), (200, "rom/game.gbc"))
        status, headers, body = fetch(self.base + "rom/game.gbc")
        self.assertEqual((status, body, headers["ETag"]), (200, ROM, f'"{self.sha}"'))
        self.assertEqual(fetch(self.base + "rom/game.gb")[0], 404)
        plain = player.guest_url(ROM, False)["url"].removesuffix("index.html")
        self.assertEqual(json.loads(fetch(plain + "gbstudio.json")[2])["rom"], "rom/game.gb")
        self.assertEqual(fetch(plain + "rom/game.gb")[2], ROM)

    def test_the_bundled_players_files_and_runtime_are_served(self):
        web = frame.demo_web_dir()
        self.assertEqual(fetch(self.base + "js/script.js")[2], (web / "js" / "script.js").read_bytes())
        wasm = (web / "js" / "binjgb.wasm").read_bytes()
        status, _headers, body = fetch(f"{self.base}codex-annotations/binjgb-{hashlib.sha256(wasm).hexdigest()}.wasm")
        self.assertEqual((status, body), (200, wasm))
        self.assertEqual(fetch(self.base + self.server.annotation_path() + "/bridge.js")[0], 200)
        self.assertEqual(json.loads(fetch(self.base + "codex-states")[2]), {"states": []})

    def test_nothing_else_is_answered(self):
        for rel in ("codex-captures/abc/media", "codex-device", "codex-states/x.gbstate.json", "nothing.txt"):
            self.assertEqual(fetch(self.base + rel)[0], 404, rel)
        self.assertEqual(fetch(self.base + "%2e%2e/index.html")[0], 400)
        for rel in ("codex-captures", "codex-device", "index.html"):
            status, headers, _body = fetch(self.base + rel, "POST", b"{}", {"Content-Type": "application/json"})
            self.assertEqual((status, headers["Connection"]), (404, "close"), rel)

    def test_a_guest_token_opens_no_other_route(self):
        root = f"http://127.0.0.1:{self.server.port}"
        other = "0" * 64
        self.assertEqual(fetch(f"{root}/{self.token}/rom-{other}/index.html")[0], 409)  # another ROM's pin
        self.assertEqual(fetch(f"{root}/{self.token}/{frame.DEMO_ID}/index.html")[0], 409)  # a library game's route
        self.assertEqual(fetch(f"{root}/{other}/rom-{self.sha}/index.html")[0], 404)  # no such guest
        self.assertEqual(fetch(f"{root}/{self.server.token}/rom-{self.sha}/index.html")[0], 404)  # not a library game
        self.assertEqual(fetch(self.guest["url"], headers={"Host": "example.com"})[0], 403)

    def test_the_oldest_guest_makes_room_for_a_fifth(self):
        for _ in range(guests.MAX_GUESTS):
            newest = player.guest_url(ROM, True)
        self.assertEqual((fetch(self.guest["url"])[0], fetch(newest["url"])[0]), (404, 200))

    def test_what_is_no_cartridge_is_refused(self):
        for rom in (b"", b"\0" * (player_server.library.MAX_ROM_BYTES + 1)):
            with self.assertRaises(player.PlayerError):
                player.guest_url(rom, True)


if __name__ == "__main__":
    unittest.main()
