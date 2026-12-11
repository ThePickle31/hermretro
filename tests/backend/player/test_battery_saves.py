import base64
import re
import tempfile
import unittest
from pathlib import Path

from backend.library import games
from backend.player import server as player_server
from backend.system import paths
from tests.backend.player.http_client import fetch
from tests.backend.player.test_player_server import make_export
from tests.support import isolated_home, make_rom

SAVE = bytes(range(256)) * 32


class BatterySaves(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        tmp = self.enterContext(tempfile.TemporaryDirectory())
        self.root = make_export(Path(tmp).resolve())
        self.gid = games.game_id(self.root)
        self.server = player_server.get_server(lambda i: self.root if i == self.gid else None)

    def kept(self, identifier=None) -> str | None:
        status, _headers, body = fetch(self.server.url(identifier or self.gid))
        self.assertEqual(status, 200)
        found = re.search(r'<script data-save="([A-Za-z0-9+/=]*)">', body.decode())
        return found and found.group(1)

    def post(self, body: bytes, rel="codex-save", identifier=None):
        return fetch(self.server.base(identifier or self.gid) + rel, "POST", body)[0]

    def saved(self) -> Path:
        return paths.library_dir() / "saves" / f"{self.gid}.sav"

    def test_what_the_player_writes_starts_the_next_frame_of_the_game(self):
        self.assertEqual(self.kept(), "")
        self.assertEqual(self.post(SAVE), 200)
        self.assertEqual(self.saved().read_bytes(), SAVE)
        self.assertEqual(self.kept(), base64.b64encode(SAVE).decode())
        self.assertEqual(self.post(b"\1" * 512, f"rom-{'0' * 64}/codex-save"), 200)
        self.assertEqual(base64.b64decode(self.kept()), b"\1" * 512)
        self.assertEqual([path.name for path in self.root.rglob("*.sav")], [])

    def test_only_a_library_game_keeps_a_save_not_the_demo_or_a_guest(self):
        self.assertEqual(self.kept(), "")
        status, _headers, body = fetch(self.server.url("demo"))
        self.assertEqual(status, 200)
        self.assertNotIn("data-save", body.decode())
        self.assertEqual(self.post(SAVE, identifier="demo"), 404)
        guest = player_server.guest_url(make_rom(), True, "Guest")["url"]
        self.assertNotIn("data-save", fetch(guest)[2].decode())
        self.assertFalse((paths.library_dir() / "saves").exists())

    def test_a_save_is_never_empty_or_larger_than_a_cartridges_ram(self):
        self.assertEqual(self.post(b""), 400)
        self.assertEqual(self.post(b"\0" * (128 * 1024 + 1)), 413)
        self.assertFalse(self.saved().exists())
        self.saved().parent.mkdir(parents=True)
        self.saved().write_bytes(b"\0" * (128 * 1024 + 1))
        self.assertEqual(self.kept(), "")

    def test_a_game_removed_from_the_library_takes_its_save(self):
        self.assertEqual(self.post(SAVE), 200)
        games.Registry(paths.library_dir()).remove(self.gid)
        self.assertFalse(self.saved().exists())
