"""The C game skill without a toolchain: what it names exists, its C is the pieces' own text, every tool call it
shows is one the tool's schema accepts, and no command it shows runs a path through a shell.
tests/engine/c-*-real.test.mjs build and play the pieces themselves."""

import json
import re
import unittest
from pathlib import Path

from backend.features import FEATURES
from backend.hermes import declare
from tests.acceptance.studio import schema_problem
from tests.backend.hermes.test_skills import ROOT, SKILLS, fenced

SKILL = SKILLS / "c-game-development"
TEMPLATES = SKILL / "templates"
PAGES = [SKILL / "SKILL.md", *sorted((SKILL / "references").glob("*.md"))]
SHELL = re.compile(r"\s*(?:\$\s*)?(?:cp|mv|rm|ln|cat|ls|cd|mkdir|rsync|tar|find|chmod|sh|bash|python3?|node|git)\s")


def text(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def c_blocks(path: Path) -> list[str]:
    blocks, current = [], None
    for line, inside in fenced(text(path).splitlines()):
        if line.lstrip().startswith("```"):
            if line.strip() == "```c":
                current = []
            elif current is not None:
                blocks.append("\n".join(current) + "\n")
                current = None
        elif inside and current is not None:
            current.append(line)
    return blocks


def section(path: Path, heading: str) -> str:
    return text(path).split(f"## {heading}\n", 1)[1].split("\n## ", 1)[0]


class CGameSkillTest(unittest.TestCase):
    def test_every_piece_is_in_the_table_and_every_file_it_names_exists(self):
        table = section(SKILL / "SKILL.md", "Pieces of C")
        named = set(re.findall(r"`(\w+\.[ch])`", table))
        files = {path.name for path in (TEMPLATES / "pieces").iterdir()}
        self.assertEqual(named, files)

    def test_every_piece_has_its_section_and_the_sample_game_names_its_files(self):
        pieces = text(SKILL / "references" / "pieces.md")
        for path in (TEMPLATES / "pieces").iterdir():
            self.assertIn(f"`{path.name}`", pieces, path.name)
        game = section(SKILL / "references" / "pieces.md", "The sample game")
        for name in re.findall(r"`((?:src/)?[\w.]+\.(?:c|h|json))`", game):
            self.assertTrue((TEMPLATES / "game" / name).is_file(), name)
        used = re.findall(r"`(\w+)`", game.split("It uses the pieces", 1)[1].split(":", 1)[0])
        runner = text(ROOT / "tests" / "engine" / "c-sample-game-real.test.mjs")
        listed = json.loads(re.search(r"GAME_PIECES = (\[.*?\]);", runner).group(1))
        self.assertEqual(used, listed)
        self.assertIn(", ".join(listed[:-1]) + " and " + listed[-1], text(TEMPLATES / "game" / "src" / "main.c"))

    def test_every_page_is_linked_from_the_skill(self):
        skill = text(SKILL / "SKILL.md")
        for page in PAGES[1:]:
            self.assertIn(f"](references/{page.name})", skill, page.name)

    def test_every_c_block_is_the_text_of_a_piece_or_the_sample_game(self):
        sources = [text(path) for path in sorted(TEMPLATES.rglob("*.[ch]"))]
        blocks = [(page.name, block) for page in PAGES for block in c_blocks(page)]
        self.assertGreater(len(blocks), 10)
        for page, block in blocks:
            self.assertTrue(any(block in source for source in sources), f"{page}:\n{block}")

    def test_every_tool_call_shown_is_one_its_schema_accepts(self):
        schemas = {tool.name: tool.schema["parameters"] for tool in declare.collect("backend", FEATURES).tools}
        calls = [
            (page.name, name, arguments)
            for page in PAGES
            for name, arguments in re.findall(r"`(chromatic_\w+)\s+(\{[^`]*\})`", text(page))
        ]
        self.assertGreater(len(calls), 10)
        self.assertIn("chromatic_rom_inspect", {name for _page, name, _arguments in calls})
        for page, name, arguments in calls:
            where = f"{page}: {name} {arguments}"
            self.assertIn(name, schemas, where)
            schema = {**schemas[name], "additionalProperties": False}
            self.assertIsNone(schema_problem(schema, json.loads(arguments), name), where)

    def test_a_tool_call_whose_string_the_schema_pattern_refuses_is_a_problem(self):
        schema = {tool.name: tool.schema for tool in declare.collect("backend", FEATURES).tools}[
            "chromatic_emulator_inspect"
        ]["parameters"]
        self.assertIsNone(schema_problem(schema, {"view": "memory", "symbol": "score"}, "arguments"))
        self.assertEqual(
            schema_problem(schema, {"view": "memory", "symbol": "player.score"}, "arguments"),
            "arguments.symbol does not match ^[A-Za-z_][A-Za-z0-9_]{0,99}$",
        )

    def test_no_shell_command_shown_takes_a_path_placeholder(self):
        for page in PAGES:
            lines = list(fenced(text(page).splitlines()))
            shown = [line for line, inside in lines if inside]
            shown += re.findall(r"`([^`]+)`", "\n".join(line for line, inside in lines if not inside))
            commands = [code for code in shown if SHELL.match(code) and re.search(r"<[^<>\s]+>", code)]
            self.assertEqual(commands, [], page.name)

    def test_the_game_skills_send_a_c_game_here(self):
        guide = text(SKILLS / "game-development" / "SKILL.md")
        self.assertIn("hermretro:c-game-development", guide.split("\n---\n", 1)[0])
        self.assertIn("](../c-game-development/SKILL.md)", guide)
        for card in ("project.md", "build.md", "art.md", "emulator.md"):
            self.assertIn(
                "../../../c-game-development/", text(SKILLS / "game-development" / "references" / "tools" / card)
            )


if __name__ == "__main__":
    unittest.main()
