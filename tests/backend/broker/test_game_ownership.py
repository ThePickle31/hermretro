"""The broker lets a chat change or run a library game only while it is that game's own conversation.

Run alone: python -m unittest tests.backend.broker.test_game_ownership
"""

import os
import sys
import threading
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.broker.broker import Denied, Lane  # noqa: E402 - the repository root goes on sys.path first
from backend.broker.engine import EngineError  # noqa: E402 - the repository root goes on sys.path first
from backend.broker.lane import canonical_hash  # noqa: E402 - the repository root goes on sys.path first
from backend import setup  # noqa: E402 - the repository root goes on sys.path first
from backend.library import games  # noqa: E402 - the repository root goes on sys.path first
from tests.backend.broker.bare import EngineStub, bare_broker  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home, make_project  # noqa: E402 - the repository root goes on sys.path first

PROFILE = "/profiles/studio"


class Engine(EngineStub):
    """A worker that answers calls, starts and stops."""

    pid, ready_seconds = 0, 0.0

    def __init__(self, root, selects=None):
        super().__init__(root)
        self.closed, self.selects = False, selects
        self.project_path = games.project_file(self.root)

    def call_tool(self, tool, arguments, timeout=None):
        if tool == "project_select":
            if self.selects is not None:
                self.root = self.selects
                self.project_path = games.project_file(self.root)
            else:
                asked = Path(arguments["projectPath"])
                self.project_path = games.project_file(asked) if asked.is_dir() else asked
            self.calls.append((tool, arguments))
            return {
                "structuredContent": {
                    "success": True,
                    "projectRoot": str(self.root),
                    "projectPath": str(self.project_path),
                }
            }
        if tool == "session_status":
            self.calls.append((tool, arguments))
            if self.project_path is None:
                return {"structuredContent": {"selected": False}}
            return {"structuredContent": {"projectRoot": str(self.root), "projectPath": str(self.project_path)}}
        return super().call_tool(tool, arguments, timeout)

    def list_tools(self):
        return [], []

    def alive(self):
        return not self.closed

    def unconfirmed(self):
        return False

    def close(self, grace=None):
        self.closed = True


class Ownership(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base.resolve()  # macOS: /var is a link to /private/var
        self.registry = games.Registry(self.base / "lib")
        self.frog = make_project(self.base, "Frog Post")
        self.frog_id = self.registry.upsert(str(self.frog))["id"]
        self.registry.bind(self.frog_id, "st-frog", PROFILE)
        self.broker = bare_broker(
            games=self.registry,
            tools={"variable_set", "variable_inspect", "project_select"},
            read_only=frozenset({"variable_inspect"}),
            hardware_lock=None,
        )
        self.broker.owner_of = lambda request: (PROFILE, request["conversation"])

    def lane(self, conversation, root=None, engine=None):
        lane = Lane((PROFILE, conversation))
        lane.selected_root = os.path.realpath(root) if root else None
        lane.selected_project_path = str(games.project_file(Path(root))) if root else None
        lane.engine = engine or Engine(root or self.base)
        lane.observer = self.broker.record_game  # as lane_for gives every lane: the library hears of selections
        self.broker.lanes[lane.owner] = lane
        return lane

    def call(self, conversation, tool, arguments=None):
        return self.broker.call({"conversation": conversation, "tool": tool, "arguments": arguments or {}})

    def test_stop_editing_leaves_the_old_chat_unable_to_change_the_game(self):
        lane = self.lane("st-frog", self.frog)
        self.broker.writer_leases[lane.selected_root] = lane.owner
        self.assertTrue(self.call("st-frog", "variable_set", {"name": "x"})["ok"])
        self.registry.unbind(self.frog_id, "st-frog", PROFILE)
        with self.assertRaises(Denied) as refused:
            self.call("st-frog", "variable_set", {"name": "y"})
        self.assertEqual(refused.exception.code, "GAME_CHAT_ONLY")
        self.assertNotIn(lane.selected_root, self.broker.writer_leases, "the old chat lets go of the game")
        self.assertEqual([call[0] for call in lane.engine.calls], ["variable_set"], "the refused write never ran")
        self.call("st-frog", "variable_inspect")  # reading is still fine

    def test_a_restarted_worker_does_not_reopen_a_game_the_chat_no_longer_owns(self):
        lane = self.lane("st-frog", self.frog)
        lane.engine.closed = True  # the worker died
        fresh = Engine(self.frog)
        self.broker.new_engine = lambda _name, _workspace=None: fresh
        self.broker.pinned_hash = canonical_hash([])
        self.registry.unbind(self.frog_id, "st-frog", PROFILE)
        self.broker.ensure_engine(lane)
        self.assertEqual(fresh.calls, [], "nothing was reselected")
        self.assertIsNone(lane.selected_root)
        self.assertIn("no longer selected", lane.pending_notice)

    def test_a_restarted_worker_reopens_the_chats_own_game(self):
        lane = self.lane("st-frog", self.frog)
        lane.engine.closed = True
        fresh = Engine(self.frog)
        self.broker.new_engine = lambda _name, _workspace=None: fresh
        self.broker.pinned_hash = canonical_hash([])
        self.broker.ensure_engine(lane)
        self.assertEqual(fresh.calls[0][0], "project_select")
        self.assertIn("restored", lane.pending_notice)

    def test_a_restarted_worker_refuses_a_saved_descriptor_outside_the_original_root(self):
        lane = self.lane("st-frog", self.frog)
        lane.engine.closed = True
        other = make_project(self.base, "Second")
        lane.selected_project_path = str(games.project_file(other))
        fresh = Engine(self.frog)
        self.broker.new_engine = lambda _name, _workspace=None: fresh
        self.broker.pinned_hash = canonical_hash([])

        with self.assertRaises(Denied) as refused:
            self.broker.ensure_engine(lane)
        self.assertEqual(refused.exception.code, "PROJECT_RESELECT_REQUIRED")
        self.assertEqual(fresh.calls, [])
        self.assertTrue(fresh.closed)
        self.assertEqual(lane.selected_project_path, str(games.project_file(other)))

    def test_a_restarted_worker_is_discarded_if_it_reported_a_different_project(self):
        lane = self.lane("st-frog", self.frog)
        previous = lane.engine
        previous.closed = True
        fresh = Engine(self.frog, selects=make_project(self.base, "Second"))
        self.broker.new_engine = lambda _name, _workspace=None: fresh
        self.broker.pinned_hash = canonical_hash([])

        with self.assertRaises(Denied) as refused:
            self.broker.ensure_engine(lane)
        self.assertEqual(refused.exception.code, "PROJECT_RESELECT_FAILED")
        self.assertTrue(fresh.closed)
        self.assertIs(lane.engine, previous)
        self.assertEqual(lane.selected_project_path, str(games.project_file(self.frog)))

    def test_a_restore_timeout_never_switches_a_retried_build_to_another_descriptor(self):
        lane = self.lane("st-frog", self.frog)
        original = Path(lane.selected_project_path)
        second = self.frog / "second.gbsproj"
        second.write_bytes(original.read_bytes())
        lane.selected_project_path = str(second)
        lane.engine.closed = True
        timed_out, recovered = Engine(self.frog), Engine(self.frog)
        self.broker.tools.add("rom_build")
        self.broker.new_engine = mock.Mock(side_effect=[timed_out, recovered])
        self.broker.pinned_hash = canonical_hash([])

        with mock.patch.object(timed_out, "call_tool", side_effect=EngineError("timeout")) as failed:
            with self.assertRaises(Denied) as refused:
                self.call("st-frog", "rom_build")
        self.assertEqual(refused.exception.code, "PROJECT_RESELECT_FAILED")
        failed.assert_called_once_with("project_select", {"projectPath": str(second)}, timeout=120)
        self.assertTrue(timed_out.closed)
        self.assertEqual(lane.selected_project_path, str(second))

        self.assertTrue(self.call("st-frog", "rom_build")["ok"])
        self.assertEqual(recovered.project_path, second)
        self.assertEqual([tool for tool, _ in recovered.calls], ["project_select", "rom_build"])

    def test_a_missing_descriptor_requires_successful_explicit_reselection(self):
        lane = self.lane("st-frog", self.frog)
        original = lane.selected_project_path
        lane.selected_project_path = str(self.frog / "missing.gbsproj")
        lane.engine.closed = True
        blocked, rejected, recovered = (Engine(self.frog) for _ in range(3))
        self.broker.new_engine = mock.Mock(side_effect=[blocked, rejected, recovered])
        self.broker.pinned_hash = canonical_hash([])

        with self.assertRaises(Denied) as refused:
            self.call("st-frog", "variable_inspect")
        self.assertEqual(refused.exception.code, "PROJECT_RESELECT_REQUIRED")
        self.assertEqual(blocked.calls, [])
        with mock.patch.object(rejected, "call_tool", return_value={"isError": True}):
            self.assertTrue(self.call("st-frog", "project_select", {"projectPath": original})["result"]["isError"])
        self.assertTrue(rejected.closed)
        self.assertTrue(lane.selected_project_path.endswith("missing.gbsproj"))

        self.assertTrue(self.call("st-frog", "project_select", {"projectPath": Path(original).name})["ok"])
        self.assertEqual(lane.selected_project_path, original)
        self.assertTrue(self.call("st-frog", "variable_inspect")["ok"])

    def test_unconfirmed_bound_selection_is_discarded_before_a_read(self):
        lane = self.lane("st-frog")
        previous = lane.engine
        previous.closed = True
        wrong = Engine(self.frog, selects=make_project(self.base, "Second"))
        self.broker.new_engine = lambda _name, _workspace=None: wrong
        self.broker.pinned_hash = canonical_hash([])

        with self.assertRaises(Denied) as refused:
            self.call("st-frog", "variable_inspect")
        self.assertEqual(refused.exception.code, "PROJECT_RESELECT_FAILED")
        self.assertTrue(wrong.closed)
        self.assertIs(lane.engine, previous)
        self.assertEqual([tool for tool, _ in wrong.calls], ["project_select"])

    def test_unavailable_project_keeps_status_and_toolchain_diagnostics_available(self):
        lane = self.lane("st-frog", self.frog)
        missing = str(self.frog / "missing.gbsproj")
        lane.selected_project_path = missing
        lane.engine.closed = True
        blocked, diagnostic, still_missing = (Engine(self.frog) for _ in range(3))
        diagnostic.project_path = None
        self.broker.tools.update({"session_status", "toolchain_doctor", "toolchain_prepare"})
        self.broker.read_only |= {"session_status", "toolchain_doctor"}
        self.broker.install_worker_left = lambda: False
        self.broker.prepare_lock = threading.Lock()
        self.broker.new_engine = mock.Mock(side_effect=[blocked, diagnostic, still_missing])
        self.broker.pinned_hash = canonical_hash([])

        with self.assertRaises(Denied) as refused:
            self.call("st-frog", "variable_inspect")
        self.assertEqual(refused.exception.code, "PROJECT_RESELECT_REQUIRED")
        status = self.call("st-frog", "session_status")["result"]["structuredContent"]
        self.assertFalse(status["selected"])
        self.assertTrue(self.call("st-frog", "toolchain_doctor")["ok"])
        with mock.patch.object(setup, "seed_toolchain_cache", return_value={}):
            self.assertTrue(self.call("st-frog", "toolchain_prepare")["ok"])
        self.assertEqual(
            [tool for tool, _ in diagnostic.calls], ["session_status", "toolchain_doctor", "toolchain_prepare"]
        )
        self.assertEqual(lane.selected_project_path, missing)

        with self.assertRaises(Denied) as refused:
            self.call("st-frog", "variable_inspect")
        self.assertEqual(refused.exception.code, "PROJECT_RESELECT_REQUIRED")
        self.assertTrue(diagnostic.closed)
        self.assertEqual(still_missing.calls, [])

    def test_explicit_recovery_discards_a_mismatched_receipt_before_recording_it(self):
        lane = self.lane("st-frog", self.frog)
        previous = lane.selected_project_path
        lane.engine.closed = True
        lane.observer = mock.Mock()
        wrong = Engine(self.frog, selects=make_project(self.base, "Other"))
        self.broker.new_engine = lambda _name, _workspace=None: wrong
        self.broker.pinned_hash = canonical_hash([])

        with self.assertRaises(Denied) as refused:
            self.call("st-frog", "project_select", {"projectPath": str(self.frog)})
        self.assertEqual(refused.exception.code, "PROJECT_RESELECT_FAILED")
        self.assertTrue(wrong.closed)
        self.assertEqual(wrong.calls, [("project_select", {"projectPath": previous})])
        self.assertEqual(lane.selected_project_path, previous)
        lane.observer.assert_not_called()

    def test_a_live_relative_selection_sends_the_authorized_canonical_descriptor(self):
        lane = self.lane("st-frog", self.frog)
        canonical = Path(lane.selected_project_path)
        alias = self.frog / "alias.gbsproj"
        alias.symlink_to(canonical.name)

        self.assertTrue(self.call("st-frog", "project_select", {"projectPath": alias.name})["ok"])
        self.assertEqual(lane.engine.calls, [("project_select", {"projectPath": str(canonical)})])
        self.assertEqual(lane.selected_project_path, str(canonical))

    def test_status_holds_the_selection_lock_while_reading_the_project(self):
        lane = self.lane("st-frog", self.frog)
        self.broker.tools.add("session_status")
        self.broker.read_only |= {"session_status"}
        original = lane.engine.call_tool

        def can_select():
            if not lane.start_lock.acquire(blocking=False):
                return False
            lane.start_lock.release()
            return True

        with ThreadPoolExecutor(max_workers=1) as executor:

            def status(tool, arguments, timeout=None):
                self.assertFalse(executor.submit(can_select).result(timeout=5))
                return original(tool, arguments, timeout)

            with mock.patch.object(lane.engine, "call_tool", side_effect=status):
                self.assertTrue(self.call("st-frog", "session_status")["ok"])

    def test_diagnostics_run_concurrently_without_replacing_the_pending_worker_or_restarting_setup(self):
        lane = self.lane("st-frog", self.frog)
        lane.selection_pending = True
        engine = lane.engine
        engine.project_path = None
        self.broker.tools.update({"session_status", "toolchain_prepare"})
        self.broker.read_only |= {"session_status"}
        self.broker.install_worker_left = lambda: False
        self.broker.prepare_lock = threading.Lock()
        preparing, finish = threading.Event(), threading.Event()
        original = engine.call_tool

        def dispatch(tool, arguments, timeout=None):
            if tool == "toolchain_prepare":
                preparing.set()
                self.assertTrue(finish.wait(5), "setup must not hold the diagnostic lane lock")
            return original(tool, arguments, timeout)

        with (
            mock.patch.object(setup, "seed_toolchain_cache", return_value={}),
            mock.patch.object(engine, "call_tool", side_effect=dispatch),
            ThreadPoolExecutor(max_workers=1) as executor,
        ):
            setup_call = executor.submit(self.call, "st-frog", "toolchain_prepare")
            try:
                self.assertTrue(preparing.wait(5))
                status = self.call("st-frog", "session_status")["result"]["structuredContent"]
                self.assertFalse(status["selected"])
                with self.assertRaises(Denied) as duplicate:
                    self.call("st-frog", "toolchain_prepare")
                self.assertEqual(duplicate.exception.code, "OPERATION_IN_PROGRESS")
                with self.assertRaises(Denied) as busy:
                    self.call("st-frog", "variable_inspect")
                self.assertEqual(busy.exception.code, "BUSY")
                self.assertFalse(engine.closed)
            finally:
                finish.set()
            self.assertTrue(setup_call.result(timeout=5)["ok"])
        self.assertEqual([tool for tool, _ in engine.calls].count("toolchain_prepare"), 1)
        self.assertEqual(lane.diagnostics_inflight, 0)

    def test_a_chat_that_lost_the_race_to_claim_a_project_has_it_closed_again(self):
        loose = make_project(self.base / "elsewhere", "Loose")
        # Another chat brought the same project into the library a moment earlier, so it is that chat's game.
        claimed = self.registry.upsert(str(loose), claim=(PROFILE, "first", ()))
        self.assertEqual(claimed["session"]["storedId"], "first")
        lane = self.lane("second", engine=Engine(self.base, selects=loose))
        self.broker.guard_selection = lambda *_args: None  # it passed the guard before the other chat claimed it
        with self.assertRaises(Denied) as refused:
            self.call("second", "project_select", {"projectPath": str(loose)})
        self.assertEqual(refused.exception.code, "GAME_CHAT_ONLY")
        self.assertIsNone(lane.selected_root)
        self.assertTrue(lane.engine.closed, "its worker, which had the project open, is replaced")

    def test_a_chat_that_brings_a_project_in_owns_it_at_once(self):
        loose = make_project(self.base / "elsewhere", "Loose")
        lane = self.lane("plain", engine=Engine(self.base, selects=loose))
        answer = self.call("plain", "project_select", {"projectPath": str(loose)})
        self.assertTrue(answer["ok"])
        self.assertEqual(lane.selected_root, os.path.realpath(loose))
        self.assertEqual(self.registry.binding_for(PROFILE, ["plain"])[0], "game")

    def test_a_path_argument_into_a_game_inside_this_one_is_refused(self):
        inner = make_project(self.frog, "Inner")
        inner_id = self.registry.upsert(str(inner))["id"]
        self.registry.bind(inner_id, "st-inner", PROFILE)
        self.lane("st-frog", self.frog)
        name = inner.name
        for key, value in (
            ("assetPath", f"{name}/assets/backgrounds/x.png"),
            ("outputPath", str(inner / "build" / "probe.gb")),
            ("recordingPath", f"artifacts/../{name}/run.json"),
        ):
            with self.subTest(key=key), self.assertRaises(Denied) as refused:
                self.call("st-frog", "variable_set", {key: value})
            self.assertEqual(refused.exception.code, "INSIDE_ANOTHER_GAME")
            self.assertIn("Inner", str(refused.exception))
        self.assertTrue(self.call("st-frog", "variable_set", {"assetPath": "assets/backgrounds/x.png"})["ok"])

    def test_selection_paths_collapse_dot_dot_before_links_as_the_engine_does(self):
        # <base>/hop -> <frog>/deep: "<base>/hop/../Loose" is <base>/Loose to the engine, not <frog>/Loose.
        (self.frog / "deep").mkdir()
        (self.base / "hop").symlink_to(self.frog / "deep", target_is_directory=True)
        target = self.broker._selection_target(
            Lane((PROFILE, "x")), "project_select", {"projectPath": f"{self.base}/hop/../Loose"}
        )
        self.assertEqual(target, str(self.base / "Loose"))
        # The other way round: by spelling it lands in the game, so it is refused even though the links lead out.
        (self.base / "out").mkdir()
        (self.frog / "away").symlink_to(self.base / "out", target_is_directory=True)
        with self.assertRaises(Denied) as refused:
            self.broker.guard_selection(
                (PROFILE, "x"), Lane((PROFILE, "x")), "project_select", {"projectPath": f"{self.frog}/away/../sub"}
            )
        self.assertEqual(refused.exception.code, "GAME_CHAT_ONLY")


if __name__ == "__main__":
    unittest.main()
