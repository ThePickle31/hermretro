"""The Games page's two sections and the no-chat rule for a game without its source: what ``games`` and
``game_build_status`` answer, and the binding writers that refuse such a game."""

import json
import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.hermes import host as hermes_host  # noqa: E402 - the repository root goes on sys.path first
from backend.library import layout  # noqa: E402 - the repository root goes on sys.path first
from backend.library import rpcs as library_rpcs  # noqa: E402 - the repository root goes on sys.path first
from backend.library.bindings import BindingError  # noqa: E402 - the repository root goes on sys.path first
from backend.library import play  # noqa: E402 - the repository root goes on sys.path first
from tests.support import make_project  # noqa: E402 - the repository root goes on sys.path first
from tests.support import bind_before, isolated_home, make_installed_game, make_library_game  # noqa: E402 - the repository root goes on sys.path first


def remix(root: Path) -> None:
    """``root`` made a remix in place, with the records Keep both leaves (``install_swap.keep_both``): the install
    record of the version it was edited from as ``imported.json``, and for a game without its source its checked ROM
    as ``kept-rom.json``."""
    kept = play.rom_only_record(root)
    if kept is not None:
        play.keep_rom(root, kept)
    layout.write_state(root, layout.IMPORTED_FILE, layout.state(root, layout.INSTALL_FILE))
    (root / layout.STATE_DIR / layout.INSTALL_FILE).unlink()


class Sections(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        patch = mock.patch.object(hermes_host, "try_connect", lambda _dir: (None, None))
        patch.start()
        self.addCleanup(patch.stop)
        self.ctx = mock.Mock()
        self.ctx.get_config = lambda key, default=None: {"hardware_enabled": True}.get(key, default)
        self.registry = hermes_host._registry()

    def games(self) -> dict:
        answer = library_rpcs.rpc_games(self.ctx)({})
        self.assertTrue(answer["ok"], answer)
        return {game["id"]: game for game in answer["games"]}

    def status(self, identifier: str) -> dict:
        answer = library_rpcs.rpc_game_build_status(self.ctx)({"id": identifier})
        self.assertTrue(answer["ok"], answer)
        return answer["game"]

    def test_a_downloaded_game_is_downloaded_and_every_other_game_is_mine(self):
        mine, _ = make_library_game(self.home, "Mine")
        alone, _ = make_installed_game(self.home, identifier="11" * 16, title="Alone")
        both, _ = make_installed_game(self.home, source=True, identifier="22" * 16, title="Both")
        listed = self.games()
        self.assertEqual(listed[mine]["section"], "mine")
        self.assertEqual(listed[alone]["section"], "downloaded")
        self.assertEqual(listed[both]["section"], "downloaded")
        for identifier in (mine, alone, both):  # the Emulator and the side player read the same fields
            self.assertEqual(self.status(identifier)["section"], listed[identifier]["section"])

    def test_a_remix_is_the_users_own(self):
        both, root = make_installed_game(self.home, source=True)
        alone, alone_root = make_installed_game(self.home, identifier="11" * 16, title="Alone")
        remix(root)
        remix(alone_root)
        listed = self.games()
        self.assertEqual(listed[both]["section"], "mine")
        self.assertIs(listed[both]["source"], True)
        self.assertEqual(listed[alone]["section"], "mine")

    def test_a_game_without_its_source_has_no_chat_anywhere(self):
        identifier, root = make_installed_game(self.home, chat="old-chat")  # a binding an earlier hermretro made
        game = self.games()[identifier]
        self.assertIs(game["source"], False)
        self.assertIsNone(game["chat"])
        self.assertIsNone(game["session"])
        status = self.status(identifier)
        self.assertIs(status["source"], False)
        self.assertIsNone(status["chat"])
        self.assertIsNone(status["session"])
        self.assertEqual(self.registry.get(identifier)["session"]["storedId"], "old-chat")  # its chat data stays

    def test_a_game_with_its_source_keeps_its_chat(self):
        mine, _ = make_library_game(self.home, "Mine", chat="mine-chat")
        both, _ = make_installed_game(self.home, source=True, chat="both-chat", identifier="22" * 16)
        listed = self.games()
        self.assertIs(listed[mine]["source"], True)
        self.assertEqual(listed[mine]["session"]["storedId"], "mine-chat")
        self.assertIs(listed[both]["source"], True)
        self.assertEqual(listed[both]["session"]["storedId"], "both-chat")

    def test_a_download_whose_project_file_went_to_the_trash_has_no_chat(self):
        both, root = make_installed_game(self.home, source=True, chat="both-chat", identifier="22" * 16)
        (root / "space-game.gbsproj").unlink()  # a Delete Source that stopped after its first move
        self.assertEqual(layout.state(root, layout.INSTALL_FILE)["mode"], "game+source")
        self.assertIs(self.games()[both]["source"], False)
        self.assertIs(self.status(both)["source"], False)

    def test_a_game_only_remix_has_no_chat_even_once_it_has_source_files(self):
        identifier, root = make_installed_game(self.home)
        remix(root)
        (root / "remix.gbsproj").write_text("{}")
        self.assertIs(self.games()[identifier]["source"], False)

    def test_bind_refuses_a_game_without_its_source(self):
        identifier, _ = make_installed_game(self.home)
        with self.assertRaises(BindingError) as refused:
            self.registry.bind(identifier, "new-chat", hermes_host._profile_identity())
        self.assertEqual(refused.exception.code, "NO_SOURCE")
        answer = library_rpcs.rpc_build(self.ctx)({"action": "bind", "game": identifier, "stored": "new-chat"})
        self.assertEqual(answer["code"], "NO_SOURCE")
        self.assertIsNone(self.registry.get(identifier).get("session"))

    def test_no_chat_claims_a_game_without_its_source(self):
        identifier, root = make_installed_game(self.home)
        profile = hermes_host._profile_identity()
        self.registry.build_start("pending-chat", profile)
        self.assertIsNone(self.registry.claim_pending(identifier, profile, ["pending-chat"]))
        self.assertIsNone(self.registry.claim_new(identifier, profile, "new-chat"))
        self.registry.upsert(str(root), chat={"sessionId": "c", "conversationId": "c"}, claim=(profile, "c", ()))
        self.registry.observe(
            "project_select", {}, {"projectRoot": str(root)}, False, lane_root=str(root), conversation_id="c2",
            sessions_seen=["c2"], profile=profile,
        )  # fmt: skip
        entry = self.registry.get(identifier)
        self.assertIsNone(entry.get("session"))
        self.assertIsNone(entry.get("chat"))
        self.assertIn("pending-chat", self.registry.load()["pending"])

    def test_presentations_name_no_chat_for_a_game_without_its_source(self):
        identifier, root = make_installed_game(self.home)
        bind_before(self.registry, identifier, "old-chat")
        self.registry.present(str(root), chat={"sessionId": "old-chat", "conversationId": "old-chat"})
        [shown] = library_rpcs.rpc_presentations(self.ctx)({})["presentations"]
        self.assertEqual(shown["gameId"], identifier)
        for key in ("sessionId", "conversationId", "buildConversation"):
            self.assertNotIn(key, shown)

    def test_presentations_since(self):
        root = make_project(self.home.base)
        registry = self.registry
        first = registry.present(str(root), note="one")["presentation"]
        second = registry.present(str(root), note=None)["presentation"]
        rpc = library_rpcs.rpc_presentations(self.ctx)
        with mock.patch.object(
            hermes_host, "_registry", side_effect=AssertionError("cursor should not read the library")
        ):
            cursor = rpc({"cursorOnly": True})
        self.assertTrue(cursor["ok"])
        self.assertGreaterEqual(cursor["now"], second["t"])
        self.assertEqual(cursor["presentations"], [])
        answer = rpc({"since": first["t"]})
        self.assertEqual([item["t"] for item in answer["presentations"]], [second["t"]])
        self.assertGreaterEqual(answer["now"], second["t"])
        self.assertEqual(len(rpc({})["presentations"]), 2)
        self.assertEqual(len(rpc({"since": "bad"})["presentations"]), 2)
        registry.upsert(str(root))  # other writes keep the presentations
        self.assertEqual(len(registry.presentations()), 2)

    def test_the_no_rom_answer_of_a_game_without_its_source_names_no_chat(self):
        identifier, root = make_installed_game(self.home)
        (root / "build" / "game.gbc").unlink()
        answer = library_rpcs.rpc_player(self.ctx)({"id": identifier})
        self.assertFalse(answer["ok"])
        self.assertNotIn("chat", answer["error"].lower())


class ShellRom(unittest.TestCase):
    """A downloaded game plays only ``build/game.gb[c]``: with those gone (Delete Game), nothing else in ``build/``
    counts as a build, on the shelf or in ``game_build_status``."""

    def setUp(self):
        self.home = isolated_home(self)
        patch = mock.patch.object(hermes_host, "try_connect", lambda _dir: (None, None))
        patch.start()
        self.addCleanup(patch.stop)
        self.ctx = mock.Mock()
        self.ctx.get_config = lambda key, default=None: {"hardware_enabled": True}.get(key, default)

    def test_other_roms_in_build_are_not_a_build_of_a_downloaded_game(self):
        identifier, root = make_installed_game(self.home, source=True)
        (root / "build" / "game.gbc").rename(root / "build" / "old.gbc")
        (root / "build" / "rom").mkdir()
        (root / "build" / "rom" / "game.gb").write_bytes((root / "build" / "old.gbc").read_bytes())
        [game] = library_rpcs.rpc_games(self.ctx)({})["games"]
        self.assertEqual(game["state"], "unbuilt")
        self.assertIsNone(game["rom"])
        self.assertFalse(game["webExport"])
        self.assertEqual(game["flash"], {"ok": False, "code": "NOT_BUILT"})
        status = library_rpcs.rpc_game_build_status(self.ctx)({"id": identifier})["game"]
        self.assertEqual(status["state"], "unbuilt")
        self.assertIsNone(status["rom"])
        self.assertFalse(status["webExport"])
        (root / "build" / "old.gbc").rename(root / "build" / "game.gbc")  # a canonical build plays again
        status = library_rpcs.rpc_game_build_status(self.ctx)({"id": identifier})["game"]
        self.assertEqual(status["state"], "ready")
        self.assertTrue(status["webExport"])

    def test_the_version_is_on_both_surfaces(self):
        identifier, root = make_installed_game(self.home)
        [game] = library_rpcs.rpc_games(self.ctx)({})["games"]
        self.assertEqual(game["version"], json.loads((root / "game.json").read_text())["gameVersion"])
        self.assertEqual(
            library_rpcs.rpc_game_build_status(self.ctx)({"id": identifier})["game"]["version"], game["version"]
        )


if __name__ == "__main__":
    unittest.main()
