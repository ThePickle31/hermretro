"""A Plan first game started with Custom games on is planned as every game is: its planning session holds a C game's
writing tools as it holds GB Studio's."""

import unittest
from unittest import mock

from backend.hermes import host as hermes_host
from backend.library import hooks as library_hooks
from backend.catalog import plan_stages
from backend.library.workflow import stage_tools
from backend.library import rpcs as library_rpcs
from tests.support import isolated_home

PROFILE = "/profiles/studio"
CHAT = "st-kind"
BRIEF = {
    "title": "Lily Run",
    "summary": "A frog hops between lily pads before sunset.",
    "plays": ["Hop with A.", "Catch flies for points."],
    "controls": [{"action": "Hop", "button": "A"}],
}
C_WRITING = ("write_file", "patch", "chromatic_graphics_reduce", "chromatic_graphics_to_c", "chromatic_game_info")
GB_STUDIO_WRITING = ("chromatic_asset_import", "chromatic_scene_create", "chromatic_script_edit", "chromatic_game_info")


class PlanKind(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        self.enterContext(mock.patch.object(hermes_host, "profile_identity", lambda: PROFILE))
        build = library_rpcs.rpc_build(mock.Mock(get_config=lambda key, default=None: key == "flag_custom_games"))
        self.assertTrue(build({"action": "start", "stored": CHAT, "plan": True})["ok"])
        self.assertEqual(hermes_host.registry().binding_for(PROFILE, [CHAT])[1]["kind"], "gbdk")

    def blocked(self, tool):
        answer = library_hooks.guard_plan_stage(tool_name=tool, conversation_id=CHAT, session_id=CHAT)
        return answer["message"] if answer else None

    def test_a_waiting_review_holds_a_c_games_writing_tools_as_it_holds_gb_studios(self):
        stage_tools.plan_review_handler({"stage": "brief", "brief": BRIEF}, conversation_id=CHAT, session_id=CHAT)
        for tool in (*C_WRITING, *GB_STUDIO_WRITING):
            with self.subTest(tool):
                self.assertIn(tool, plan_stages.WAITS_FOR)
                self.assertIn("has not answered", self.blocked(tool) or "")
        for creator in ("chromatic_project_create", "chromatic_project_create_blank"):
            self.assertEqual(plan_stages.WAITS_FOR[creator], ("brief",))


if __name__ == "__main__":
    unittest.main()
