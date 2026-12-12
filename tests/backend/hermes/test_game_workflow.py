"""One way to make a game, said the same everywhere the agent reads it: the prompt section, the Build page's
context, the studio SOUL, a build's next step and the game card's schema."""

import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.hermes import workflow
from backend.hermes import host as hermes_host
from backend.hermes import results
from backend.catalog import game_card, plan_stages
from backend.library import hooks as library_hooks
from backend.library import tools as library_tools
from backend.setup.profile import studio_profile

# The steps in their order, as each source names them.
ORDER = (
    "hermretro:game-planning",
    "chromatic_rom_build",
    "chromatic_emulator_",
    "chromatic_game_info",
    "chromatic_present_game",
    "chromatic_build_report",
)


def in_order(test, text):
    places = [text.index(step) for step in ORDER if step in text]
    test.assertEqual(places, sorted(places), f"the steps are out of order in: {text}")


class OneWorkflow(unittest.TestCase):
    def test_the_steps_are_in_order_wherever_they_are_said(self):
        for step in ORDER:
            self.assertIn(step, workflow.GAME_STEPS)
        for name in (
            "GAME_STEPS",
            "SYSTEM_PROMPT_SECTION",
            "BUILD_START",
            "BUILD_CONTINUE",
            "BUILD_BOUND",
            "PLAN_BUILD",
            "PLAN_BOUND",
        ):
            with self.subTest(name):
                text = getattr(workflow, name)
                for step in ORDER[2:]:  # each hands the game over: playtest, card, present, report
                    self.assertIn(step, text)
                in_order(self, text)

    def test_build_it_hands_the_complete_game_to_the_users_emulator(self):
        start = workflow.BUILD_START
        self.assertLess(
            start.index("check every item"), start.index("chromatic_present_game in the hermretro emulator")
        )

    def test_the_prompt_section_carries_the_steps_and_the_rules_within_its_limit(self):
        section = workflow.SYSTEM_PROMPT_SECTION
        self.assertLessEqual(len(section), 2000)
        self.assertIn(workflow.GAME_STEPS, section)
        self.assertIn("Keep that kind even when blocked", section)
        for rules in workflow.KIND_RULES.values():
            self.assertNotIn(rules, section)
        self.assertIn("Only an explicitly unattended run", section)

    def test_the_prompt_section_says_the_game_is_presented_not_opened_by_itself(self):
        section = workflow.SYSTEM_PROMPT_SECTION
        self.assertIn("chromatic_present_game", section)
        self.assertIn("Nothing opens for the user after a build", section)
        self.assertNotIn("by itself", section)

    def test_the_rules_keep_the_game_in_the_tools(self):
        for rule in (
            ".gbsres",
            "build/",
            "other programs",
            "skills unless the user asks",
            "Read and change the game's .gbsres and .gbsproj files only through the chromatic_* tools",
            "never open another game's project",
            "script file, not python -c or a heredoc",
        ):
            self.assertIn(rule, workflow.GAME_RULES)

    def test_the_prompt_section_says_to_load_skills_again_after_a_compaction(self):
        self.assertIn("again after a context compaction", workflow.SYSTEM_PROMPT_SECTION)

    def context(self, kind, entry, first=True):
        registry = mock.Mock()
        registry.binding_for.return_value = (kind, entry)
        with (
            mock.patch.object(hermes_host, "registry", return_value=registry),
            mock.patch.object(hermes_host, "profile_identity", return_value="p"),
        ):
            return library_hooks.build_context(session_id="s", is_first_turn=first)["context"]

    def planning(self, first=True):
        with mock.patch.object(plan_stages, "answered"):
            return self.context("pending", {"name": "Robin", "plan": True, "stages": {"approved": []}}, first)

    def test_a_planned_new_game_waits_for_the_users_approval(self):
        context = self.planning()
        self.assertLess(context.index("chromatic_plan_ask"), context.index("show the brief with chromatic_plan_review"))
        self.assertIn("Create no project until they approve the brief", context)
        self.assertNotIn(workflow.BUILD_THE_LIST, context)

    def test_a_quick_new_game_still_playtests_before_presenting(self):
        context = self.context("pending", {"name": "Robin", "plan": False})
        self.assertIn(workflow.DELIVER, context)
        self.assertIn(workflow.GAME_RULES, context)

    def test_a_quick_new_game_agrees_a_list_and_builds_all_of_it(self):
        first = self.context("pending", {"name": "Robin", "plan": False})
        self.assertIn("your own plan for the game, made from the user's idea", first)
        self.assertIn("deciding yourself whatever the idea leaves open", first)
        self.assertIn("keeping any question for the discussion that follows", first)
        self.assertIn("create nothing until they approve it", first)
        self.assertIn("docs/game/FIRST-BUILD.md and build all of it in one go", first)
        later = self.context("pending", {"name": "Robin", "plan": False}, first=False)
        self.assertIn("Until the user approves the list of what you will make, create nothing", later)
        self.assertIn(workflow.BUILD_THE_LIST, later)

    def test_a_planned_game_builds_its_whole_brief(self):
        self.assertIn("Build everything in its scope in one go", workflow.PLAN_BUILD)
        approved = {"plan": True, "stages": {"approved": list(plan_stages.STAGES), "finishedAt": 5}}
        with mock.patch.object(plan_stages, "answered"):
            for first in (True, False):
                self.assertIn(workflow.PLAN_BUILD, self.context("pending", approved, first=first))

    def test_a_build_is_a_checkpoint_until_everything_agreed_is_in(self):
        self.assertIn("a build is a checkpoint, not a hand-off", workflow.GAME_STEPS)
        built = {
            "ok": True,
            "result": {"content": [], "structuredContent": {"success": True}},
            "player": {"ready": True},
        }
        for player in ({"ready": True}, {"ready": False, "error": "export failed"}, None):
            response = {**built, "player": player} if player else {k: v for k, v in built.items() if k != "player"}
            step = json.loads(results.encode(response, "chromatic_rom_build", None, False))["nextStep"]
            self.assertLess(step.index("open review stage"), step.index("keep authoring until everything agreed"))
            self.assertLess(step.index("keep authoring until everything agreed"), step.index("chromatic_emulator_"))
            self.assertIn("report once first, then present the same ROM", step)
        failed = {"ok": True, "result": {"content": [], "isError": True, "structuredContent": {"success": False}}}
        self.assertNotIn("keep authoring", results.encode(failed, "chromatic_rom_build", None, False))

    def test_a_games_own_chat_hears_the_steps_and_the_rules(self):
        context = self.context("game", {"title": "Robin", "projectRoot": "/g/robin"})
        self.assertIn(workflow.EDIT_GAME, context)
        self.assertNotIn("create the project", context)
        self.assertIn(workflow.GAME_RULES, context)

    def test_a_planned_game_keeps_waiting_for_approval_on_later_turns(self):
        context = self.planning(first=False)
        self.assertIn("Create no project until they approve the brief", context)
        self.assertNotIn("approve the brief", self.context("pending", {"name": "Robin"}, first=False))

    def test_a_checkpoint_does_not_clear_plan_first_guidance_but_a_presentation_does(self):
        game = {"projectRoot": "/g/robin", "initialPlan": True, "lastBuild": {"ok": True}, "lastWebExport": {"t": 1}}
        self.assertIn(workflow.PLAN_BOUND, self.context("game", game))
        self.assertNotIn(workflow.EDIT_GAME, self.context("game", game))

        after = self.context("game", {**game, "presented": {"t": 2}})
        self.assertIn(workflow.EDIT_GAME, after)
        self.assertNotIn("brief", after)

    def test_an_old_binding_recovers_plan_first_from_its_brief_until_presentation(self):
        with tempfile.TemporaryDirectory() as directory:
            brief = Path(directory, "docs", "game", "GAME-BRIEF.md")
            brief.parent.mkdir(parents=True)
            brief.write_text("Awaiting approval")
            bound_at = brief.stat().st_mtime - 1
            game = {"projectRoot": directory, "session": {"createdAt": bound_at}, "lastBuild": {"ok": True}}
            self.assertIn(workflow.PLAN_BOUND, self.context("game", game, first=False))
            self.assertIn(workflow.EDIT_GAME, self.context("game", game, first=True))
            self.assertIn(workflow.EDIT_GAME, self.context("game", {**game, "presented": {"t": 2}}, first=False))
            self.assertIn(workflow.BUILD_BOUND, self.context("game", {**game, "initialPlan": False}, first=False))

            previously_built = {**game, "lastBuild": {"ok": True, "t": bound_at - 1}}
            self.assertIn(workflow.EDIT_GAME, self.context("game", previously_built, first=False))
            os.utime(brief, (bound_at - 2, bound_at - 2))
            self.assertIn(workflow.EDIT_GAME, self.context("game", game, first=False))

    def test_making_art_and_importing_it_and_audio_stays_allowed(self):
        self.assertIn(
            "Make art as PNG files and bring it and audio in with chromatic_asset_import", workflow.GAME_RULES
        )

    def test_a_build_says_to_playtest_and_fill_the_card_before_presenting(self):
        built = {
            "ok": True,
            "result": {"content": [], "structuredContent": {"success": True}},
            "player": {"ready": True},
        }
        step = json.loads(results.encode(built, "chromatic_rom_build", None, False))["nextStep"]
        self.assertLess(step.index("chromatic_emulator_"), step.index("chromatic_game_info"))
        self.assertLess(step.index("chromatic_game_info"), step.index("chromatic_present_game"))


class CardRulesUpFront(unittest.TestCase):
    """What the card needs is in the schema the agent reads, not only in the refusal it would get."""

    def setUp(self):
        self.schema = library_tools.GAME_INFO_TOOL["parameters"]["properties"]

    def test_the_lengths_and_genre_count_are_the_enforced_ones(self):
        for field in ("title", "tagline", "description"):
            low, high = game_card.LIMITS[field]
            self.assertEqual((self.schema[field]["minLength"], self.schema[field]["maxLength"]), (low, high))
        self.assertEqual(self.schema["genres"]["maxItems"], game_card.MAX_GENRES)
        self.assertNotIn("minItems", self.schema["genres"], "an empty list clears the genres in a partial update")

    def test_the_cover_field_states_every_cover_rule(self):
        rules = self.schema["cover"]["description"]
        for needed in (
            f"{game_card.COVER_WIDTH}x{game_card.COVER_HEIGHT}",
            "opaque",
            f"{game_card.MIN_COVER_COLOURS} to {game_card.MAX_COVER_COLOURS}",
            "not interlaced",
            f"{game_card.MAX_COVER_BYTES // 1024} KB",
            "unchanged copy of an image under assets/",
            "painted and reduced",
        ):
            self.assertIn(needed, rules)
        self.assertIn("placeholder words", library_tools.GAME_INFO_TOOL["description"])


class StudioSoul(unittest.TestCase):
    def test_profiles_with_the_last_shipped_soul_get_this_one(self):
        self.assertIn("4a5f6954d64a86470419d70d67340d0e0d551aaae10a21bfd24a8d6a241ad1c5", studio_profile.OLDER_SOULS)
