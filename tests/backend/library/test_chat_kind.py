"""A studio chat with no game and no New Game record makes a new game of the kind Custom games names the first time its
turn is read, kept for that chat: with the switch on its turns name the C template and the rules for C, with it off
they add nothing to the system prompt's GB Studio rules, and the switch turned over afterwards changes neither."""

import os
import unittest
from unittest import mock

from backend.hermes import host, workflow
from backend.library import games
from backend.library import hooks as library_hooks
from backend.library import rpcs as library_rpcs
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
        return host._registry().load().get("chatKinds", {})

    def test_switch_on_a_chat_is_told_to_make_its_game_in_c(self):
        self.assertEqual(self.turn("plain", on=True), IN_C)
        self.assertEqual(host._registry().kept_kind(host._profile_identity(), ["plain"]), "gbdk")

    def test_switch_off_a_chat_hears_only_the_system_prompts_gb_studio_rules(self):
        self.assertIsNone(self.turn("plain", on=False))
        self.assertEqual(host._registry().kept_kind(host._profile_identity(), ["plain"]), "gbstudio")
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
            library_hooks.benchmark, "session_of", side_effect=lambda ids: object() if "run" in ids else None
        ):
            self.assertIsNone(self.turn("run", on=True))
            self.assertIsNone(self.turn("child"))
        self.assertEqual(self.kept(), {})

    def test_the_newest_kinds_are_kept_and_the_factory_reset_forgets_gone_chats(self):
        for number in range(games.MAX_CHAT_KINDS + 2):
            with mock.patch("backend.library.bindings.time.time", return_value=1000.0 + number):
                self.turn(f"chat-{number}", on=True)
        self.assertEqual(sorted(self.kept()), sorted(f"chat-{n}" for n in range(2, games.MAX_CHAT_KINDS + 2)))
        host._registry().forget_chats({"chat-5"})
        self.assertEqual(list(self.kept()), ["chat-5"])


if __name__ == "__main__":
    unittest.main()
