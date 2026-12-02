"""The first shelf request verifies a small prefix and leaves complete callers unchanged."""

import unittest
from unittest.mock import Mock, patch

from backend.library import games, rpcs, shelf
from tests.support import isolated_home, make_installed_game, make_library_game


class FirstShelf(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        ctx = Mock()
        ctx.get_config.return_value = False
        self.read = rpcs.rpc_games(ctx)

    def test_first_cards_are_a_bounded_sorted_prefix_of_each_section(self):
        skipped, _ = make_library_game(self.home, "Oldest")
        downloaded, _ = make_installed_game(self.home)
        make_library_game(self.home, "Newer")
        make_library_game(self.home, "Newest")
        jobs = {skipped: {"state": "running"}}
        with (
            patch.object(rpcs.jobs, "for_games", return_value=jobs),
            patch.object(games, "FIRST_CARDS_PER_SECTION", 2),
            patch.object(shelf, "describe", wraps=shelf.describe) as describe,
        ):
            first = self.read({"summary": True, "first": True})
            self.assertTrue(first["partial"], first)
            self.assertEqual(describe.call_count, 3)
            self.assertEqual(first["unavailable"], [])

            full = self.read({"summary": True})
            self.assertNotIn("partial", full)
            self.assertEqual(full["games"][-1]["id"], skipped)
            self.assertIn(downloaded, {game["id"] for game in first["games"]})
            self.assertEqual(
                first["games"],
                [{key: value for key, value in game.items() if key != "duplicateId"} for game in full["games"][:-1]],
            )

    def test_the_first_request_can_return_the_complete_answer(self):
        make_library_game(self.home)
        first = self.read({"summary": True, "first": True})
        self.assertTrue(first["ok"], first)
        self.assertEqual(first, self.read({"summary": True}))
        legacy = self.read({"first": True})
        self.assertEqual(legacy, self.read({}))
        self.assertIn("thumb", legacy["games"][0])
