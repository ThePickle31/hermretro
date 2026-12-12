import base64
import re
import unittest
from pathlib import Path

from backend.catalog import games
from backend.player import server as player_server
from backend.system import paths
from tests.backend.player.http_client import fetch
from tests.backend.player.test_player_server import make_export
from tests.support import isolated_home, make_rom

SAVE = bytes(range(256)) * 32


class BatterySaves(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.root = make_export(self.base)
        self.gid = games.Registry(paths.library_dir()).upsert(str(self.root))["id"]
        self.server = player_server.get_server(lambda i: self.root if i == self.gid else None)

    def opened(self, identifier=None) -> tuple[bytes, str] | None:
        """The save and revision a new frame of the game starts on."""
        status, _headers, body = fetch(self.server.url(identifier or self.gid))
        self.assertEqual(status, 200)
        found = re.search(r'<script data-save="([A-Za-z0-9+/=]*)" data-save-revision="([0-9a-f]{64})">', body.decode())
        return found and (base64.b64decode(found.group(1)), found.group(2))

    def post(self, body: bytes, revision: str, rel="codex-save", identifier=None):
        status, _headers, answer = fetch(
            f"{self.server.base(identifier or self.gid)}{rel}?revision={revision}", "POST", body
        )
        return status, answer

    def saved(self) -> Path:
        return paths.library_dir() / "saves" / f"{self.gid}.sav"

    def test_what_the_player_writes_starts_the_next_frame_of_the_game(self):
        none, first = self.opened()
        self.assertEqual(none, b"")
        status, _answer = self.post(SAVE, first)
        self.assertEqual(status, 200)
        self.assertEqual(self.saved().read_bytes(), SAVE)
        kept, revision = self.opened()
        self.assertEqual(kept, SAVE)
        self.assertEqual(self.post(b"\1" * 512, revision, f"rom-{'0' * 64}/codex-save")[0], 200)
        self.assertEqual(self.opened()[0], b"\1" * 512)
        self.assertEqual([path.name for path in self.root.rglob("*.sav")], [])

    def test_only_a_library_game_keeps_a_save_not_the_demo_or_a_guest(self):
        self.assertEqual(self.opened()[0], b"")
        status, _headers, body = fetch(self.server.url("demo"))
        self.assertEqual(status, 200)
        self.assertNotIn("data-save", body.decode())
        self.assertEqual(self.post(SAVE, "0" * 64, identifier="demo")[0], 404)
        guest = player_server.guest_url(make_rom(), True, "Guest")["url"]
        self.assertNotIn("data-save", fetch(guest)[2].decode())
        self.assertFalse((paths.library_dir() / "saves").exists())

    def test_a_save_is_never_empty_or_larger_than_a_cartridges_ram(self):
        revision = self.opened()[1]
        self.assertEqual(self.post(b"", revision)[0], 400)
        self.assertEqual(self.post(b"\0" * (128 * 1024 + 1), revision)[0], 413)
        self.assertFalse(self.saved().exists())
        self.saved().parent.mkdir(parents=True)
        self.saved().write_bytes(b"\0" * (128 * 1024 + 1))
        self.assertEqual(self.opened()[0], b"")

    def test_a_game_removed_from_the_library_takes_its_save(self):
        self.assertEqual(self.post(SAVE, self.opened()[1])[0], 200)
        games.Registry(paths.library_dir()).remove(self.gid)
        self.assertFalse(self.saved().exists())

    def test_an_older_players_write_or_the_bytes_already_kept_publish_nothing(self):
        first, second = self.opened()[1], self.opened()[1]
        status, answer = self.post(SAVE, first)
        self.assertEqual(status, 200)
        newer = re.search(rb'"revision": "([0-9a-f]{64})"', answer).group(1).decode()
        kept = self.saved().stat()
        self.assertEqual(self.post(b"\2" * 512, second)[0], 409)
        self.assertEqual(self.saved().read_bytes(), SAVE)
        status, answer = self.post(SAVE, newer)
        self.assertEqual((status, newer), (200, re.search(rb'"revision": "([0-9a-f]{64})"', answer).group(1).decode()))
        self.assertEqual(self.saved().stat().st_ino, kept.st_ino, "the same bytes are not written again")

    def test_an_open_player_never_writes_into_the_game_that_took_its_place(self):
        revision = self.opened()[1]
        self.root.rename(self.base / "moved-away")
        make_export(self.base)
        self.assertEqual(self.post(SAVE, revision)[0], 409)
        self.assertFalse(self.saved().exists())
