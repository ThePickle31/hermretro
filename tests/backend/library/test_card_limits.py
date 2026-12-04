"""The game card limits in .agents/skills/hermretro-dev-architecture/references/contract.md, game_card's constants and chromatic_game_info's schema agree."""

import re
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from backend.library import game_card  # noqa: E402 - the repository root goes on sys.path first
from backend.library import game_cover  # noqa: E402 - the repository root goes on sys.path first
from backend.library import tools as library_tools  # noqa: E402 - the repository root goes on sys.path first

CONTRACT = ROOT / ".agents/skills/hermretro-dev-architecture/references/contract.md"


def card_section() -> str:
    text = CONTRACT.read_text(encoding="utf-8")
    start = text.index("## The game card")
    end = text.find("\n## ", start + 1)
    return " ".join(text[start : end if end > 0 else len(text)].split())


def number(pattern: str, text: str) -> int:
    found = re.search(pattern, text)
    if not found:
        raise AssertionError(
            f".agents/skills/hermretro-dev-architecture/references/contract.md's game card section no longer matches {pattern!r}"
        )
    return int(found.group(1))


def text_range(field: str, text: str) -> tuple[int, int]:
    return number(rf"\b{field} \((\d+)–\d+\)", text), number(rf"\b{field} \(\d+–(\d+)\)", text)


def genre_names(text: str) -> tuple[str, ...]:
    found = re.search(r"genres from `([^`]+)`", text)
    if not found:
        raise AssertionError("the CONTRACT lists the genres in one code span")
    return tuple(genre.strip() for genre in found.group(1).split(","))


class ContractLimits(unittest.TestCase):
    """Each number the CONTRACT gives for the card is the one game_card enforces (a changed limit changes both)."""

    def setUp(self):
        self.doc = card_section()

    def test_text_field_ranges(self):
        for field in ("title", "tagline", "description"):
            self.assertEqual(text_range(field, self.doc), game_card.LIMITS[field], field)
        self.assertEqual(number(r"about \(≤(\d+)\)", self.doc), game_card.LIMITS["about"][1])

    def test_list_limits(self):
        self.assertEqual(number(r"1–(\d+) genres", self.doc), game_card.MAX_GENRES)
        self.assertEqual(number(r"tags \(≤(\d+),", self.doc), game_card.MAX_TAGS)
        self.assertEqual(number(r"tags \(≤\d+, ≤(\d+) chars\)", self.doc), game_card.MAX_TAG_CHARS)
        self.assertEqual(number(r"controls \(≤(\d+),", self.doc), game_card.MAX_CONTROLS)
        self.assertEqual(number(r"button ≤(\d+) chars", self.doc), game_card.MAX_BUTTON_CHARS)
        self.assertEqual(number(r"action ≤(\d+) chars", self.doc), game_card.MAX_CONTROL_CHARS)

    def test_genre_names(self):
        self.assertEqual(genre_names(self.doc), game_card.GENRES)

    def test_file_sizes_and_cover(self):
        self.assertEqual(number(r"`game\.json` is at most (\d+) KB", self.doc) * 1024, game_card.MAX_CARD_BYTES)
        self.assertEqual(number(r"a PNG of at most (\d+) KB", self.doc) * 1024, game_cover.MAX_COVER_BYTES)
        self.assertEqual(number(r"exactly (\d+)×\d+", self.doc), game_card.COVER_WIDTH)
        self.assertEqual(number(r"exactly \d+×(\d+)", self.doc), game_card.COVER_HEIGHT)
        self.assertEqual(number(r"(\d+)–\d+ colours", self.doc), game_cover.MIN_COVER_COLOURS)
        self.assertEqual(number(r"\d+–(\d+) colours", self.doc), game_card.MAX_COVER_COLOURS)


class SchemaLimits(unittest.TestCase):
    """chromatic_game_info's schema gives each field the limit the CONTRACT states, so the agent hears the same
    numbers."""

    def test_schema(self):
        doc = card_section()
        props = library_tools.GAME_INFO_TOOL["parameters"]["properties"]
        self.assertNotIn("required", library_tools.GAME_INFO_TOOL["parameters"])
        for field in ("title", "tagline", "description"):
            self.assertEqual((props[field]["minLength"], props[field]["maxLength"]), text_range(field, doc), field)
        self.assertEqual(props["about"]["maxLength"], number(r"about \(≤(\d+)\)", doc))
        self.assertNotIn("minLength", props["about"], "about is optional")
        genres = number(r"1–(\d+) genres", doc)
        self.assertEqual(props["genres"]["maxItems"], genres)
        self.assertEqual(tuple(props["genres"]["items"]["enum"]), genre_names(doc))
        self.assertIn(f"1 to {genres} genres", props["genres"]["description"])
        self.assertEqual(props["tags"]["maxItems"], number(r"tags \(≤(\d+),", doc))
        self.assertEqual(props["tags"]["items"]["maxLength"], number(r"tags \(≤\d+, ≤(\d+) chars\)", doc))
        self.assertEqual(props["controls"]["maxProperties"], number(r"controls \(≤(\d+),", doc))
        self.assertEqual(props["controls"]["additionalProperties"]["maxLength"], number(r"action ≤(\d+) chars", doc))


if __name__ == "__main__":
    unittest.main()
