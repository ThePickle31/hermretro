"""A game written in C plays its ROM in hermretro's own player (the shell), as an installed game does: no web export,
no direct-player receipt. Presenting it is held to the same build and playtest checks."""

import hashlib
import json
import os
import time
import unittest
from unittest import mock

from backend import catalog
from backend.hermes import host as hermes_host
from backend.catalog import pipeline, play
from backend.library import tools as library_tools
from backend.player import rpcs as player_rpcs, server as player_server
from tests.backend.player.http_client import fetch
from tests.support import complete_card, isolated_home, make_library_game, make_rom, record_build

CHAT = "c-chat"


def write(root, name, data):
    path = root / name
    path.parent.mkdir(parents=True, exist_ok=True)
    (path.write_bytes if isinstance(data, bytes) else path.write_text)(data)
    return path


def older(path):
    moment = path.stat().st_mtime - 120
    os.utime(path, (moment, moment))


def newer(path):
    moment = path.stat().st_mtime + 120
    os.utime(path, (moment, moment))


class CGamePlay(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        patch = mock.patch.object(hermes_host, "try_connect", lambda _dir: (None, None))
        patch.start()
        self.addCleanup(patch.stop)
        self.ctx = mock.Mock(get_config=lambda key, default=None: default)

    def game(self, built=True, recorded=True, name="Dot Run"):
        self.chat = CHAT if name == "Dot Run" else f"{CHAT}-{name}"
        self.id, self.root = make_library_game(self.home, name, c=True, built=built, chat=self.chat, recorded=recorded)
        complete_card(self.root)
        self.rom = self.root / "build" / "game.gbc"

    def listed(self):
        [game] = [game for game in hermes_host.registry().library() if game["id"] == self.id]
        return game

    def present(self):
        with mock.patch.object(
            library_tools.player_server, "get_server", **{"return_value.play_url.return_value": "http://player/"}
        ):
            answer = library_tools.present_game_handler({}, conversation_id=self.chat, session_id=self.chat)
        return json.loads(answer)

    def play(self):
        self.addCleanup(self.close_player)
        return player_rpcs.rpc_player(self.ctx)({"id": self.id})

    def test_a_built_c_game_plays_its_rom_in_the_shell(self):
        self.game()
        sha = hashlib.sha256(self.rom.read_bytes()).hexdigest()
        self.assertTrue(play.plays_in_shell(self.root))
        self.assertEqual(play.verified(self.root)["relative"], "build/game.gbc")
        listed = self.listed()
        self.assertEqual((listed["kind"], listed["state"], listed["shell"]), ("gbdk", "ready", True))
        self.assertEqual((listed["rom"]["sha256"], listed["web"]["sha256"]), (sha, sha))
        self.addCleanup(self.close_player)
        played = player_rpcs.rpc_player(self.ctx)({"id": self.id})
        self.assertTrue(played["ok"], played)
        self.assertEqual(played["romSha256"], sha)
        self.assertNotIn("buildId", played, "no direct-player receipt")
        base = played["url"][: -len("index.html")]
        status, _headers, config = fetch(base + "gbstudio.json")
        self.assertEqual(status, 200)
        status, _headers, served = fetch(base + json.loads(config)["rom"])
        self.assertEqual((status, hashlib.sha256(served).hexdigest()), (200, sha))

    def close_player(self):
        if player_server._server is not None:
            player_server._server.close()
            player_server._server = None

    def test_a_built_c_game_is_presented(self):
        self.game()
        shown = self.present()
        self.assertTrue(shown["ok"], shown)
        self.assertEqual(shown["studio"]["gameId"], self.id)
        self.assertNotIn("unfinished", shown)

    def test_an_unbuilt_c_game_is_neither_played_nor_presented(self):
        self.game(built=False)
        played = player_rpcs.rpc_player(self.ctx)({"id": self.id})
        self.assertFalse(played["ok"])
        self.assertIn("no ROM yet", played["error"])
        refused = self.present()
        self.assertEqual(refused["code"], "BUILD_FIRST")
        self.assertIn("no ROM yet", refused["error"])
        self.assertEqual(self.listed()["state"], "unbuilt")

    def test_a_c_game_edited_after_its_build_is_not_presented(self):
        self.game()
        main = self.root / "src" / "main.c"
        main.write_text("void main(void) { for (;;) {} }\n")
        later = self.rom.stat().st_mtime + 30
        os.utime(main, (later, later))
        refused = self.present()
        self.assertEqual(refused["code"], "BUILD_FIRST")
        self.assertTrue(refused["nextStep"].startswith(play.ROM_BUILD))
        self.assertEqual(self.listed()["state"], "changed")

    def test_a_c_game_whose_sources_differ_from_its_build_record_is_held(self):
        self.game()
        record_build(self.root, sources="0" * 64)  # built from other files than these, whatever the file times say
        refused = self.present()
        self.assertEqual(refused["code"], "BUILD_FIRST")
        self.assertIn("changed after the last build", refused["error"])

    def test_a_c_game_whose_last_build_failed_is_held(self):
        self.game()
        record_build(self.root, ok=False, t=time.time() + 5)
        refused = self.present()
        self.assertEqual(refused["code"], "BUILD_FIRST")
        self.assertIn("failed", refused["error"])
        self.assertEqual(self.listed()["state"], "failed")

    def test_a_c_game_with_no_build_record_is_held(self):
        self.game(recorded=False)
        refused = self.present()
        self.assertEqual(refused["code"], "BUILD_FIRST")
        self.assertIn("No chromatic_rom_build", refused["error"])

    def test_the_shelf_play_and_present_agree_by_the_recorded_build(self):
        for name, change, ready in (
            ("deleted", lambda root: (root / "src" / "extra.c").unlink(), False),
            ("added", lambda root: older(write(root, "src/new.h", "#define N 1\n")), False),
            ("resaved", lambda root: newer(write(root, "src/main.c", (root / "src" / "main.c").read_text())), True),
            ("descriptor", lambda root: older(write(root, "gbdk.json", '{"name": "Dot Run 2"}')), False),
            ("rom", lambda root: newer(write(root, "build/game.gbc", make_rom(fill=7))), False),
            ("linked", lambda root: (root / "src" / "outside").symlink_to(self.home.base), False),
        ):
            with self.subTest(name):
                self.game(name=name)
                write(self.root, "src/extra.c", "int extra;\n")
                older(self.root / "src" / "extra.c")
                record_build(self.root)
                change(self.root)
                rom = hashlib.sha256(self.rom.read_bytes()).hexdigest()
                listed = self.listed()
                self.assertEqual((listed["state"], listed["webExport"]), ("ready" if ready else "changed", True))
                played = self.play()
                self.assertEqual((played["ok"], played["romSha256"]), (True, rom), "Play, or Play last build")
                shown = self.present()
                self.assertEqual(shown.get("ok") is not False, ready, shown)
                if not ready:
                    self.assertEqual(shown["code"], "BUILD_FIRST")

    def test_a_c_game_whose_sources_a_build_refuses_says_so(self):
        for name, refuse in (("linked", self.link_a_folder), ("project", self.link_the_project_file)):
            with self.subTest(name):
                self.game(name=name)
                refuse(self.root)
                listed = self.listed()
                self.assertEqual((listed["kind"], listed["state"]), ("gbdk", "changed"))
                refused = self.present()
                self.assertEqual(refused["code"], "BUILD_FIRST")
                self.assertIn(pipeline.UNBUILDABLE, refused["error"])

    def link_a_folder(self, root):
        (root / "src" / "outside").symlink_to(self.home.base)

    def link_the_project_file(self, root):
        moved = self.home.base / f"{root.name}.json"
        (root / "gbdk.json").rename(moved)
        (root / "gbdk.json").symlink_to(moved)

    def test_a_gb_studio_games_shelf_still_goes_by_file_times(self):
        identifier, root = make_library_game(self.home, "Studio")
        scene = next((root / "project").rglob("*.gbsres"))
        newer(write(root, scene.relative_to(root).as_posix(), scene.read_text()))
        listed = [game for game in hermes_host.registry().library() if game["id"] == identifier][0]
        self.assertEqual(listed["state"], "changed", "identical bytes saved later, as before")

    def test_a_gb_studio_game_still_plays_its_web_export(self):
        identifier, root = make_library_game(self.home, "Studio")
        self.assertFalse(play.plays_in_shell(root))
        self.assertFalse(catalog.project.written_in_c(root))
        listed = [game for game in hermes_host.registry().library() if game["id"] == identifier][0]
        self.assertEqual(listed["kind"], "gbstudio")
        self.assertNotIn("shell", listed)


if __name__ == "__main__":
    unittest.main()
