"""A game is written in C unless the user asks for GB Studio, so no sentence the agent reads says that a game is changed
only through the plugin's tools without saying which kind of game it means: in a game written in C the agent writes
the source itself. Checked in every file under skills/ and profile/ and in the workflow rules."""

import re
import unittest
from pathlib import Path

from backend.hermes import workflow

ROOT = Path(__file__).resolve().parents[2]
ONLY_THROUGH = re.compile(r"\bonly\s+(through|with|via|by|using)\b[^.]*\b(chromatic_\*|chromatic tools|semantic tools)")
KIND = re.compile(r"GB Studio|written in C|\bC game|\bgame in C\b")
SENTENCE = re.compile(r"(?<=[.!?])\s+|\n\s*\n|\|")


def offenders(name: str, text: str) -> list[str]:
    return [
        f"{name}: {' '.join(sentence.split())}"
        for sentence in SENTENCE.split(text)
        if ONLY_THROUGH.search(" ".join(sentence.split())) and not KIND.search(sentence)
    ]


def agent_texts() -> dict[str, str]:
    files = [path for folder in ("skills", "profile") for path in sorted((ROOT / folder).rglob("*")) if path.is_file()]
    texts = {}
    for path in files:
        try:
            texts[str(path.relative_to(ROOT))] = path.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue
    rules = {name: value for name, value in vars(workflow).items() if name.isupper() and isinstance(value, str)}
    return {**texts, **{f"workflow.{name}": text for name, text in rules.items()}}


class KindRules(unittest.TestCase):
    def test_no_sentence_keeps_every_game_in_the_tools(self):
        found = [line for name, text in agent_texts().items() for line in offenders(name, text)]
        self.assertEqual(
            found,
            [],
            "\n  ".join(["", *found])
            + "\nFIX: say which kind of game the sentence is about (In a GB Studio game, ...): a game written in C "
            "has its source written by the agent",
        )

    def test_the_rule_catches_the_old_sentence_and_passes_the_new(self):
        old = (
            "Read and change the game's .gbsres and .gbsproj files only through the chromatic_* tools, never yourself."
        )
        self.assertEqual(len(offenders("old", old)), 1)
        self.assertEqual(offenders("new", "In a GB Studio game, " + old[0].lower() + old[1:]), [])
        self.assertEqual(offenders("rules", workflow.GAME_RULES), [])
        self.assertEqual(len(offenders("table", "| Change the game only with the semantic tools. |")), 1)
        self.assertEqual(offenders("other", "Publish only through the skill hermretro:hermretro-game-uploading."), [])

    def test_the_rules_and_skills_are_all_read(self):
        texts = agent_texts()
        for name in ("skills/c-game-development/SKILL.md", "profile/SOUL.md", "workflow.GAME_RULES"):
            self.assertIn(name, texts)


if __name__ == "__main__":
    unittest.main()
