"""A game's categories (game.json's genres): the list, the user's own choice that only the user changes, and cards
from a newer hermretro that name categories this one lacks.

Run alone: python -m unittest tests.backend.library.test_card_categories
"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import game_card  # noqa: E402 - the repository root goes on sys.path first
from tests.support import complete_card, isolated_home, make_project  # noqa: E402 - the repository root goes first


class Categories(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_project(self.home.base, "Category Game")

    def update(self, fields, **options):
        return game_card.update(self.root, fields, **options)

    def test_the_list_keeps_every_earlier_category_and_ends_with_other(self):
        earlier = ("Action", "Adventure", "Arcade", "Exploration", "Platformer", "Puzzle", "Racing")
        earlier += ("Role-playing", "Rhythm", "Shooter", "Simulation", "Sports", "Strategy", "Story", "Other")
        self.assertEqual(len(game_card.GENRES), 40)
        self.assertLessEqual(set(earlier), set(game_card.GENRES), "a category published games name is never removed")
        self.assertEqual(game_card.GENRES[-1], "Other")
        self.assertEqual(list(game_card.GENRES[:-1]), sorted(game_card.GENRES[:-1], key=str.casefold))

    def test_the_users_categories_change_only_when_the_user_asks(self):
        chosen = self.update({"genres": ["Farming", "Virtual pet"]}, genres_from_user=True)
        self.assertTrue(chosen["ok"], chosen)
        self.assertTrue(game_card.load(self.root)["genresByUser"])
        self.assertTrue(game_card.public(self.root)["genresByUser"])
        before = game_card.card_path(self.root).read_bytes()
        for options in ({}, {"genres_from_user": False}):
            refused = self.update({"genres": ["Puzzle"], "tagline": "A brand new tagline."}, **options)
            self.assertEqual((refused["ok"], refused["code"]), (False, "GENRES_FROM_USER"), options)
            self.assertEqual(game_card.card_path(self.root).read_bytes(), before, "a refused update writes nothing")
        self.assertTrue(self.update({"tagline": "A brand new tagline."})["ok"], "other fields are still the agent's")
        changed = self.update({"genres": ["Farming"]}, genres_from_user=True)
        self.assertTrue(changed["ok"], changed)
        self.assertEqual(game_card.load(self.root)["genres"], ["Farming"])

    def test_the_agents_categories_stay_its_own_to_change_or_clear(self):
        self.assertTrue(self.update({"genres": ["Maze"]})["ok"])
        self.assertNotIn("genresByUser", game_card.load(self.root))
        self.assertTrue(self.update({"genres": ["Maze", "Horror"]})["ok"])
        self.assertTrue(self.update({"genres": []})["ok"], "an empty list clears them")

    def test_the_users_choice_is_one_to_three_real_categories_beside_genres(self):
        for fields, value in (
            ({"genres": []}, True),
            ({"genres": ["Maze", "Horror", "Quiz", "Party"]}, True),
            ({"tagline": "No genres here at all."}, True),
            ({"genres": ["Maze"]}, "yes"),
        ):
            with self.subTest(fields=fields, value=value):
                refused = self.update(fields, genres_from_user=value)
                self.assertEqual((refused["ok"], refused["code"]), (False, "INVALID_GAME_INFO"))
        self.assertFalse(self.update({"genres": ["Dancing"]}, genres_from_user=True)["ok"], "only the list's names")

    def test_a_newer_hermretros_categories_still_make_a_complete_card(self):
        complete_card(self.root)
        game_card.set_fields(self.root, {"genres": ["Deckbuilder", "Puzzle"]})
        self.assertTrue(game_card.status(self.root, strict=True)["complete"])
        self.assertEqual(game_card.public(self.root)["genres"], ["Deckbuilder", "Puzzle"])
        for stored in ([], ["  "], ["A", "B", "C", "D"], "Puzzle", [3]):
            game_card.set_fields(self.root, {"genres": stored})
            self.assertIn("genres", game_card.status(self.root, strict=True)["missing"], stored)


if __name__ == "__main__":
    unittest.main()
