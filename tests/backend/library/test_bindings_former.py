"""The chats a game let go of (``formerSessions``), which Delete deletes too, and a game in a folder another game's
records were left at."""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.hermes import host as hermes_host  # noqa: E402 - the repository root goes on sys.path first
from backend.library import bindings, layout  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home, make_library_game  # noqa: E402 - the repository root goes on sys.path first


class FormerSessions(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.registry = hermes_host._registry()
        self.profile = hermes_host._profile_identity()
        self.game, self.root = make_library_game(self.home, chat="first")

    def former(self, identifier=None) -> list[str]:
        entry = self.registry.load()["games"][identifier or self.game]
        return [item["storedId"] for item in bindings.former_sessions(entry)]

    def test_stop_editing_keeps_the_chat_it_lets_go_of(self):
        self.registry.note_alias(self.profile, "first", "first-run-2")
        self.assertTrue(self.registry.unbind(self.game, "first", self.profile))
        self.assertEqual(self.former(), ["first"])
        [item] = bindings.former_sessions(self.registry.load()["games"][self.game])
        self.assertEqual(item["aliases"], ["first-run-2"])
        self.assertEqual(item["profile"], self.profile)
        self.assertIsInstance(item["until"], float)

    def test_a_replaced_conversation_is_kept_too(self):
        self.registry.bind(self.game, "second", self.profile, replace="first")
        self.assertEqual(self.former(), ["first"])
        self.registry.unbind(self.game, "second", self.profile)
        self.assertEqual(self.former(), ["first", "second"])

    def test_only_the_newest_are_kept(self):
        current = "first"
        for number in range(bindings.MAX_FORMER + 3):
            self.registry.bind(self.game, f"chat-{number}", self.profile, replace=current)
            current = f"chat-{number}"
        former = self.former()
        self.assertEqual(len(former), bindings.MAX_FORMER)
        self.assertEqual(former[-1], f"chat-{bindings.MAX_FORMER + 1}")

    def test_a_move_carries_them(self):
        self.registry.unbind(self.game, "first", self.profile)
        moved = self.root.parent / "Moved"
        self.root.rename(moved)
        _old, new = self.registry.move(str(self.root), str(moved))
        self.assertEqual(self.former(new), ["first"])

    def test_forget_chats_prunes_them_as_it_prunes_the_binding(self):
        self.registry.bind(self.game, "second", self.profile, replace="first")
        self.registry.forget_chats({"second"})
        entry = self.registry.load()["games"][self.game]
        self.assertNotIn("formerSessions", entry)
        self.assertEqual(entry["session"]["storedId"], "second")
        self.registry.unbind(self.game, "second", self.profile)
        self.registry.forget_chats({"second"})
        self.assertEqual(self.former(), ["second"])

    def test_forget_game_chats_lets_go_of_every_chat_and_keeps_a_first_plan_owed(self):
        self.registry.bind(self.game, "second", self.profile, replace="first")
        data = self.registry.load()
        data["games"][self.game]["session"]["plan"] = True
        self.registry._save(data)
        self.registry.forget_game_chats(self.game)
        entry = self.registry.load()["games"][self.game]
        for key in ("session", "formerSessions", "chat"):
            self.assertNotIn(key, entry)
        self.assertIs(entry["initialPlan"], True)

    def test_remove_takes_the_game_its_presentations_and_its_thumbnail(self):
        self.registry.present(str(self.root), chat={"sessionId": "first", "conversationId": "first"})
        self.registry.save_thumb(self.game, b"\x89PNG")
        other, other_root = make_library_game(self.home, "Other")
        self.registry.present(str(other_root))
        self.assertEqual(self.registry.remove(self.game)["id"], self.game)
        self.assertIsNone(self.registry.get(self.game))
        self.assertEqual([item["gameId"] for item in self.registry.presentations()], [other])
        self.assertFalse((self.registry.thumbs / f"{self.game}.png").exists())
        self.assertIsNone(self.registry.remove(self.game))  # safe to repeat


class AnotherGameInTheFolder(unittest.TestCase):
    """A Delete that stopped after its move leaves the old game's records at a folder name another game may take."""

    def setUp(self):
        self.home = isolated_home(self)
        self.registry = hermes_host._registry()
        self.profile = hermes_host._profile_identity()

    def made(self, chat: str):
        game, root = make_library_game(self.home, chat=chat)
        self.registry.library()  # the shelf gives the game its layout, so its next record names its identity
        self.registry.upsert(str(root))
        return game, root

    def test_a_new_game_at_a_deleted_games_folder_takes_none_of_its_records(self):
        game, root = self.made("old-chat")
        self.registry.unbind(game, "old-chat", self.profile)
        self.registry.bind(game, "newer-chat", self.profile)
        self.assertIsInstance(self.registry.load()["games"][game].get("identity"), str)
        layout.write_state(root, layout.IDENTITY_FILE, {"id": "cd" * 16})  # another game in the same folder
        entry = self.registry.upsert(str(root))
        self.assertEqual(entry["id"], game)
        for key in ("session", "chat", "formerSessions", "lastBuild"):
            self.assertNotIn(key, entry)
        self.assertEqual(self.registry.load()["games"][game]["identity"], "cd" * 16)

    def test_the_same_game_keeps_its_records(self):
        game, root = self.made("chat")
        entry = self.registry.upsert(str(root))
        self.assertEqual(entry["session"]["storedId"], "chat")
        self.assertEqual(self.registry.load()["games"][game]["identity"], layout.game_identity(root))


if __name__ == "__main__":
    unittest.main()
