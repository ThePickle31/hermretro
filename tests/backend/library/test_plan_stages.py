import base64
import hashlib
import json
import shutil
import unittest
from unittest import mock

from backend.hermes import contracts
from backend.hermes import host as hermes_host
from backend.library import hooks as library_hooks
from backend.catalog import plan_stages
from backend.library.workflow import stage_tools
from backend.library import rpcs as library_rpcs
from tests.support import encode_png, isolated_home, make_project

PROFILE = "/profiles/studio"
CHAT = "st-plan"
BRIEF = {
    "title": "Night Shift",
    "summary": "A delivery race through a city at night.",
    "plays": ["Steer between lanes.", "Throw packages at lit doorways."],
    "controls": [{"action": "Steer", "button": "D-pad"}, {"action": "Throw", "button": "A"}],
    "details": [{"name": "Downtown", "text": "8 packages in 60 s"}],
}


def png(shade, scale=1):
    return encode_png(160 * scale, 144 * scale, lambda x, y: (shade, (x // scale) % 256, (y // scale) % 256, 255))


PNG = png(0)
SHADES = {}


def shade(name):
    return SHADES.setdefault(name, len(SHADES) + 1)


class PlanSession(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        patch = mock.patch.object(hermes_host, "profile_identity", lambda: PROFILE)
        patch.start()
        self.addCleanup(patch.stop)
        self.registry = hermes_host.registry()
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
        review = (self.plan() or {}).get("review")
        return self.build({"action": "approve", "stored": CHAT, "stage": stage, "review": review, **more})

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

    def picture(self, name, data=PNG):
        path = self.root / "docs" / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data)
        return f"docs/{name}"

    def to_style(self):
        self.review("brief", brief=BRIEF)
        self.approve("brief")
        self.create_project()

    def options(self, *names):
        return [{"name": name, "image": self.picture(f"{name}.png", png(shade(name)))} for name in names]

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
        self.to_style()
        outside = self.home.base / "elsewhere.png"
        outside.write_bytes(PNG)
        two = self.options("Neon", "Sodium")
        for bad in (str(outside), "docs/none.png"):
            refused = self.review("style", options=[*two, {"name": "Dusk", "image": bad}])
            self.assertEqual(refused["code"], "INVALID", bad)
        self.assertEqual(self.review("style", options=two)["code"], "INVALID")
        self.assertTrue(self.review("style", options=self.options("Neon", "Sodium", "Dusk"))["ok"])
        shown = self.plan()["cards"]["style"]["options"]
        self.assertTrue(shown[0]["image"].startswith("data:image/png;base64,"))
        self.assertEqual(self.approve("style")["code"], "NO_PICK")
        self.assertTrue(self.approve("style", pick=1)["ok"])
        self.assertEqual(self.plan()["picked"], {"style": 1})

    def test_a_picture_saved_from_a_tool_result_is_an_option(self):
        self.to_style()
        frames = hermes_host.data_dir() / "frames"
        (frames / "ab").mkdir(parents=True)
        options = []
        for index, name in enumerate(("Neon", "Sodium", "Dusk")):
            (frames / "ab" / f"{name}.png").write_bytes(png(index + 1))
            options.append({"name": name, "image": f"MEDIA:{frames / 'ab' / name}.png"})
        (frames / "ab" / "Big.png").write_bytes(png(1, scale=2))
        same = [*options[:2], {"name": "Big", "image": str(frames / "ab" / "Big.png")}]
        self.assertEqual(self.review("style", options=same)["code"], "INVALID")
        self.assertFalse((self.root / ".hermretro" / "plan").exists())
        self.assertTrue(self.review("style", options=options)["ok"])
        shutil.rmtree(frames)
        self.assertTrue(self.plan()["cards"]["style"]["options"][0]["image"])
        self.assertTrue(self.approve("style", pick=2)["ok"])
        self.assertEqual(self.plan()["picked"], {"style": 2})

    def test_a_review_shows_the_pictures_as_they_were_when_shown(self):
        self.to_style()
        self.review("style", options=self.options("Neon", "Sodium", "Dusk"))
        before = self.plan()["cards"]["style"]["options"][0]["image"]
        self.picture("Neon.png", png(99))
        self.assertTrue(before)
        self.assertEqual(self.plan()["cards"]["style"]["options"][0]["image"], before)

    def test_a_planted_snapshot_is_neither_trusted_nor_followed(self):
        self.to_style()
        secret = self.home.base / "secret.png"
        secret.write_bytes(png(50))
        folder = self.root / ".hermretro" / "plan"
        folder.mkdir(parents=True)
        (folder / f"{hashlib.sha256(png(shade('Neon'))).hexdigest()}.png").symlink_to(secret)
        self.assertTrue(self.review("style", options=self.options("Neon", "Sodium", "Dusk"))["ok"])
        shown = self.plan()["cards"]["style"]["options"][0]["image"]
        self.assertEqual(base64.b64decode(shown.split(",")[1]), png(shade("Neon")))
        self.assertEqual(secret.read_bytes(), png(50))

    def test_a_cover_the_library_would_refuse_is_not_reviewed(self):
        self.to_style()
        for stage in ("style", "art", "title"):
            self.review(stage, options=self.options("A", "B", "C"))
            self.approve(stage, pick=0)
        refused = self.review("cover", options=self.options("A", "B", "C"))
        self.assertEqual(refused["code"], "INVALID")
        self.assertIsNone(self.plan()["shown"])

    def test_a_click_on_a_replaced_review_approves_nothing(self):
        self.review("brief", brief=BRIEF)
        first = self.plan()["review"]
        self.turn()
        self.assertIsNone(self.plan()["shown"])
        self.assertEqual(self.approve("brief", review=first)["code"], "STALE")
        self.review("brief", brief={**BRIEF, "title": "Night Run"})
        self.assertEqual(self.approve("brief", review=first)["code"], "STALE")
        self.assertTrue(self.approve("brief")["ok"])

    def test_a_game_with_one_level_reviews_no_other_levels(self):
        self.to_style()
        for stage in ("style", "art", "title", "cover", "level"):
            with mock.patch("backend.catalog.game_cover.check_cover", return_value={"ok": True}):
                self.review(stage, options=self.options("A", "B", "C"))
            self.approve(stage, pick=0)
        self.assertTrue(self.review("levels", options=[])["ok"])
        self.assertTrue(self.approve("levels")["ok"])
        self.assertTrue(self.plan()["building"])

    def test_a_waiting_review_holds_every_way_of_changing_the_game(self):
        self.to_style()
        self.review("style", options=self.options("Neon", "Sodium", "Dusk"))
        for tool in ("chromatic_settings_update", "chromatic_game_info", "chromatic_collision_edit", "write_file"):
            self.assertIn("has not answered", self.blocked(tool), tool)
        self.assertIsNone(self.blocked("chromatic_emulator_observe"))
        self.turn()
        self.assertIsNone(self.blocked("write_file"))

    def test_every_engine_tool_that_writes_the_game_waits(self):
        runs_or_shows = {
            "project_select", "web_build", "web_preview", "web_preview_close", "device_capture", "rom_build",
            "toolchain_prepare", "sprite_preview", "sprite_contact_sheet", "graphics_preview_scene",
            "dialogue_preview", "setup", "flash", "play",
        }  # fmt: skip
        writers = {
            tool["name"]
            for tool in contracts.pinned_tools()
            if not (tool.get("annotations") or {}).get("readOnlyHint")
            and tool["name"] not in runs_or_shows
            and not tool["name"].startswith("emulator_")
        }
        self.assertEqual({name for name in writers if f"chromatic_{name}" not in plan_stages.WAITS_FOR}, set())

    def test_another_profile_neither_reads_nor_approves_the_session(self):
        self.to_style()
        self.review("style", options=self.options("Neon", "Sodium", "Dusk"))
        review = self.plan()["review"]
        with mock.patch.object(hermes_host, "profile_identity", lambda: "/profiles/other"):
            self.assertIsNone(self.build({"action": "plan", "game": self.game})["plan"])
            stolen = self.build({"action": "approve", "game": self.game, "stage": "style", "review": review, "pick": 0})
            self.assertEqual(stolen["code"], "NO_PLAN")
            self.registry.unbind(self.game, CHAT, PROFILE)
            self.registry.bind(self.game, "st-other", "/profiles/other")
            self.assertIsNone(self.build({"action": "plan", "game": self.game})["plan"])
            self.assertIsNone(self.build({"action": "plan", "stored": "st-other"})["plan"])
            taken = {"action": "approve", "stored": "st-other", "stage": "style", "review": review, "pick": 0}
            self.assertEqual(self.build(taken)["code"], "NO_PLAN")
            asked = stage_tools.plan_ask_handler({"questions": ["Why?"]}, session_id="st-other")
            self.assertEqual(json.loads(asked)["code"], "NO_PLAN")
            self.assertIsNone(library_hooks.guard_plan_stage(tool_name="write_file", session_id="st-other"))
            library_hooks.build_context(session_id="st-other")
            shelf = library_rpcs.rpc_games(mock.Mock())({})
            self.assertIsNone(next(game for game in shelf["games"] if game["id"] == self.game)["stages"])
        kept = self.registry.get(self.game)["stages"]
        self.assertEqual((kept["approved"], kept["shown"]), (["brief"], "style"))

    def test_a_brief_names_its_controls(self):
        bare = {key: value for key, value in BRIEF.items() if key != "controls"}
        self.assertEqual(self.review("brief", brief=bare)["code"], "INVALID")

    def test_a_plan_first_chat_from_before_sessions_keeps_the_list_guidance(self):
        with self.registry.locked():
            data = self.registry.load()
            del data["pending"][CHAT]["stages"]
            self.registry.save(data)
        self.assertNotIn("chromatic_plan_ask", self.turn())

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
        with self.registry.locked():
            data = self.registry.load()
            data["games"][self.game]["presented"] = {"t": data["games"][self.game]["stages"]["finishedAt"] + 1}
            self.registry.save(data)
        self.assertIsNotNone(self.build({"action": "plan", "game": self.game})["plan"])
        self.turn()
        self.assertIsNone(self.build({"action": "plan", "game": self.game})["plan"])

    def test_a_look_at_an_unfinished_build_keeps_the_session(self):
        self.review("brief", brief=BRIEF)
        self.approve("brief", rest=True)
        self.create_project()
        self.registry.present(str(self.root), unfinished={"why": "asked"})
        self.assertIn("approved every review stage", self.turn())
        self.assertTrue(self.build({"action": "plan", "game": self.game})["plan"]["building"])
        self.assertIsNone(self.blocked("chromatic_build_report"))

    def test_a_helper_conversation_never_plans(self):
        with mock.patch.object(hermes_host, "is_child", lambda _session: True):
            self.assertEqual(self.ask("Why?")["code"], "PARENT_ONLY")


if __name__ == "__main__":
    unittest.main()
