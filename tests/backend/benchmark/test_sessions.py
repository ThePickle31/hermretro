"""What a benchmark run's chat may reach (backend/benchmark/sessions.py), and that its game is never the user's
library's: in the registry, the broker's selection guard, the engine call and the plugin's own tools."""

import asyncio
import json
import os
import sys
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from backend import benchmark  # noqa: E402 - the repository root goes on sys.path first
from backend.benchmark import batches, sessions  # noqa: E402
from backend.broker import broker as broker_module  # noqa: E402
from backend.broker.broker import Denied, Lane  # noqa: E402
from backend.hermes import host as hermes_host  # noqa: E402
from backend.hermes import api as hermes_api  # noqa: E402
from backend.hermes import finite_chat  # noqa: E402
from backend.hermes import tool_args  # noqa: E402
from backend.benchmark import hooks  # noqa: E402
from backend.library import games, publish_tools, report_tools  # noqa: E402
from backend.library import tools as library_tools  # noqa: E402
from backend.setup import hooks as setup_hooks  # noqa: E402
from backend.setup import provision  # noqa: E402
from backend.setup import tools as setup_tools  # noqa: E402
from backend.system import paths  # noqa: E402
from tests.backend.broker.bare import bare_broker  # noqa: E402
from tests.support import FakeBrokerClient, isolated_home, make_project, recorded_build  # noqa: E402

PROFILE = "/profiles/studio"
OPUS = {"provider": "claude-sub", "model": "claude-opus-5-5[1m]"}


class SessionCase(unittest.TestCase):
    """One batch running, its first run's chat ``bench-chat``; ``frog`` is a library game."""

    def setUp(self):
        self.base = isolated_home(self).base
        made = batches.create("a" * 16, {"name": None, "text": "Make a game."}, [OPUS], "high", 300)
        self.batch, self.folder = made["id"], made["runs"][0]["folder"]
        batches.write_run(self.batch, self.folder, batches.RUN, {})
        batches.set_active(self.batch, "bench-chat", self.folder)
        self.game = batches.game_path(self.batch, self.folder)
        self.registry = games.Registry(paths.library_dir())
        self.frog = make_project(self.base, "Frog Post")
        self.registry.upsert(str(self.frog))

    def made(self) -> Path:
        """The run's game, made as the engine makes it."""
        project = make_project(self.game.parent, "Game")
        self.assertTrue(os.path.samefile(project, self.game))
        return project


class WhichChats(SessionCase):
    def test_a_runs_chat_is_known_by_either_id_and_no_other_chat_is(self):
        self.assertEqual(sessions.session_of(["", "bench-chat"]).game, self.game)
        self.assertEqual(sessions.session_of(["bench-chat", "rotated"]).folder, self.folder)
        self.assertIsNone(sessions.session_of(["plain-chat"]))
        self.assertIsNone(sessions.session_of([]))
        batches.clear_active()
        self.assertIsNone(sessions.session_of(["bench-chat"]))

    def test_the_hardware_tools_are_the_brokers(self):
        self.assertEqual(sessions.HARDWARE, broker_module.HARDWARE)
        for tool in sessions.HARDWARE:
            self.assertEqual(sessions.hardware_refusal(["bench-chat"], tool)[0], "BENCHMARK_EMULATOR_ONLY")
            self.assertIsNone(sessions.hardware_refusal(["plain-chat"], tool))
        self.assertIsNone(sessions.hardware_refusal(["bench-chat"], "rom_build"))

    def test_inside_the_benchmarks_folder_is_decided_by_the_folder_not_its_spelling(self):
        link = self.base / "shortcut"
        link.symlink_to(self.game.parent)
        self.assertTrue(paths.in_benchmark(link / "game"))
        self.assertTrue(paths.in_benchmark(self.game / "not" / "made" / "yet"))
        self.assertFalse(paths.in_benchmark(self.frog))
        self.assertFalse(paths.in_benchmark(self.base / "benchmark"))


class TheLibrary(SessionCase):
    def test_a_runs_game_is_recorded_with_its_run_and_never_in_the_library(self):
        project = self.made()
        build = {"t": 1.0, "ok": True, "rom": "build/game.gbc", "sha256": "0" * 64, "error": None}
        entry = self.registry.upsert(str(project), build=build, claim=(PROFILE, "bench-chat", ()))
        self.assertEqual(entry["lastBuild"], build)
        self.assertEqual(self.registry.entry_for(str(project))["lastBuild"], build)
        self.assertEqual([game["title"] for game in self.registry.library()], ["Frog Post"])
        self.assertTrue((self.game.parent / "records" / "games.json").is_file())
        self.assertEqual(self.registry.binding_for(PROFILE, ["bench-chat"]), (None, None))

    def test_nothing_else_inside_the_benchmarks_folder_is_recorded_anywhere(self):
        stray = make_project(self.game.parent, "Stray")
        self.assertIsNone(self.registry.upsert(str(stray)))
        self.assertIsNone(self.registry.entry_for(str(stray)))
        self.assertFalse((self.game.parent / "records").exists())

    def test_a_runs_game_is_never_presented_on_the_shelf(self):
        self.assertIsNone(self.registry.present(str(self.made()), note="Play it."))
        self.assertEqual(self.registry.presentations(), [])


class TheBroker(SessionCase):
    def setUp(self):
        super().setUp()
        self.broker = bare_broker(games=self.registry)

    def guard(self, conversation, tool, arguments):
        lane = Lane((PROFILE, conversation))
        self.broker.guard_selection(lane.owner, lane, tool, arguments)

    def denied(self, *args):
        with self.assertRaises(Denied) as refused:
            self.guard(*args)
        return refused.exception.code

    def test_a_runs_chat_makes_and_opens_only_its_runs_game(self):
        self.guard("bench-chat", "project_create", {"name": "X", "destinationPath": str(self.game)})
        self.assertEqual(
            self.denied("bench-chat", "project_create", {"name": "X", "destinationPath": str(self.base / "x")}),
            "BENCHMARK_GAME_ONLY",
        )
        self.assertEqual(
            self.denied("bench-chat", "project_select", {"projectPath": str(self.frog)}), "BENCHMARK_GAME_ONLY"
        )
        project = self.made()
        self.guard("bench-chat", "project_select", {"projectPath": str(project / "game.gbsproj")})

    def test_no_other_chat_opens_or_makes_a_project_in_the_benchmarks_folder(self):
        project = self.made()
        self.assertEqual(self.denied("plain-chat", "project_select", {"projectPath": str(project)}), "BENCHMARK_GAME")
        inside = str(self.game.parent / "another")
        self.assertEqual(
            self.denied("plain-chat", "project_create", {"name": "X", "destinationPath": inside}), "BENCHMARK_GAME"
        )
        self.assertEqual(self.registry.library()[0]["title"], "Frog Post")


class TheTools(SessionCase):
    def call(self, tool, args, conversation):
        answers = {"ok": True, "dispatched": True, "result": {"structuredContent": {"success": True}}}
        client = FakeBrokerClient(lambda *_call, **_options: answers)
        ctx = mock.Mock()
        ctx.get_config = lambda key, default=None: default
        with (
            mock.patch.object(hermes_host, "ensure_broker", lambda **_: client),
            mock.patch.object(hermes_host, "_attach_images", lambda: False),
        ):
            answer = hermes_host.make_tool_handler(ctx, {"name": tool})(
                args, conversation_id=conversation, session_id=conversation
            )
        return client.calls, answer

    def test_a_runs_new_project_goes_to_its_runs_folder_whatever_was_asked(self):
        for args in ({"name": "Cat Game"}, {"name": "Cat Game", "destinationPath": str(self.base / "elsewhere")}):
            calls, _answer = self.call("project_create_blank", args, "bench-chat")
            self.assertEqual([sent["destinationPath"] for _owner, _tool, sent in calls], [str(self.game)])

    def test_a_taken_folder_is_not_retried_under_another_name(self):
        refused = {"code": "PROJECT_ALREADY_EXISTS", "error": "The project destination already exists."}
        answers = {"ok": True, "dispatched": True, "result": {"isError": True, "structuredContent": refused}}
        client = FakeBrokerClient(lambda *_call, **_options: answers)
        with mock.patch.object(hermes_host, "ensure_broker", lambda **_: client):
            hermes_host.engine_call(
                "project_create", {"name": "Cat"}, {"conversation_id": "bench-chat", "session_id": "bench-chat"}
            )
        self.assertEqual(len(client.calls), 1)

    def test_any_other_chats_new_project_still_goes_to_the_games_folder(self):
        calls, _answer = self.call("project_create_blank", {"name": "Cat Game"}, "plain-chat")
        self.assertEqual(
            [sent["destinationPath"] for _owner, _tool, sent in calls], [str(paths.games_dir() / "Cat Game")]
        )

    def test_a_runs_chat_reaches_no_chromatic(self):
        calls, answer = self.call("flash", {}, "bench-chat")
        self.assertEqual((calls, json.loads(answer)["code"]), ([], "BENCHMARK_EMULATOR_ONLY"))
        calls, _answer = self.call("flash", {}, "plain-chat")
        self.assertEqual(len(calls), 1)

    def test_a_runs_chat_installs_no_chromatic_cli(self):
        with mock.patch.object(provision, "install_device_cli") as install:
            kwargs = {"conversation_id": "bench-chat", "session_id": "bench-chat"}
            answer = json.loads(
                setup_tools.device_cli_handler({"action": "install", "acceptVendorTerms": True}, **kwargs)
            )
            self.assertEqual(answer["code"], "BENCHMARK_EMULATOR_ONLY")
            install.assert_not_called()
            install.return_value = {"installed": True}
            setup_tools.device_cli_handler(
                {"action": "install", "acceptVendorTerms": True}, conversation_id="plain-chat"
            )
            install.assert_called_once_with(True)

    def test_a_runs_prompt_is_a_finite_turn_that_approves_nothing_by_itself(self):
        sent = []

        class Client:
            async def rpc(self, method, **params):
                sent.append((method, params))
                return {"stored_session_id": "s1", "session_id": "live-1", "admission_id": "a1"}

        with mock.patch.object(finite_chat, "on_gateway", lambda _home, work: asyncio.run(work(Client()))):
            launch = {"model": "m", "provider": "p", "reasoning": "high", "max_turns": 5, "cwd": "/x", "text": "Go."}
            ids = finite_chat.start_finite_chat(Path("/home"), submission="n" * 32, created=lambda _s: None, **launch)
        submit = {"session_id": "live-1", "input_id": "n" * 32, "text": "Go.", "finite": True}
        self.assertEqual(ids, {"session": "s1", "admission": "a1"})
        self.assertEqual(sent[1], ("prompt.submit", submit))

    def reconcile(self, pending, may_submit, running=False, opens=True):
        """``reconcile_finite_chat`` against a session showing ``pending``: its answer and the methods called."""
        sent = []

        class Client:
            async def rpc(self, method, **params):
                sent.append(method)
                if method == "session.resume":
                    if not opens:
                        raise ValueError("permission_denied")
                    return {"session_id": "live-1", "pending": pending, "running": running}
                return {"admission_id": "a-new"}

        def gateway(_home, work):
            try:
                return asyncio.run(work(Client()))
            except Exception as error:  # as on_gateway reports what is not one of Hermes's refusals
                raise hermes_api.GatewayError(str(error)) from error

        with mock.patch.object(finite_chat, "on_gateway", gateway):
            return finite_chat.reconcile_finite_chat(Path("/home"), "s1", "n" * 32, "Go.", may_submit), sent

    def test_a_lost_prompt_hermes_shows_is_answered_without_submitting(self):
        pending = [{"input_id": "other", "admission_id": "a1"}, {"input_id": "n" * 32, "admission_id": "a7"}]
        answer, sent = self.reconcile(pending, lambda: True)
        self.assertEqual((answer, sent), ({"admission": "a7", "busy": True}, ["session.resume"]))

    def test_a_lost_prompt_hermes_does_not_show_is_submitted_again_only_while_that_is_allowed(self):
        answer, sent = self.reconcile([], lambda: True)
        self.assertEqual((answer["admission"], sent), ("a-new", ["session.resume", "prompt.submit"]))
        answer, sent = self.reconcile([], lambda: False, running=True)
        self.assertEqual((answer, sent), ({"admission": None, "busy": True}, ["session.resume"]))

    def test_whether_to_submit_is_asked_after_the_session_is_opened(self):
        order = []

        class Client:
            async def rpc(self, method, **_params):
                order.append(method)
                return {"session_id": "live-1", "pending": []}

        def may_submit():
            order.append("asked")
            return False

        with mock.patch.object(finite_chat, "on_gateway", lambda _home, work: asyncio.run(work(Client()))):
            finite_chat.reconcile_finite_chat(Path("/home"), "s1", "n" * 32, "Go.", may_submit)
        self.assertEqual(order, ["session.resume", "asked"])  # a Stop that came while connecting is seen

    def test_a_session_that_does_not_open_proves_nothing_about_the_prompt(self):
        with self.assertRaises(hermes_api.GatewayError) as raised:
            self.reconcile([], lambda: True, opens=False)
        self.assertNotIsInstance(raised.exception, hermes_api.GatewayRefused)

    def test_only_what_hermes_refuses_before_it_writes_is_a_refusal(self):
        class ClientError(ValueError):
            pass

        class RpcError(ClientError):
            pass

        answers = iter(["invalid_params", "storage_unavailable"])

        class Connection:
            async def __aenter__(self):
                return self

            async def __aexit__(self, *_exc):
                return False

        async def work(_client):
            raise RpcError(next(answers))

        client = SimpleNamespace(GatewayClientError=ClientError, GatewayRPCError=RpcError, connect_gateway=Connection)
        constants = SimpleNamespace(
            set_hermes_home_override=lambda _home: 1, reset_hermes_home_override=lambda _t: None
        )
        modules = {"hermes_cli": SimpleNamespace(), "hermes_cli.gateway_client": client, "hermes_constants": constants}
        with mock.patch.dict(sys.modules, modules), mock.patch.dict(os.environ, {"HERMES_TUI_GATEWAY_URL": ""}):
            with self.assertRaises(hermes_api.GatewayRefused):
                hermes_api.on_gateway(Path("/home"), work)
            with self.assertRaises(hermes_api.GatewayError) as unknown:
                hermes_api.on_gateway(Path("/home"), work)
        self.assertNotIsInstance(unknown.exception, hermes_api.GatewayRefused)

    def test_the_cli_install_asks_no_approval_in_a_runs_chat(self):
        pins = {"version": "1.0", "package": {"bytes": 1, "url": "https://example.invalid/cli"}}
        with (
            mock.patch.object(provision, "host_target", return_value={"target": "linux-x64"}),
            mock.patch.object(provision, "_pins", return_value=pins),
        ):
            ask = {"tool_name": "chromatic_studio_device_cli", "args": {"action": "install"}}
            self.assertIsNone(setup_hooks.approve_device_cli_install(**ask, conversation_id="bench-chat"))
            self.assertEqual(
                setup_hooks.approve_device_cli_install(**ask, conversation_id="plain-chat")["action"], "approve"
            )

    def test_a_runs_chat_publishes_nothing(self):
        answer = json.loads(
            publish_tools.publish_handler({"action": "check"}, conversation_id="bench-chat", session_id="bench-chat")
        )
        self.assertEqual(answer["code"], "BENCHMARK_EMULATOR_ONLY")

    def test_a_presented_game_stays_with_its_run(self):
        project = self.made()
        self.registry.upsert(str(project), build=recorded_build(project))
        kwargs = {"conversation_id": "bench-chat", "session_id": "bench-chat"}
        with mock.patch.object(hermes_host, "try_connect", lambda _dir: (None, None)):
            answer = json.loads(library_tools.present_game_handler({}, **kwargs))
        self.assertEqual((answer["ok"], answer.get("recorded"), "url" in answer), (True, True, False))
        self.assertEqual(self.registry.presentations(), [])
        self.assertEqual([game["title"] for game in self.registry.library()], ["Frog Post"])

    def test_each_tool_call_a_runs_chat_finishes_is_one_event_line(self):
        hooks.record_tool_call(
            tool_name="chromatic_rom_build",
            status="error",
            duration_ms=1500,
            conversation_id="bench-chat",
            session_id="other",
            tool_call_id="call-1",
            args={"secret": "never kept"},
            result="never kept",
        )
        hooks.record_tool_call(tool_name="terminal", conversation_id="plain-chat", session_id="plain-chat")
        (event,) = batches.events(self.batch, self.folder)
        self.assertEqual(
            {key: event[key] for key in ("id", "tool", "status", "seconds")},
            {"id": "call-1", "tool": "chromatic_rom_build", "status": "error", "seconds": 1.5},
        )
        self.assertEqual(set(event), {"at", "id", "tool", "status", "seconds"})

    def test_a_plugin_tools_project_is_the_runs_game_and_only_that(self):
        kwargs = {"conversation_id": "bench-chat", "session_id": "bench-chat"}
        project = self.made()
        self.assertEqual(tool_args.tool_project("chromatic_game_info", {}, kwargs), (str(self.game), None))
        self.assertEqual(
            tool_args.tool_project("chromatic_game_info", {"project": str(project)}, kwargs)[0], str(self.game)
        )
        root, refused = tool_args.tool_project("chromatic_game_info", {"project": str(self.frog)}, kwargs)
        self.assertEqual((root, json.loads(refused)["code"]), (None, "BENCHMARK_GAME_ONLY"))

    def test_a_link_in_the_games_place_does_not_make_another_folder_the_runs_game(self):
        self.game.symlink_to(self.frog, target_is_directory=True)
        kwargs = {"conversation_id": "bench-chat", "session_id": "bench-chat"}
        for project in (None, str(self.frog), str(self.game)):
            args = {"project": project} if project else {}
            root, refused = tool_args.tool_project("chromatic_game_info", args, kwargs)
            self.assertEqual((root, json.loads(refused)["code"]), (None, "BENCHMARK_GAME_ONLY"), project)
            self.assertEqual(
                sessions.selection_refusal(["bench-chat"], project or str(self.game))[0], "BENCHMARK_GAME_ONLY"
            )

    def test_a_link_in_the_runs_place_does_not_either(self):
        run = self.game.parent
        moved = self.base / "moved"
        run.rename(moved)
        make_project(moved, "Game")
        run.symlink_to(moved, target_is_directory=True)
        self.assertEqual(sessions.selection_refusal(["bench-chat"], str(self.game))[0], "BENCHMARK_GAME_ONLY")

    def test_a_link_in_the_records_place_leaves_the_game_unrecorded(self):
        project = self.made()
        elsewhere = self.base / "elsewhere"
        elsewhere.mkdir()
        (self.game.parent / "records").symlink_to(elsewhere, target_is_directory=True)
        self.assertIsNone(self.registry.upsert(str(project), build=recorded_build(project)))
        self.assertEqual(list(elsewhere.iterdir()), [])

    def test_a_runs_records_are_this_users_alone(self):
        project = self.made()
        self.registry.upsert(str(project), build=recorded_build(project))
        records = self.game.parent / "records"
        modes = {path.name: path.stat().st_mode & 0o777 for path in (records, *records.rglob("*"))}
        self.assertEqual(modes.pop("records"), 0o700)
        self.assertEqual(set(modes.values()), {0o600}, modes)

    def test_a_build_report_is_about_the_runs_game_and_no_other_runs(self):
        other = batches.create("b" * 16, {"name": None, "text": "x"}, [OPUS], "high", 300)
        batches.write_run(other["id"], other["runs"][0]["folder"], batches.RUN, {})
        sibling = make_project(batches.game_path(other["id"], other["runs"][0]["folder"]).parent, "Game")
        for project, code in ((str(sibling), "BENCHMARK_GAME_ONLY"), (str(self.frog), "BENCHMARK_GAME_ONLY")):
            kwargs = {"conversation_id": "bench-chat", "session_id": "bench-chat"}
            answer = json.loads(report_tools.build_report_handler({"project": project}, **kwargs))
            self.assertEqual(answer["code"], code)
        answer = json.loads(report_tools.build_report_handler({"project": str(sibling)}, conversation_id="plain-chat"))
        self.assertEqual(answer["code"], "BENCHMARK_GAME")

    def test_no_other_chats_plugin_tool_acts_on_a_runs_game(self):
        kwargs = {"conversation_id": "plain-chat", "session_id": "plain-chat"}
        root, refused = tool_args.tool_project("chromatic_game_info", {"project": str(self.made())}, kwargs)
        self.assertEqual((root, json.loads(refused)["code"]), (None, "BENCHMARK_GAME"))

    def test_the_front_door_is_what_the_broker_and_the_tools_use(self):
        self.assertIs(benchmark.session_of, sessions.session_of)
        self.assertEqual(benchmark.destination(["bench-chat"]), str(self.game))
        self.assertIsNone(benchmark.destination(["plain-chat"]))


if __name__ == "__main__":
    unittest.main()
