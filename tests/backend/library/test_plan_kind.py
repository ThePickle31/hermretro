"""A Plan first game's brief says what the game is made in, as its first line, before the user approves it; the stored
plan keeps it, and the planning session holds a C game's writing tools as it holds GB Studio's."""

import json
import unittest
from unittest import mock

from backend.hermes import host as hermes_host
from backend.library import hooks as library_hooks
from backend.library import plan_stages, stage_tools
from backend.library import rpcs as library_rpcs
from tests.support import isolated_home

PROFILE = "/profiles/studio"
CHAT = "st-kind"
BRIEF = {
    "title": "Lily Run",
    "summary": "A frog hops between lily pads before sunset.",
    "plays": ["Hop with A.", "Catch flies for points."],
    "controls": [{"action": "Hop", "button": "A"}],
    "details": [{"name": "Pond", "text": "Twelve pads, one heron."}],
}
C_WRITING = ("write_file", "patch", "chromatic_graphics_reduce", "chromatic_graphics_to_c", "chromatic_game_info")
GB_STUDIO_WRITING = ("chromatic_asset_import", "chromatic_scene_create", "chromatic_script_edit", "chromatic_game_info")


class PlanKind(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        patch = mock.patch.object(hermes_host, "_profile_identity", lambda: PROFILE)
        patch.start()
        self.addCleanup(patch.stop)
        self.build = library_rpcs.rpc_build(mock.Mock())
        self.assertTrue(self.build({"action": "start", "stored": CHAT, "plan": True})["ok"])

    def review(self, brief):
        return json.loads(
            stage_tools.plan_review_handler({"stage": "brief", "brief": brief}, conversation_id=CHAT, session_id=CHAT)
        )

    def plan(self):
        return self.build({"action": "plan", "stored": CHAT})["plan"]

    def pending(self):
        return hermes_host._registry().binding_for(PROFILE, [CHAT])[1]

    def blocked(self, tool):
        answer = library_hooks.guard_plan_stage(tool_name=tool, conversation_id=CHAT, session_id=CHAT)
        return answer["message"] if answer else None

    def test_the_brief_says_what_the_game_is_made_in_as_its_first_line(self):
        for made_in, kind in (("C", "gbdk"), ("GB Studio", "gbstudio")):
            with self.subTest(made_in):
                self.assertEqual(self.review({**BRIEF, "madeIn": made_in})["stage"], "brief")
                details = self.plan()["cards"]["brief"]["details"]
                self.assertEqual(details[0], {"name": "Made in", "text": made_in}, "the page shows it first")
                self.assertEqual(details[1:], BRIEF["details"])
                self.assertEqual(plan_stages.planned_kind(self.pending()), kind, "read back from the stored plan")

    def test_the_brief_is_refused_without_a_kind_it_knows(self):
        for made_in in (None, "c", "Rust", "GBDK", ""):
            with self.subTest(made_in):
                brief = {**BRIEF, **({} if made_in is None else {"madeIn": made_in})}
                answer = self.review(brief)
                self.assertEqual(answer["code"], "INVALID")
                self.assertIn("madeIn", answer["error"])
        self.assertIsNone(plan_stages.planned_kind(self.pending()))

    def test_a_made_in_line_of_the_agents_own_is_replaced_by_the_one_it_chose(self):
        brief = {**BRIEF, "madeIn": "C", "details": [{"name": "Made in", "text": "GB Studio"}, *BRIEF["details"]]}
        self.review(brief)
        details = self.plan()["cards"]["brief"]["details"]
        self.assertEqual([row["text"] for row in details if row["name"] == "Made in"], ["C"])
        self.assertEqual(plan_stages.planned_kind(self.pending()), "gbdk")

    def test_the_schema_asks_for_the_kind_with_the_rule(self):
        brief = stage_tools.PLAN_REVIEW_TOOL["parameters"]["properties"]["brief"]
        self.assertIn("madeIn", brief["required"])
        made_in = brief["properties"]["madeIn"]
        self.assertEqual(made_in["enum"], ["C", "GB Studio"])
        self.assertIn("C, unless the user asked for GB Studio", made_in["description"])

    def test_a_brief_stored_before_kinds_names_none(self):
        self.assertIsNone(plan_stages.planned_kind({"stages": {"approved": [], "cards": {"brief": {"details": []}}}}))
        self.assertIsNone(plan_stages.planned_kind({"stages": {"approved": [], "cards": {}}}))
        self.assertIsNone(plan_stages.planned_kind({}))

    def test_a_waiting_review_holds_a_c_games_writing_tools_as_it_holds_gb_studios(self):
        self.review({**BRIEF, "madeIn": "C"})
        for tool in (*C_WRITING, *GB_STUDIO_WRITING):
            with self.subTest(tool):
                self.assertIn(tool, plan_stages.WAITS_FOR)
                self.assertIn("has not answered", self.blocked(tool) or "")
        for creator in ("chromatic_project_create", "chromatic_project_create_blank"):
            self.assertEqual(plan_stages.WAITS_FOR[creator], ("brief",))


if __name__ == "__main__":
    unittest.main()
