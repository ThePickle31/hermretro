"""A studio chat with no game and no New Game record makes a new game of the kind Custom games names the first time its
turn is read, kept for that chat: with the switch on its turns name the C template and the rules for C, with it off
they add nothing to the system prompt's GB Studio rules, and the switch turned over afterwards changes neither."""

import os
import sqlite3
import unittest
from contextlib import closing
from unittest import mock

from backend.hermes import host, workflow
from backend.catalog import games
from backend.library import hooks as library_hooks
from backend.library import rpcs as library_rpcs
from backend.setup.profile import studio_profile
from backend.setup.reset import parts as reset
from tests.support import isolated_home, make_library_game, registered_hook

IN_C = (
    '[hermretro] A new game made in this chat is written in C: create its project with chromatic_project_create, '
    'template "c". ' + workflow.C_GAME_RULES
)


class ChatKind(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.enterContext(mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": ""}))
        self.settings = {}
        self.ctx = mock.Mock(get_config=lambda key, default=None: self.settings.get(key, default))
        self.hook = registered_hook("pre_llm_call", self.ctx)

    def turn(self, chat: str, on: bool | None = None) -> str | None:
        if on is not None:
            self.settings["flag_custom_games"] = on
        return (self.hook(session_id=chat, is_first_turn=True) or {}).get("context")

    def kept(self) -> dict:
        return host.registry().load().get("chatKinds", {})

    def test_switch_on_a_chat_is_told_to_make_its_game_in_c(self):
        self.assertEqual(self.turn("plain", on=True), IN_C)
        self.assertEqual(host.registry().kept_kind(host.profile_identity(), ["plain"]), "gbdk")

    def test_switch_off_a_chat_hears_only_the_system_prompts_gb_studio_rules(self):
        self.assertIsNone(self.turn("plain", on=False))
        self.assertEqual(host.registry().kept_kind(host.profile_identity(), ["plain"]), "gbstudio")
        self.assertIn(workflow.GAME_RULES, workflow.SYSTEM_PROMPT_SECTION)

    def test_the_environment_turns_it_on(self):
        with mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": "custom_games"}):
            self.assertEqual(self.turn("plain", on=False), IN_C)

    def test_the_switch_turned_over_after_the_first_turn_changes_nothing_for_that_chat(self):
        for on in (True, False):
            with self.subTest(on=on):
                chat = f"plain-{on}"
                first = self.turn(chat, on=on)
                self.settings["flag_custom_games"] = not on
                with mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": "" if on else "custom_games"}):
                    self.assertEqual(self.turn(chat), first)
                    self.assertEqual(self.turn(f"new-{on}"), None if on else IN_C, "a new chat follows the switch")

    def test_the_kept_kind_follows_the_conversation_through_every_compaction_into_its_next_session(self):
        compacted = registered_hook("post_compaction")
        self.turn("first-session", on=True)
        compacted(session_id="second-session", old_session_id="first-session", kind="summarize")
        self.assertEqual(self.turn("second-session", on=False), IN_C)
        compacted(session_id="third-session", old_session_id="second-session", kind="summarize")
        self.assertEqual(self.turn("third-session"), IN_C)
        self.assertEqual(list(self.kept()), ["first-session"])

    def test_a_game_and_a_new_game_keep_their_context_through_a_compaction(self):
        make_library_game(self.home, "Bee Run", chat="game-chat")
        self.assertTrue(library_rpcs.rpc_build(self.ctx)({"action": "start", "stored": "new-game"})["ok"])
        compacted = registered_hook("post_compaction")
        for chat in ("game-chat", "new-game"):
            with self.subTest(chat):
                before = library_hooks.build_context(session_id=chat)["context"]
                compacted(session_id=f"{chat}-next", old_session_id=chat, kind="summarize")
                self.settings["flag_custom_games"] = True
                self.assertEqual(self.hook(session_id=f"{chat}-next")["context"], before)
        self.assertEqual(self.kept(), {})

    def test_a_game_and_a_new_game_keep_their_own_context_and_no_kind_is_kept_for_them(self):
        make_library_game(self.home, "Bee Run", chat="game-chat")
        self.settings["flag_custom_games"] = False
        self.assertTrue(library_rpcs.rpc_build(self.ctx)({"action": "start", "stored": "new-game"})["ok"])
        for chat in ("game-chat", "new-game"):
            with self.subTest(chat):
                self.assertEqual(
                    self.turn(chat, on=True),
                    library_hooks.build_context(session_id=chat, is_first_turn=True)["context"],
                )
                self.assertNotIn(IN_C, self.turn(chat))
        self.assertEqual(self.kept(), {})

    def test_a_benchmark_runs_chat_and_a_subagent_are_left_alone(self):
        host.on_subagent_start(child_session_id="child")
        self.addCleanup(host.on_subagent_stop, child_session_id="child")
        with mock.patch.object(
            library_hooks.runs, "session_of", side_effect=lambda ids: object() if "run" in ids else None
        ):
            self.assertIsNone(self.turn("run", on=True))
            self.assertIsNone(self.turn("child"))
        self.assertEqual(self.kept(), {})

    def test_the_newest_kinds_are_kept_and_the_factory_reset_forgets_gone_chats(self):
        for number in range(games.MAX_CHAT_KINDS + 2):
            with mock.patch("backend.catalog.bindings.time.time", return_value=1000.0 + number):
                self.turn(f"chat-{number}", on=True)
        self.assertEqual(sorted(self.kept()), sorted(f"chat-{n}" for n in range(2, games.MAX_CHAT_KINDS + 2)))
        host.registry().forget_chats({"chat-5"})
        self.assertEqual(list(self.kept()), ["chat-5"])

    def test_deleting_games_keeps_the_kind_of_each_chat_the_user_keeps(self):
        make_library_game(self.home, "Bee Run", chat="game-chat")
        self.turn("plain", on=True)
        self.assertTrue(reset.clear("games", self.home.data, [])["ok"])
        self.assertEqual(host.registry().load()["games"], {})
        self.assertEqual(list(self.kept()), ["plain"])
        self.assertEqual(self.turn("plain", on=False), IN_C)

    def test_a_chat_that_made_a_game_and_compacted_keeps_its_kind_after_games_are_deleted(self):
        self.assertIsNone(self.turn("plain", on=False))
        _, root = make_library_game(self.home, "Bee Run")
        host.registry().upsert(str(root), claim=(host.profile_identity(), "plain", ()))
        registered_hook("post_compaction")(session_id="plain-next", old_session_id="plain", kind="summarize")
        self.settings["flag_custom_games"] = True
        self.assertTrue(reset.clear("games", self.home.data, [])["ok"])
        self.assertIsNone(self.turn("plain-next"))
        self.assertEqual(list(self.kept()), ["plain"])

    def test_deleting_chats_drops_the_kinds_of_the_chats_that_went(self):
        studio = self.home.base / "studio"
        studio.mkdir()
        with closing(sqlite3.connect(studio / "state.db")) as db, db:
            db.execute("CREATE TABLE sessions (id TEXT, parent_session_id TEXT, model_config TEXT)")
            db.executemany("INSERT INTO sessions VALUES (?, NULL, '{}')", [("gone",), ("refused",)])
        for chat in ("gone", "refused"):
            self.turn(chat, on=True)

        def delete(home, *arguments):
            if arguments[2] == "gone":
                with closing(sqlite3.connect(home / "state.db")) as db, db:
                    db.execute("DELETE FROM sessions WHERE id = 'gone'")

        self.enterContext(mock.patch.object(studio_profile, "studio_dir", lambda: studio))
        self.enterContext(mock.patch.object(studio_profile, "studio_is_ours", lambda: True))
        self.enterContext(mock.patch.object(studio_profile, "run_hermes", delete))
        self.assertEqual(reset.clear("chats", self.home.data, [])["code"], "CHATS_LEFT")
        self.assertEqual(list(self.kept()), ["refused"])
        self.assertTrue(reset.clear("links", self.home.data, [])["ok"], "the studio profile went, with every chat")
        self.assertEqual(self.kept(), {})


if __name__ == "__main__":
    unittest.main()
