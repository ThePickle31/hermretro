"""What the agent is told to make a new game in. Custom games is read once, by the build RPC's start, and the kind it
records decides every turn of that New Game conversation: off, the context is exactly what origin/dev built (its own
constants, which this branch keeps, around origin/dev's words); on, the game is made in C. A game that exists hears the
rules of its own kind whatever the switch says."""

import json
import os
import re
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.broker.selection import OTHER_KIND
from backend.features import FEATURES
from backend.hermes import declare, workflow
from backend.hermes import host as hermes_host
from backend.library import bindings
from backend.library import hooks as library_hooks
from backend.library import plan_stages
from backend.library import rpcs as library_rpcs
from tests.backend.library.kind_words import foreign
from tests.support import isolated_home, make_c_game, make_project

ROOT = Path(__file__).resolve().parents[3]

C_WORDS = ("gbdk", 'template "c"', "c-game-development", "graphics_to_c")
GB_STUDIO_CREATORS = ("chromatic_project_create_blank", 'template "starter"', "GB Studio")
STAGES = plan_stages.STAGES


def on_dev(name: str | None, start: str) -> str:
    """origin/dev's New Game context, in its hooks.py's words."""
    called = f' called "{name}"' if name else ""
    return (
        f"[hermretro] The user started a new Game Boy Color game{called} with New Game on the hermretro Build page"
        + start
        + " Create exactly one new project (chromatic_project_create or chromatic_project_create_blank): it becomes "
        "this conversation's game. " + workflow.GAME_RULES
    )


def stage_on_dev(approved: list[str], stage: str) -> str:
    """origin/dev's review stage guidance, in its workflow.py's words."""
    return (
        f"The user reviews this game in stages and has approved {', '.join(approved) or 'none'} "
        f"(hermretro:game-planning, Planning session). Now the {stage} review: {workflow.STAGE_WORK[stage]}. Then call "
        "chromatic_plan_review and end your turn, with no build report. Only the user approves a stage, on the "
        "Build page: a message from them without that approval withdraws the review, so make what they ask and show the "
        "stage again. After the last stage you build the rest in one go."
    )


REVIEW = {"gbstudio": stage_on_dev, "gbdk": lambda approved, stage: workflow.stage_guidance(approved, stage, "gbdk")}


def in_c(name: str | None, start: str) -> str:
    called = f' called "{name}"' if name else ""
    return (
        f"[hermretro] The user started a new Game Boy Color game{called} with New Game on the hermretro Build page"
        + start
        + ' Create exactly one new project (chromatic_project_create, template "c"): it becomes this conversation\'s '
        "game. " + workflow.C_GAME_RULES
    )


def game_on_dev(title: str, root: Path, guidance: str, rules: str) -> str:
    """origin/dev's context of a game's own conversation, in its hooks.py's words."""
    return (
        f'[hermretro] This is the Build conversation of the game "{title}" ({root}). The game is selected for you on '
        "the first chromatic call. This conversation works on this one game: do not create or open other projects "
        "here; for another game the user uses New Game or picks it on the hermretro Build page. "
        + workflow.SHOW_ART_CONTEXT
        + " "
        + guidance
        + " "
        + workflow.BUILD_REPORT_GUIDANCE
        + " "
        + rules
    )


def new_game_cases(kind: str) -> dict[str, tuple[dict, bool, str]]:
    """Every New Game turn the context builder tells apart: ``(record, first turn, what it says to start)``."""
    idea = "; their message is the idea. "
    cases = {
        "build it, first turn": ({"plan": False}, True, idea + workflow.BUILD_START),
        "build it, later turn": ({"plan": False}, False, ". " + workflow.BUILD_CONTINUE),
        "plan first, first turn": ({"plan": True, "stages": {"approved": []}}, True, idea + workflow.PLAN_START),
        "plan first, later turn": ({"plan": True, "stages": {"approved": []}}, False, ". " + workflow.PLAN_START),
        "plan first, every stage approved": (
            {"plan": True, "stages": {"approved": list(STAGES)}},
            False,
            ". " + workflow.PLAN_PROJECT + workflow.PLAN_BUILD,
        ),
    }
    for index, stage in enumerate(STAGES[1:], 1):
        approved = list(STAGES[:index])
        guidance = workflow.PLAN_PROJECT + REVIEW[kind](approved, stage)
        cases[f"plan first, {stage} review"] = (
            {"plan": True, "stages": {"approved": approved}},
            False,
            ". " + guidance,
        )
    return cases


class Context(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.enterContext(mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": ""}))
        self.settings = {}
        self.chats = 0

    def start(self, on: bool, name: str | None = "Lily Run") -> dict:
        """A New Game conversation as the Build page starts it, with Custom games ``on`` or off."""
        self.chats += 1
        chat = f"new-{self.chats}"
        self.settings["flag_custom_games"] = on
        ctx = mock.Mock(get_config=lambda key, default=None: self.settings.get(key, default))
        self.assertTrue(library_rpcs.rpc_build(ctx)({"action": "start", "stored": chat, "name": name})["ok"])
        return hermes_host._registry().binding_for(hermes_host._profile_identity(), [chat])[1]

    def context(self, kind: str, entry: dict, first: bool) -> str:
        registry = mock.Mock()
        registry.binding_for.return_value = (kind, entry)
        with (
            mock.patch.object(hermes_host, "_registry", return_value=registry),
            mock.patch.object(hermes_host, "_profile_identity", return_value=None),
            mock.patch.object(plan_stages, "answered"),
        ):
            return library_hooks.build_context(session_id="s", is_first_turn=first)["context"]

    def told(self, record: dict, case: tuple[dict, bool, str]) -> str:
        fields, first, _start = case
        return self.context("pending", {**record, **fields}, first)


class SwitchOff(Context):
    def test_every_new_game_turn_is_exactly_what_origin_dev_said(self):
        for name in ("Lily Run", None):
            record = self.start(False, name)
            self.assertEqual(record["kind"], "gbstudio")
            for case_name, case in new_game_cases("gbstudio").items():
                with self.subTest(name=name, case=case_name):
                    self.assertEqual(self.told(record, case), on_dev(name, case[2]))

    def test_no_turn_says_a_word_of_c(self):
        record = self.start(False)
        for case_name, case in new_game_cases("gbstudio").items():
            told = self.told(record, case)
            for word in C_WORDS:
                self.assertNotIn(word, told, case_name)
            self.assertEqual(foreign("gbstudio", told), [], case_name)

    def test_the_review_stages_say_what_origin_dev_said(self):
        self.assertIs(workflow.KIND_STAGE_WORK["gbstudio"], workflow.STAGE_WORK)
        self.assertIs(workflow.KIND_RULES["gbstudio"], workflow.GAME_RULES)

    def test_a_pending_record_from_before_kinds_is_a_gb_studio_game(self):
        record = {key: value for key, value in self.start(True).items() if key != "kind"}
        for case_name, case in new_game_cases("gbstudio").items():
            with self.subTest(case=case_name):
                self.assertEqual(self.told(record, case), on_dev("Lily Run", case[2]))


class SwitchOn(Context):
    def test_every_new_game_turn_makes_it_in_c(self):
        for name in ("Lily Run", None):
            record = self.start(True, name)
            self.assertEqual(record["kind"], "gbdk")
            for case_name, case in new_game_cases("gbdk").items():
                with self.subTest(name=name, case=case_name):
                    told = self.told(record, case)
                    self.assertEqual(told, in_c(name, case[2]))
                    self.assertIn("hermretro:c-game-development", told)
                    for word in GB_STUDIO_CREATORS:
                        self.assertNotIn(word, told)
                    self.assertEqual(foreign("gbdk", told), [])

    def test_the_review_stages_of_a_c_game_are_c_work(self):
        for stage in ("style", "art", "title", "levels"):
            self.assertNotEqual(workflow.C_STAGE_WORK[stage], workflow.STAGE_WORK[stage])
        self.assertIn("chromatic_graphics_to_c", workflow.C_STAGE_WORK["art"])
        self.assertNotIn("chromatic_graphics_preview_scene", workflow.C_STAGE_WORK["levels"])

    def test_the_environment_turns_it_on(self):
        with mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": "custom_games"}):
            record = self.start(False)
        self.assertEqual(record["kind"], "gbdk")
        case = new_game_cases("gbdk")["build it, first turn"]
        self.assertEqual(self.told(record, case), in_c("Lily Run", case[2]))

    def test_flipping_it_after_the_start_changes_nothing_for_that_game(self):
        for on in (True, False):
            with self.subTest(on=on):
                record = self.start(on)
                kind = record["kind"]
                before = {name: self.told(record, case) for name, case in new_game_cases(kind).items()}
                self.settings["flag_custom_games"] = not on
                with mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": "" if on else "custom_games"}):
                    after = {name: self.told(record, case) for name, case in new_game_cases(kind).items()}
                self.assertEqual(after, before)
                self.assertEqual(next(iter(before.values())).count("chromatic_project_create, template"), int(on))

    def test_a_second_start_of_the_conversation_keeps_its_kind_and_plan(self):
        read = mock.Mock(side_effect=lambda key, default=None: self.settings.get(key, default))
        build = library_rpcs.rpc_build(mock.Mock(get_config=read))
        self.settings["flag_custom_games"] = True
        first = build({"action": "start", "stored": "again", "name": "Lily Run", "plan": True})
        before = hermes_host._registry().binding_for(hermes_host._profile_identity(), ["again"])[1]
        self.settings["flag_custom_games"] = False
        read.reset_mock()
        second = build({"action": "start", "stored": "again", "name": "Bee Garden", "plan": False})
        read.assert_not_called()
        after = hermes_host._registry().binding_for(hermes_host._profile_identity(), ["again"])[1]
        self.assertEqual(second, first)
        self.assertEqual(after, before)
        self.assertEqual((after["kind"], after["plan"]), ("gbdk", True))
        self.assertIsNotNone(plan_stages.state(before))
        self.assertEqual(plan_stages.state(after), plan_stages.state(before))


class ExistingGame(Context):
    def setUp(self):
        super().setUp()
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.base = Path(tmp.name)

    def game(self, root: Path, first: bool = True, **entry) -> dict[str, str]:
        """The game's context with the switch off, on in the settings and on in the environment."""
        found = {}
        for flags in ("", "custom_games"):
            with mock.patch.dict(os.environ, {"HERMRETRO_FLAGS": flags}):
                found[flags] = self.context("game", {"title": "Dot Run", "projectRoot": str(root), **entry}, first)
        self.assertEqual(found[""], found["custom_games"], "the switch is not read for a game that exists")
        return found[""]

    def without_source(self, name: str, card: dict) -> Path:
        root = self.base / name
        (root / "build").mkdir(parents=True)
        (root / "build" / "game.gbc").write_bytes(b"\0" * 32)
        (root / "game.json").write_text(json.dumps({"title": "Dot Run", **card}))
        return root

    def cases(self, kind: str) -> dict[str, tuple[dict, bool, str]]:
        cases = {
            "first turn": ({}, True, workflow.EDIT_GAME),
            "presented": ({"presented": {"t": 2}}, False, workflow.EDIT_GAME),
        }
        for index, stage in enumerate(STAGES[1:], 1):
            approved = list(STAGES[:index])
            cases[f"{stage} review"] = (
                {"stages": {"approved": approved}},
                False,
                REVIEW[kind](approved, stage),
            )
        return cases

    def test_a_gb_studio_game_hears_what_origin_dev_said(self):
        root = make_project(self.base)
        for name, (entry, first, guidance) in self.cases("gbstudio").items():
            with self.subTest(case=name):
                told = self.game(root, first, **entry)
                self.assertEqual(told, game_on_dev("Dot Run", root, guidance, workflow.GAME_RULES))
                for word in C_WORDS:
                    self.assertNotIn(word, told)

    def test_a_c_game_hears_the_rules_for_c(self):
        root = make_c_game(self.base)
        for name, (entry, first, guidance) in self.cases("gbdk").items():
            with self.subTest(case=name):
                told = self.game(root, first, **entry)
                self.assertEqual(told, game_on_dev("Dot Run", root, guidance, workflow.C_GAME_RULES))
                self.assertEqual(foreign("gbdk", told), [])

    def test_a_game_without_its_source_hears_the_rules_of_the_kind_its_card_records(self):
        older = self.without_source("older", {})
        self.assertEqual(self.game(older), game_on_dev("Dot Run", older, workflow.EDIT_GAME, workflow.GAME_RULES))
        c_game = self.without_source("c", {"kind": "gbdk"})
        self.assertEqual(self.game(c_game), game_on_dev("Dot Run", c_game, workflow.EDIT_GAME, workflow.C_GAME_RULES))

    def test_the_c_rules_keep_a_game_in_its_kind(self):
        for word in ("src/", "gbdk.json", "chromatic_rom_build", "chromatic_graphics_to_c", "build/game.gbc"):
            self.assertIn(word, workflow.C_GAME_RULES)
        self.assertIn("A game keeps its kind: when it hits a wall, fix it in its own kind", workflow.C_GAME_RULES)
        self.assertNotIn("A game keeps its kind", workflow.GAME_RULES)

    def test_the_c_rules_win_over_the_shared_guides_gb_studio_directions(self):
        planning = (ROOT / "skills" / "game-planning" / "SKILL.md").read_text(encoding="utf-8")
        for shared, tool in (
            (workflow.SYSTEM_PROMPT_SECTION, "chromatic_asset_import"),
            (planning, "chromatic_asset_import"),
            (planning, "chromatic_graphics_preview_scene"),
        ):
            self.assertIn(tool, shared)
        for words in (
            "Where the system prompt or hermretro:game-planning direct otherwise for making, authoring or a review "
            "stage, these rules win for this game",
            "game-planning's documents and approval flow still hold",
            "each review stage's work as its own instructions give it for this game",
        ):
            self.assertIn(words, workflow.C_GAME_RULES)
            self.assertNotIn(words, workflow.SYSTEM_PROMPT_SECTION)


class TrueNames(unittest.TestCase):
    """What a game written in C is told names only what is there: tools, their arguments and templates, the skill, and
    what graphics_to_c's use and a failed build's diagnostics give."""

    TEXTS = (
        workflow.C_GAME_RULES,
        *workflow.C_STAGE_WORK.values(),
        *bindings.NEW_PROJECT.values(),
        *(message for _code, message in OTHER_KIND.values()),
    )

    def test_every_tool_argument_template_and_skill_named_exists(self):
        schemas = {tool.name: tool.schema for tool in declare.collect("backend", FEATURES).tools}
        templates = schemas["chromatic_project_create"]["parameters"]["properties"]["template"]["enum"]
        for text in self.TEXTS:
            for name in re.findall(r"\bchromatic_\w+", text):
                self.assertIn(name, schemas, text)
            for name, argument in re.findall(r"(chromatic_\w+) \((\w+)\)", text):
                self.assertIn(argument, schemas[name]["parameters"]["properties"], text)
            for template in re.findall(r'template "(\w+)"', text):
                self.assertIn(template, templates, text)
            for skill in re.findall(r"hermretro:([\w-]+)", text):
                self.assertTrue((ROOT / "skills" / skill / "SKILL.md").is_file(), skill)

    def test_what_graphics_to_c_and_a_failed_build_give_is_what_the_rules_say(self):
        schemas = {tool.name: tool.schema for tool in declare.collect("backend", FEATURES).tools}
        converter = schemas["chromatic_graphics_to_c"]["description"]
        for function in ("load_<name>", "show_<name>"):
            self.assertIn(function, workflow.C_GAME_RULES)
            self.assertIn(function, converter)
        diagnostics = (ROOT / "engine" / "src" / "build" / "c-diagnostics.js").read_text(encoding="utf-8")
        self.assertIn("(each a code and a suggestedAction)", workflow.C_GAME_RULES)
        for field in ("code", "suggestedAction"):
            self.assertIn(f"{field}:", diagnostics)


if __name__ == "__main__":
    unittest.main()
