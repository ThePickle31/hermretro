"""What the agent is told to make a game in: a new game is written in C unless the user asks for GB Studio, the plan
says which, and a game's own context gives the rules of its kind.

The rule for the user's words: a message that does not name GB Studio is a game in C, said in the plan. A message that
names it (by name, or a .gbsproj) hands the reading to the agent: GB Studio when the user asks for it, by name or for a
project they can edit in the GB Studio editor, and C otherwise or when in doubt, the plan saying which and why. Once
the brief the user saw names a kind, later turns follow it, unless that turn's message names GB Studio again."""

import json
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.hermes import host as hermes_host
from backend.hermes import workflow
from backend.library import hooks as library_hooks
from backend.library import plan_stages
from tests.backend.library.kind_words import foreign
from tests.support import make_c_game, make_project

C_WAY = 'chromatic_project_create with template "c"'
C_SKILL = "hermretro:c-game-development"
GB_STUDIO_WAYS = ("chromatic_project_create_blank", 'template "starter"')
GB_STUDIO_SKILL = "hermretro:game-development"
PLAIN = (
    "A frog who hops between lily pads to catch flies before sunset.",
    "Make me a top-down dungeon crawler with three floors and a boss.",
    "A studio manager game where you run a tiny record label.",
    "Something like the Game Boy games I played as a kid.",
)
ASKS_FOR_GB_STUDIO = (
    "Make it in GB Studio please: a platformer with a cat.",
    "I want a GB Studio project I can open and edit in the editor later.",
    "Use gbstudio for this one, a puzzle game.",
    "Build it as a GB-Studio game so I can tweak the scenes myself.",
    "Make a Game Boy Studio game about bees.",
    "Give me the .gbsproj so I can keep working on it.",
)
NAMES_GB_STUDIO = (
    "Don't use GB Studio, I want it written by hand.",
    "A shooter that looks like those GB Studio demos.",
    "I tried GB Studio once and gave up; make me a racing game.",
)


def brief(made_in: str) -> dict:
    return {
        "approved": ["brief"],
        "cards": {"brief": plan_stages.brief_card({**BRIEF, "madeIn": made_in})},
    }


BRIEF = {
    "title": "Lily Run",
    "summary": "A frog hops between lily pads.",
    "plays": ["Hop with A."],
    "controls": [{"action": "Hop", "button": "A"}],
}


class Context(unittest.TestCase):
    def context(self, kind, entry, message=None, first=True):
        registry = mock.Mock()
        registry.binding_for.return_value = (kind, entry)
        with (
            mock.patch.object(hermes_host, "_registry", return_value=registry),
            mock.patch.object(hermes_host, "_profile_identity", return_value="p"),
            mock.patch.object(plan_stages, "answered"),
        ):
            return library_hooks.build_context(session_id="s", is_first_turn=first, user_message=message)["context"]

    def starts_in_c(self, context):
        self.assertIn(workflow.C_START, context)
        self.assertIn(C_SKILL, context)
        self.assertIn(workflow.C_GAME_RULES, context)
        for word in (*GB_STUDIO_WAYS, GB_STUDIO_SKILL, "GB Studio"):
            self.assertNotIn(word, context, "a game in C hears nothing of GB Studio's way to start")

    def starts_in_gb_studio(self, context):
        self.assertIn(workflow.GB_STUDIO_START, context)
        self.assertIn(workflow.GAME_RULES, context)
        for word in (C_WAY, C_SKILL, "gbdk.json"):
            self.assertNotIn(word, context, "a GB Studio game hears nothing of C's way to start")


class NewGame(Context):
    def test_a_plain_idea_is_made_in_c_in_either_mode(self):
        for plan in (False, True):
            for idea in PLAIN:
                with self.subTest(plan=plan, idea=idea):
                    pending = {"name": "Lily", "plan": plan, **({"stages": {"approved": []}} if plan else {})}
                    context = self.context("pending", pending, idea)
                    self.starts_in_c(context)
                    self.assertIn("Your plan says it is made in C.", context)
                    self.assertIn("Create exactly one new project", context)

    def test_a_message_that_names_gb_studio_lets_the_agent_read_whether_it_asks_for_it(self):
        for idea in (*ASKS_FOR_GB_STUDIO, *NAMES_GB_STUDIO):
            for plan in (False, True):
                with self.subTest(plan=plan, idea=idea):
                    pending = {"name": "Lily", "plan": plan, **({"stages": {"approved": []}} if plan else {})}
                    context = self.context("pending", pending, idea)
                    self.assertIn(workflow.NAMED_GB_STUDIO, context)
                    self.assertIn(workflow.EITHER_RULES, context)
                    asked = context.index("If the user asks for GB Studio, by name or for a project they can edit")
                    self.assertLess(asked, context.index(GB_STUDIO_WAYS[0]), "GB Studio only when they ask for it")
                    self.assertLess(context.index("Otherwise, and when in doubt, make it in C"), context.index(C_WAY))
                    self.assertIn("Your plan says which, and why when they named GB Studio.", context)

    def test_only_gb_studio_by_name_counts_as_naming_it(self):
        for idea in (*ASKS_FOR_GB_STUDIO, *NAMES_GB_STUDIO):
            self.assertIsNotNone(library_hooks.GB_STUDIO_NAMED.search(idea), idea)
        for idea in (*PLAIN, "gbstudios", "A GBS game", None):
            self.assertNotIn(workflow.NAMED_GB_STUDIO, self.context("pending", {"plan": False}, idea), idea)

    def test_a_later_turn_follows_the_plan_and_names_gb_studio_only_as_the_users_ask(self):
        for plan in (False, True):
            with self.subTest(plan=plan):
                pending = {"plan": plan, **({"stages": {"approved": []}} if plan else {})}
                context = self.context("pending", pending, "Yes, go ahead.", first=False)
                self.assertIn(workflow.PLANNED_KIND, context)
                self.assertLess(context.index(C_WAY), context.index("unless the user asks for GB Studio"))
                self.assertLess(context.index("unless the user asks for GB Studio"), context.index(GB_STUDIO_WAYS[0]))
                self.assertIn(workflow.EITHER_RULES, context)

    def test_the_approved_brief_decides_the_kind_on_later_turns(self):
        for first in (True, False):
            c_game = self.context("pending", {"plan": True, "stages": brief("C")}, "Approved: brief.", first)
            self.starts_in_c(c_game)
            self.assertIn("Create the project and write the approved brief", c_game)
            gb_studio = self.context("pending", {"plan": True, "stages": brief("GB Studio")}, "Approved.", first)
            self.starts_in_gb_studio(gb_studio)

    def test_a_message_naming_gb_studio_after_the_brief_is_read_again(self):
        context = self.context("pending", {"plan": True, "stages": brief("C")}, "Make it in GB Studio instead.", False)
        self.assertIn(workflow.NAMED_GB_STUDIO, context)

    def test_the_review_stages_of_a_planned_game_follow_its_kind(self):
        for made_in, kind in (("C", "gbdk"), ("GB Studio", "gbstudio")):
            for stage in plan_stages.STAGES[1:]:
                with self.subTest(made_in=made_in, stage=stage):
                    stages = {**brief(made_in), "approved": list(plan_stages.STAGES[: plan_stages.STAGES.index(stage)])}
                    context = self.context("pending", {"plan": True, "stages": stages}, "Approved.", False)
                    self.assertIn(workflow.KIND_STAGE_WORK[kind][stage], context)
                    self.assertEqual(foreign(kind, context), [])


class ExistingGame(Context):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.base = Path(tmp.name)

    def game(self, root, **entry):
        return self.context("game", {"title": "Dot Run", "projectRoot": str(root), **entry}, "Make the jump higher.")

    def without_source(self, name: str, card: dict) -> Path:
        root = self.base / name
        (root / "build").mkdir(parents=True)
        (root / "build" / "game.gbc").write_bytes(b"\0" * 32)
        (root / "game.json").write_text(json.dumps({"title": "Dot Run", **card}))
        return root

    def test_a_c_game_hears_the_rules_for_c(self):
        context = self.game(make_c_game(self.base))
        for word in ("src/", "gbdk.json", "chromatic_rom_build", "chromatic_graphics_to_c", "build/game.gbc", C_SKILL):
            self.assertIn(word, context)
        self.assertIn("read its variables by name with chromatic_emulator_inspect (symbol)", context)
        self.assertEqual(foreign("gbdk", context), [])

    def test_a_gb_studio_game_hears_the_rules_for_gb_studio(self):
        context = self.game(make_project(self.base))
        self.assertIn(workflow.GAME_RULES, context)
        self.assertEqual(foreign("gbstudio", context), [])

    def test_a_game_without_its_source_hears_the_rules_of_the_kind_its_card_records(self):
        self.assertIn(workflow.C_GAME_RULES, self.game(self.without_source("c", {"kind": "gbdk"})))
        older = self.without_source("older", {})
        self.assertIn(workflow.GAME_RULES, self.game(older), "a card from before kinds were recorded is GB Studio's")

    def test_neither_game_hears_how_to_start_a_game(self):
        for root in (make_c_game(self.base), make_project(self.base)):
            context = self.game(root)
            for start in (workflow.C_START, workflow.GB_STUDIO_START, "Create exactly one new project"):
                self.assertNotIn(start, context)
            self.assertIn("A game keeps its kind", context)


class StandingRules(unittest.TestCase):
    def test_the_prompt_section_says_how_a_new_game_is_made_within_its_limit(self):
        section = workflow.SYSTEM_PROMPT_SECTION
        self.assertLessEqual(len(section), 2000)
        self.assertLess(section.index("Write a new game in C"), section.index("chromatic_project_create_blank"))
        for word in ("template c", C_SKILL, GB_STUDIO_SKILL, "unless the user asks for GB Studio", "your plan says"):
            self.assertIn(word, section)
        self.assertIn("never by starting a game of the other kind", section)
        self.assertNotIn("native GB Studio games", section)

    def test_no_silent_fallback_in_either_kinds_rules(self):
        for rules in (workflow.C_GAME_RULES, workflow.GAME_RULES, workflow.EITHER_RULES):
            self.assertIn("never by starting a game of the other kind", rules)
            self.assertIn("tell the user and let them decide", rules)

    def test_a_plan_says_what_the_game_is_made_in(self):
        self.assertIn("a short list of what you will make (what it is made in,", workflow.BUILD_START)


if __name__ == "__main__":
    unittest.main()
