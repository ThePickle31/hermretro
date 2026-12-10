import json
import unittest
from unittest import mock

from backend.hermes import host as hermes_host
from backend.library import hooks as library_hooks
from backend.library import plan_stages, stage_tools
from backend.library import rpcs as library_rpcs
from tests.support import isolated_home, make_project

PROFILE = "/profiles/studio"
CHAT = "st-plan"
BRIEF = {
    "title": "Night Shift",
    "summary": "A delivery race through a city at night.",
    "plays": ["Steer between lanes.", "Throw packages at lit doorways."],
    "controls": [{"action": "Steer", "button": "D-pad"}, {"action": "Throw", "button": "A"}],
    "details": [{"name": "Downtown", "text": "8 packages in 60 s"}],
}
PNG = b"\x89PNG\r\n\x1a\n" + b"0" * 64


class PlanSession(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        patch = mock.patch.object(hermes_host, "_profile_identity", lambda: PROFILE)
        patch.start()
        self.addCleanup(patch.stop)
        self.registry = hermes_host._registry()
        self.build = library_rpcs.rpc_build(mock.Mock())
        started = self.build({"action": "start", "stored": CHAT, "plan": True})
        self.assertTrue(started["ok"], started)
        self.root = None

    def call(self, handler, args):
        return json.loads(handler(args, conversation_id=CHAT, session_id=CHAT))

    def ask(self, *questions, **more):
        return self.call(stage_tools.plan_ask_handler, {"questions": list(questions), **more})

    def review(self, stage, **more):
        return self.call(stage_tools.plan_review_handler, {"stage": stage, **more})

    def plan(self):
        return self.build({"action": "plan", "stored": CHAT})["plan"]

    def approve(self, stage, **more):
        return self.build({"action": "approve", "stored": CHAT, "stage": stage, **more})

    def blocked(self, tool):
        answer = library_hooks.guard_plan_stage(tool_name=tool, conversation_id=CHAT, session_id=CHAT)
        return answer["message"] if answer else None

    def turn(self, first=False):
        return library_hooks.build_context(session_id=CHAT, is_first_turn=first)["context"]

    def create_project(self):
        self.root = make_project(self.home.base, "Night Shift")
        self.game = self.registry.observe(
            "project_create",
            {"select": True},
            {"projectRoot": str(self.root)},
            False,
            lane_root=None,
            conversation_id=CHAT,
            profile=PROFILE,
        )["id"]

    def picture(self, name):
        path = self.root / "docs" / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(PNG)
        return f"docs/{name}"

    def options(self, *names):
        return [{"name": name, "image": self.picture(f"{name}.png")} for name in names]

    def test_a_plan_first_game_starts_with_every_stage_and_no_project(self):
        self.assertEqual(self.plan()["all"], list(plan_stages.STAGES))
        self.assertEqual(self.plan()["approved"], [])
        self.assertIn("chromatic_plan_ask", self.turn(first=True))
        self.assertIn("approval of the brief", self.blocked("chromatic_project_create"))
        pending = self.registry.pending(PROFILE)
        self.assertEqual(pending[0]["stages"]["approved"], [])

    def test_a_build_it_game_has_no_planning_session(self):
        self.build({"action": "start", "stored": "st-build", "plan": False})
        self.assertIsNone(self.build({"action": "plan", "stored": "st-build"})["plan"])
        answer = json.loads(stage_tools.plan_ask_handler({"questions": ["Why?"]}, session_id="st-build"))
        self.assertEqual(answer["code"], "NO_PLAN")
        self.assertIsNone(library_hooks.guard_plan_stage(tool_name="chromatic_project_create", session_id="st-build"))

    def test_questions_wait_for_the_users_answers(self):
        sheet = [{"section": "Concept", "text": "Top-down racing", "by": "user"}]
        self.assertTrue(self.ask("What does the van race against?", "How many tracks?", plan=sheet)["ok"])
        plan = self.plan()
        self.assertEqual(plan["questions"], ["What does the van race against?", "How many tracks?"])
        self.assertEqual(plan["sheet"], sheet)
        self.assertIn("has not answered", self.blocked("chromatic_asset_import"))
        self.turn()
        self.assertEqual(self.plan()["questions"], [])

    def test_questions_are_one_to_five_sentences(self):
        for bad in ([], ["?"] * 6, [""], "one"):
            self.assertEqual(self.call(stage_tools.plan_ask_handler, {"questions": bad})["code"], "INVALID", bad)

    def test_the_brief_is_shown_as_a_card_and_only_the_user_approves_it(self):
        self.assertEqual(self.review("level")["code"], "WRONG_STAGE")
        self.assertEqual(self.review("brief", brief={"title": "Night Shift"})["code"], "INVALID")
        self.assertEqual(self.review("brief", brief=BRIEF)["stage"], "brief")
        plan = self.plan()
        self.assertEqual(plan["shown"], "brief")
        self.assertEqual(plan["cards"]["brief"]["controls"][1], {"action": "Throw", "button": "A"})
        self.assertIsNotNone(self.blocked("chromatic_project_create"))
        self.assertTrue(self.approve("brief")["ok"])
        self.assertIsNone(self.blocked("chromatic_project_create"))
        self.assertEqual(self.approve("brief")["code"], "STALE")
        self.assertIn("Create the project", self.turn())
        self.assertIn("Now the style review", self.turn())

    def test_the_session_follows_the_conversation_into_its_game(self):
        self.review("brief", brief=BRIEF)
        self.approve("brief")
        self.create_project()
        self.assertEqual(self.registry.pending(PROFILE), [])
        self.assertEqual(self.registry.get(self.game)["stages"]["approved"], ["brief"])
        details = self.build({"action": "plan", "game": self.game})["plan"]
        self.assertEqual(details["cards"]["brief"]["title"], "Night Shift")

    def test_a_picked_stage_shows_pictures_and_keeps_the_users_pick(self):
        self.review("brief", brief=BRIEF)
        self.approve("brief")
        self.create_project()
        outside = self.home.base / "elsewhere.png"
        outside.write_bytes(PNG)
        refused = self.review("style", options=[{"name": "Neon", "image": str(outside)}])
        self.assertEqual(refused["code"], "INVALID")
        self.assertEqual(self.review("style", options=[{"name": "Neon", "image": "docs/none.png"}])["code"], "INVALID")
        self.assertTrue(self.review("style", options=self.options("Neon", "Sodium", "Dusk"))["ok"])
        shown = self.plan()["cards"]["style"]["options"]
        self.assertTrue(shown[0]["image"].startswith("data:image/png;base64,"))
        self.assertEqual(self.approve("style")["code"], "NO_PICK")
        self.assertTrue(self.approve("style", pick=1)["ok"])
        self.assertEqual(self.plan()["picked"], {"style": 1})

    def test_a_picture_saved_from_a_tool_result_is_an_option(self):
        self.review("brief", brief=BRIEF)
        self.approve("brief")
        self.create_project()
        frame = hermes_host._data_dir() / "frames" / "ab" / "abcd.png"
        frame.parent.mkdir(parents=True)
        frame.write_bytes(PNG)
        self.assertTrue(self.review("style", options=[{"name": "Neon", "image": f"MEDIA:{frame}"}])["ok"])
        self.assertTrue(self.approve("style")["ok"])
        self.assertEqual(self.plan()["picked"], {"style": 0})

    def test_skipping_the_rest_approves_every_stage_and_the_build_lists_its_tasks(self):
        tasks = [{"name": "The docks", "state": "now"}, {"name": "Music", "state": "next"}]
        self.assertEqual(self.call(stage_tools.plan_progress_handler, {"tasks": tasks})["code"], "NOT_BUILDING")
        self.review("brief", brief=BRIEF)
        self.assertIsNotNone(self.blocked("chromatic_build_report"))
        self.assertTrue(self.approve("brief", rest=True)["ok"])
        self.assertTrue(self.plan()["building"])
        self.assertIn("approved every review stage", self.turn())
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.assertTrue(self.call(stage_tools.plan_progress_handler, {"tasks": tasks})["ok"])
        self.assertEqual(self.plan()["tasks"], tasks)

    def test_the_session_closes_on_the_message_after_the_game_is_presented(self):
        self.review("brief", brief=BRIEF)
        self.approve("brief", rest=True)
        self.create_project()
        self.turn()
        self.assertIsNotNone(self.registry.get(self.game)["stages"])
        self.assertIsNotNone(self.build({"action": "plan", "game": self.game})["plan"])
        with self.registry._locked():
            data = self.registry.load()
            data["games"][self.game]["presented"] = {"t": data["games"][self.game]["stages"]["finishedAt"] + 1}
            self.registry._save(data)
        self.assertIsNotNone(self.build({"action": "plan", "game": self.game})["plan"])
        self.turn()
        self.assertIsNone(self.build({"action": "plan", "game": self.game})["plan"])
        self.assertIsNone(self.blocked("chromatic_build_report"))

    def test_a_helper_conversation_never_plans(self):
        with mock.patch.object(hermes_host, "_is_child", lambda _session: True):
            self.assertEqual(self.ask("Why?")["code"], "PARENT_ONLY")


if __name__ == "__main__":
    unittest.main()
