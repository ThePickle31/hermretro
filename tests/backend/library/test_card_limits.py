"""chromatic_game_info's schema agrees with game_card's and game_cover's constants."""

import unittest

from backend.library import game_card, game_cover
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

    def test_cover_and_card_bounds_are_consistent(self):
        self.assertGreater(game_card.MAX_CARD_BYTES, 0)
        self.assertGreater(game_cover.MAX_COVER_BYTES, 0)
        self.assertEqual((game_card.COVER_WIDTH, game_card.COVER_HEIGHT), (160, 144))
        self.assertGreaterEqual(game_cover.MIN_COVER_COLOURS, 2)
        self.assertGreaterEqual(game_card.MAX_COVER_COLOURS, game_cover.MIN_COVER_COLOURS)
