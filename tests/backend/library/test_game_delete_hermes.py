"""Delete with a Hermes too old to read its chats (backend/library/deletion.py, delete_chats.py): its own refusal,
never Busy, for a game that has chats."""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from tests.backend.library.delete_case import DeleteCase  # noqa: E402 - the repository root goes on sys.path first
from tests.support import make_library_game  # noqa: E402


class TooOld(DeleteCase):
    def test_a_game_with_chats_waits_for_an_update_of_hermes(self):
        game, root = make_library_game(self.home, chat="chat-1")
        self.hermes.add(self.profile_home, "chat-1")
        self.hermes.too_old = True
        plan = self.plan(game, root)
        self.assertEqual(plan["hermes"]["code"], "HERMES_TOO_OLD")
        self.assertIn("Update Hermes", plan["hermes"]["error"])
        self.assertFalse(plan["busy"])
        self.refused("HERMES_TOO_OLD", game, root, "everything")
        self.assertTrue(root.is_dir())
        self.assertEqual(self.trashed(), set())
        self.assertIn("chat-1", self.hermes.rows[self.profile_home])

    def test_a_game_without_chats_needs_no_reader(self):
        game, root = make_library_game(self.home)
        self.hermes.too_old = True
        self.assertEqual(self.plan(game, root)["hermes"], {"ok": True})
        self.assertEqual(self.delete(game, root, "everything")["part"], "everything")


if __name__ == "__main__":
    unittest.main()
