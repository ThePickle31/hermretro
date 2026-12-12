import json
import os
import shutil
from unittest import mock

from backend import runs, catalog
from backend.runs import batches, sessions
from backend.broker.broker import Denied, Lane
from backend.hermes import host as hermes_host
from backend.hermes import tool_args
from backend.library.publish import publish_tools
from tests.backend.benchmark.test_kinds import MAKERS
from tests.backend.benchmark.test_sessions import PROFILE, SessionCase
from tests.backend.broker.bare import EngineStub, bare_broker
from tests.support import FakeBrokerClient

RUN_CHAT = {"conversation_id": "bench-chat", "session_id": "bench-chat"}


class Reach(SessionCase):
    """What a run's chat may reach is the same whether its batch made its game in C or in GB Studio, or was recorded
    before batches named a kind."""

    def each_kind(self):
        for kind, recorded in (("gbdk", "gbdk"), ("gbstudio", "gbstudio"), ("gbstudio", None)):
            with self.subTest(kind=kind, recorded=recorded):
                batches.update(self.batch, lambda body, recorded=recorded: body.update(kind=recorded))
                if recorded is None:
                    batches.update(self.batch, lambda body: body.pop("kind"))
                self.assertEqual(runs.made_in(["bench-chat"]), kind)
                shutil.rmtree(self.game, ignore_errors=True)
                self.assertTrue(os.path.samefile(MAKERS[kind](self.game.parent), self.game))
                yield kind, catalog.game_project_file(self.game)

    def test_a_new_broker_selects_the_runs_game_of_either_kind_again(self):
        for kind, descriptor in self.each_kind():
            self.assertEqual(descriptor.name == "gbdk.json", kind == "gbdk")
            for _broker in ("the first broker", "the broker after a restart"):
                lane = Lane((PROFILE, "bench-chat"))
                engine = lane.engine = EngineStub(self.game)
                bare_broker(games=self.registry).selection.select_bound_game(lane, engine)
                self.assertEqual(engine.calls, [("project_select", {"projectPath": str(descriptor)})])
                self.assertEqual(lane.selected_root, os.path.realpath(self.game))

    def test_a_runs_chat_opens_its_game_of_either_kind_and_no_other(self):
        broker = bare_broker(games=self.registry)

        def refusal(conversation, target):
            lane = Lane((PROFILE, conversation))
            try:
                broker.selection.guard_selection(lane.owner, lane, "project_select", {"projectPath": str(target)})
            except Denied as denied:
                return denied.code
            return None

        for _kind, descriptor in self.each_kind():
            self.assertEqual(
                (
                    refusal("bench-chat", descriptor),
                    refusal("bench-chat", self.frog),
                    refusal("plain-chat", descriptor),
                ),
                (None, "BENCHMARK_GAME_ONLY", "BENCHMARK_GAME"),
            )
            self.assertEqual(tool_args.tool_project("chromatic_game_info", {}, RUN_CHAT), (str(self.game), None))

    def test_a_runs_chat_reaches_no_chromatic_and_publishes_nothing_whatever_its_games_kind(self):
        client = FakeBrokerClient(lambda *_call, **_options: {"ok": True, "dispatched": True, "result": {}})
        ctx = mock.Mock()
        ctx.get_config = lambda key, default=None: default
        for _kind, _descriptor in self.each_kind():
            for tool in sessions.HARDWARE:
                self.assertEqual(sessions.hardware_refusal(["bench-chat"], tool), sessions.EMULATOR_ONLY)
                with mock.patch.object(hermes_host, "ensure_broker", lambda **_: client):
                    answer = hermes_host.make_tool_handler(ctx, {"name": tool})({}, **RUN_CHAT)
                self.assertEqual(json.loads(answer)["code"], "BENCHMARK_EMULATOR_ONLY")
            published = json.loads(publish_tools.publish_handler({"action": "check"}, **RUN_CHAT))
            self.assertEqual(published["code"], "BENCHMARK_EMULATOR_ONLY")
        self.assertEqual(client.calls, [])
