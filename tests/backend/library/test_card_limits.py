"""chromatic_game_info's schema agrees with game_card's and game_cover's constants."""

import unittest

from backend.catalog import game_card, game_cover
from backend.library import tools as library_tools


class SchemaLimits(unittest.TestCase):
    """chromatic_game_info's schema gives each field the exact limit game_card enforces."""

    def test_schema_matches_game_card_constants(self):
        props = library_tools.GAME_INFO_TOOL["parameters"]["properties"]
        self.assertNotIn("required", library_tools.GAME_INFO_TOOL["parameters"])
        for field in ("title", "tagline", "description"):
            self.assertEqual((props[field]["minLength"], props[field]["maxLength"]), game_card.LIMITS[field], field)
        self.assertEqual(props["about"]["maxLength"], game_card.LIMITS["about"][1])
        self.assertNotIn("minLength", props["about"], "about is optional")
        self.assertEqual(props["genres"]["maxItems"], game_card.MAX_GENRES)
        self.assertEqual(tuple(props["genres"]["items"]["enum"]), game_card.GENRES)
        self.assertIn(f"1 to {game_card.MAX_GENRES} genres", props["genres"]["description"])
        self.assertEqual(props["tags"]["maxItems"], game_card.MAX_TAGS)
        self.assertEqual(props["tags"]["items"]["maxLength"], game_card.MAX_TAG_CHARS)
        self.assertEqual(props["controls"]["maxProperties"], game_card.MAX_CONTROLS)
        self.assertEqual(props["controls"]["additionalProperties"]["maxLength"], game_card.MAX_CONTROL_CHARS)

    def test_public_card_limits(self):
        self.assertEqual(
            game_card.LIMITS,
            {
                "title": (1, 60),
                "tagline": (8, 90),
                "description": (40, 400),
                "about": (0, 4000),
            },
        )
        self.assertEqual(game_card.MAX_GENRES, 3)
        self.assertEqual(
            game_card.GENRES,
            (
                "Action",
                "Adventure",
                "Arcade",
                "Beat 'em up",
                "Board game",
                "Card game",
                "Educational",
                "Endless runner",
                "Exploration",
                "Farming",
                "Fighting",
                "Fishing",
                "Horror",
                "Maze",
                "Metroidvania",
                "Mystery",
                "Party",
                "Pinball",
                "Platformer",
                "Puzzle",
                "Quiz",
                "Racing",
                "Rhythm",
                "Roguelike",
                "Role-playing",
                "Sandbox",
                "Shoot 'em up",
                "Shooter",
                "Simulation",
                "Sports",
                "Stealth",
                "Story",
                "Strategy",
                "Survival",
                "Tactics",
                "Tower defense",
                "Virtual pet",
                "Visual novel",
                "Word game",
                "Other",
            ),
        )
        self.assertEqual(game_card.MAX_TAGS, 12)
        self.assertEqual(game_card.MAX_TAG_CHARS, 24)
        self.assertEqual(game_card.MAX_CONTROLS, 12)
        self.assertEqual(game_card.MAX_BUTTON_CHARS, 20)
        self.assertEqual(game_card.MAX_CONTROL_CHARS, 60)
        self.assertEqual(game_card.MAX_CARD_BYTES, 64 * 1024)

    def test_public_cover_limits(self):
        self.assertEqual(game_cover.MAX_COVER_BYTES, 512 * 1024)
        self.assertEqual((game_card.COVER_WIDTH, game_card.COVER_HEIGHT), (160, 144))
        self.assertEqual(game_cover.MIN_COVER_COLOURS, 3)
        self.assertEqual(game_card.MAX_COVER_COLOURS, 32)
