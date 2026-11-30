"""Races and failure paths an independent review found: each test fails on the code before the fix."""

import sys
import threading
import time
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from tests.backend.broker.bare import bare_broker  # noqa: E402 - the repository root goes on sys.path first
from backend.broker.broker import Denied, Lane  # noqa: E402 - the repository root goes on sys.path first
from backend.broker.engine import EngineError  # noqa: E402 - the repository root goes on sys.path first
from backend.broker.lane import canonical_hash  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home  # noqa: E402 - the repository root goes on sys.path first


class FakeEngine:
    def __init__(self):
        self.closed = False
        self.status = dict(
            emulatorActive=False, webPreviewActive=False, deviceCaptureActive=False, deviceOperationActive=False
        )

    def alive(self):
        return not self.closed

    def close(self, grace=None):
        self.closed = True

    def unconfirmed(self):
        return False

    def call_tool(self, tool, arguments, timeout=None, *, meta=None):
        if tool == "web_preview_close":
            return {"structuredContent": {"idleClosed": meta == {"hermretro/idle-only": True}}}
        if tool == "project_select":
            descriptor = Path(arguments["projectPath"])
            return {"structuredContent": {"projectRoot": str(descriptor.parent), "projectPath": str(descriptor)}}
        return {"structuredContent": self.status}


def guards_broker():
    return bare_broker(writer_handoff_idle=45, lane_idle=1800)


def lane(broker, name, root="/games/one"):
    made = Lane(("profile", name))
    made.selected_root = root
    broker.lanes[made.owner] = made
    return made


class WriterLease(unittest.TestCase):
    def test_a_quiet_holder_that_starts_writing_keeps_the_lease(self):
        broker = guards_broker()
        a, b = lane(broker, "a"), lane(broker, "b")
        broker.acquire_writer(a)
        a.last_write = time.monotonic() - 600  # quiet for ten minutes, nothing in flight
        broker.acquire_writer(a)  # A begins a write; the in-flight count is not raised yet
        with self.assertRaises(Denied) as refused:
            broker.acquire_writer(b)  # B arrives in that gap
        self.assertEqual(refused.exception.code, "PROJECT_WRITER_BUSY")
        self.assertEqual(broker.writer_leases["/games/one"], a.owner)

    def test_a_holder_that_really_is_quiet_still_hands_over(self):
        broker = guards_broker()
        a, b = lane(broker, "a"), lane(broker, "b")
        broker.acquire_writer(a)
        a.last_write = time.monotonic() - 600
        broker.acquire_writer(b)
        self.assertEqual(broker.writer_leases["/games/one"], b.owner)
        with self.assertRaises(Denied):
            broker.acquire_writer(a)  # and B is now protected the same way


class IdleClose(unittest.TestCase):
    def test_an_idle_worker_is_closed_and_its_lease_released(self):
        broker = guards_broker()
        a = lane(broker, "a")
        a.engine, a.last_used = FakeEngine(), time.monotonic() - 3600
        broker.acquire_writer(a)
        self.assertTrue(broker.close_lane_if_idle(a))
        self.assertTrue(a.engine.closed)
        self.assertNotIn("/games/one", broker.writer_leases)

    def test_a_call_that_arrived_first_keeps_its_worker(self):
        broker = guards_broker()
        a = lane(broker, "a")
        a.engine, a.last_used = FakeEngine(), time.monotonic() - 3600
        a.last_used = time.monotonic()  # what a call does before it fetches the engine
        self.assertFalse(broker.close_lane_if_idle(a))
        self.assertFalse(a.engine.closed)

    def test_work_in_flight_or_a_live_player_is_never_closed(self):
        broker = guards_broker()
        for inflight in (0, 1):
            a = lane(broker, str(inflight))
            a.engine, a.last_used = FakeEngine(), time.monotonic() - 3600
            a.inflight = inflight
            a.engine.status["webPreviewActive"] = not inflight
            self.assertFalse(broker.close_lane_if_idle(a))
            self.assertFalse(a.engine.closed)

    def test_an_unused_engine_preview_is_closed_after_its_own_idle_period(self):
        # The user plays in the Studio's own player; an abandoned engine preview would otherwise pin the
        # worker and the project's recording lock forever, blocking every other chat's emulator.
        broker = guards_broker()
        a = lane(broker, "a")
        a.engine, a.preview_url = FakeEngine(), "http://127.0.0.1:1/x/"
        a.engine.status["webPreviewActive"] = True
        a.last_used = time.monotonic() - broker.preview_idle - 1
        self.assertTrue(broker.close_lane_if_idle(a))
        self.assertTrue(a.engine.closed)
        self.assertIsNone(a.preview_url)

    def test_unknown_or_active_engine_status_protects_even_an_expired_worker(self):
        broker = guards_broker()
        a = lane(broker, "a")
        a.engine, a.last_used = FakeEngine(), time.monotonic() - 9000
        inactive = a.engine.status.copy()
        for status in (
            {},
            {**inactive, "emulatorActive": True},
            {**inactive, "deviceCaptureActive": True},
            {**inactive, "deviceOperationActive": True},
            {**inactive, "webPreviewActive": None},
        ):
            with self.subTest(status=status):
                a.engine.status = status
                self.assertFalse(broker.close_lane_if_idle(a))
        with mock.patch.object(a.engine, "call_tool", side_effect=EngineError("timeout")):
            self.assertFalse(broker.close_lane_if_idle(a))
        with (
            mock.patch.object(a.engine, "unconfirmed", return_value=True),
            mock.patch.object(a.engine, "call_tool") as probe,
        ):
            self.assertFalse(broker.close_lane_if_idle(a))
            probe.assert_not_called()

    def test_an_expired_preview_that_refuses_idle_close_keeps_its_worker(self):
        broker = guards_broker()
        a = lane(broker, "a")
        a.engine, a.last_used = FakeEngine(), time.monotonic() - 9000
        a.engine.status["webPreviewActive"] = True
        with mock.patch.object(
            a.engine,
            "call_tool",
            side_effect=[{"structuredContent": a.engine.status}, {"structuredContent": {"idleClosed": False}}],
        ):
            self.assertFalse(broker.close_lane_if_idle(a))
        self.assertFalse(a.engine.closed)

    def test_a_call_reserving_the_lane_during_a_probe_wins(self):
        broker = guards_broker()
        a = lane(broker, "a")
        a.engine, a.last_used = FakeEngine(), time.monotonic() - 3600
        broker.tools = broker.read_only = {"project_inspect"}
        request = {"owner": {"profile": "profile", "conversation_id": "a"}, "tool": "project_inspect"}
        probing, reserved = threading.Event(), threading.Event()
        result = []

        def probe(*args, **kwargs):
            probing.set()
            self.assertTrue(reserved.wait(5))
            return {"structuredContent": a.engine.status}

        def dispatch(*args):
            reserved.set()
            self.assertEqual(broker.ensure_engine(a), a.engine)
            return {"ok": True}

        with (
            mock.patch.object(a.engine, "call_tool", side_effect=probe),
            mock.patch.object(broker, "_call_reserved", side_effect=dispatch),
        ):
            thread = threading.Thread(target=lambda: result.append(broker.close_lane_if_idle(a)))
            thread.start()
            self.assertTrue(probing.wait(5))
            self.assertTrue(broker.call(request)["ok"])
            thread.join(5)
        self.assertEqual(result, [False])
        self.assertFalse(a.engine.closed)
        self.assertEqual(a.inflight, 0)

    def test_pressure_evicts_oldest_confirmed_idle_above_four_resident_workers(self):
        broker = guards_broker()
        broker.connections = 1
        now = time.monotonic()
        workers = [lane(broker, str(index)) for index in range(7)]
        for index, made in enumerate(workers):
            made.engine, made.last_used = FakeEngine(), now - 100 + index
        workers[0].engine.status["emulatorActive"] = True
        workers[1].recording_until = now + 100
        workers[2].engine.status["webPreviewActive"] = True
        workers[6].last_used = now
        broker.housekeeping()
        self.assertEqual([lane.owner[1] for lane in workers if lane.engine.closed], ["3", "4", "5"])

    def test_a_delegated_read_reopens_the_exact_parent_project_after_worker_eviction(self):
        broker = guards_broker()
        broker.lane_idle, broker.broker_idle, broker.connections = 300, 600, 0
        broker.last_activity = time.monotonic() - 900
        broker.install_busy = lambda: False
        broker.tools = broker.read_only = {"session_status"}
        root = isolated_home(self).base.resolve()  # macOS has a link from /var to /private/var
        descriptor = root / "second.gbsproj"
        descriptor.touch()
        parent = lane(broker, "parent", str(root))
        parent.engine, parent.last_used = FakeEngine(), broker.last_activity
        parent.selected_project_path = str(descriptor)

        broker.housekeeping()
        self.assertTrue(parent.engine.closed)
        self.assertFalse(broker.stopping.is_set())

        replacement = FakeEngine()
        replacement.pid, replacement.ready_seconds = 1, 0
        replacement.list_tools = lambda: ([], [])
        broker.pinned_hash = canonical_hash([])
        broker.new_engine = lambda *args: replacement
        broker.ownership_refusal = mock.Mock(return_value=None)
        broker._call_reserved = lambda lane, *_args: broker.ensure_engine(lane).call_tool("session_status", {})
        request = {
            "owner": {"profile": "profile", "conversation_id": "parent"},
            "tool": "session_status",
            "origin": {"delegated": True, "task_id": "child"},
        }
        with mock.patch.object(replacement, "call_tool", wraps=replacement.call_tool) as call:
            self.assertEqual(broker.call(request), {"structuredContent": replacement.status})
        self.assertEqual(
            call.call_args_list,
            [
                mock.call("project_select", {"projectPath": parent.selected_project_path}, timeout=120),
                mock.call("session_status", {}),
            ],
        )
        broker.ownership_refusal.assert_called_once_with(parent)

    def test_a_build_also_reserves_its_worker_during_the_automatic_preview_refresh(self):
        broker = guards_broker()
        a = lane(broker, "a", root=None)
        a.engine = FakeEngine()
        a.engine.pid = 1
        broker.tools, broker.read_only = {"rom_build"}, set()
        broker.rom_only_root = lambda lane: None
        broker.select_bound_game = broker.guard_installed = broker.guard_ownership = mock.Mock()
        request = {
            "owner": {"profile": "profile", "conversation_id": "a"},
            "tool": "rom_build",
            "policy": {"live_player": True},
        }

        def refresh(lane, engine):
            lane.last_used = time.monotonic() - 9000
            self.assertFalse(broker.close_lane_if_idle(lane))
            with self.assertRaises(Denied) as refused:
                broker.control({**request, "op": "close_lane"})
            self.assertEqual(refused.exception.code, "BUSY")
            return {"ready": True}

        broker.refresh_player = refresh
        self.assertTrue(broker.call(request)["player"]["ready"])
        self.assertEqual(a.inflight, 0)
        self.assertFalse(a.engine.closed)


class Selection(unittest.TestCase):
    def test_the_selected_root_can_be_taken_from_the_select_result(self):
        broker = guards_broker()
        a = lane(broker, "a", root=None)
        broker._apply_selection(a, {"projectRoot": "/games/two", "projectPath": "/games/two/project.gbsproj"})
        self.assertEqual(a.selected_root, "/games/two")
        self.assertEqual(broker.writer_leases["/games/two"], a.owner)

    def test_creating_a_project_without_selecting_it_does_not_change_the_selection(self):
        from backend.broker.broker import selects_project

        self.assertTrue(selects_project("project_select", {"projectPath": "/games/two"}))
        self.assertTrue(selects_project("project_create_blank", {"select": True}))
        self.assertFalse(selects_project("project_create", {}))  # select defaults to false
        self.assertFalse(selects_project("project_create_blank", {"select": False}))
        self.assertFalse(selects_project("rom_build", {"select": True}))


class ScriptedEngine:
    """Answers web_preview / web_preview_close from a script, and records what was called."""

    def __init__(self, *answers):
        self.answers, self.calls = list(answers), []

    def call_tool(self, tool, arguments, timeout=None):
        self.calls.append(tool)
        return self.answers.pop(0)


def opened(url):
    return {"content": [], "structuredContent": {"success": True, "url": url}}


FAILED = {
    "content": [],
    "structuredContent": {"success": False, "error": "Browser recording close acknowledgement is UNKNOWN."},
}
CLOSED = {"content": [], "structuredContent": {"success": True}}


class LivePlayer(unittest.TestCase):
    """The preview a real session got stuck in: the engine could not replace a running preview, kept
    the old one bound to the previous build, and the player then refused to install to the device."""

    def test_a_preview_that_cannot_be_replaced_is_closed_and_opened_fresh(self):
        broker = guards_broker()
        a = lane(broker, "a")
        a.preview_url = "http://127.0.0.1:1/old/"
        engine = ScriptedEngine(FAILED, CLOSED, opened("http://127.0.0.1:2/new/"))
        player = broker.refresh_player(a, engine)
        self.assertEqual(engine.calls, ["web_preview", "web_preview_close", "web_preview"])
        self.assertEqual((player["ready"], player["url"], player["moved"]), (True, "http://127.0.0.1:2/new/", True))
        self.assertEqual(a.preview_url, "http://127.0.0.1:2/new/")

    def test_if_it_cannot_be_closed_either_the_player_is_reported_stale(self):
        broker = guards_broker()
        a = lane(broker, "a")
        a.preview_url = "http://127.0.0.1:1/old/"
        engine = ScriptedEngine(FAILED, FAILED)
        player = broker.refresh_player(a, engine)
        self.assertEqual((player["ready"], player["stale"]), (False, True))
        self.assertIn("UNKNOWN", player["error"])
        self.assertEqual(engine.calls, ["web_preview", "web_preview_close"])

    def test_an_ordinary_refresh_keeps_its_address_and_closes_nothing(self):
        broker = guards_broker()
        a = lane(broker, "a")
        a.preview_url = "http://127.0.0.1:1/same/"
        engine = ScriptedEngine(opened("http://127.0.0.1:1/same/"))
        player = broker.refresh_player(a, engine)
        self.assertEqual((player["ready"], player["moved"], player["first"]), (True, False, False))
        self.assertEqual(engine.calls, ["web_preview"])

    def test_a_copy_that_plays_another_rom_is_not_reported_ready(self):
        from tests.support import isolated_home, make_project

        root = make_project(isolated_home(self).base, "Other Rom")
        broker = guards_broker()
        a = lane(broker, "a", root=str(root))
        self.assertTrue(broker.refresh_player(a, ScriptedEngine(opened("http://127.0.0.1:1/x/")))["ready"])
        (root / "build" / "game.gbc").write_bytes(b"\7" * 512)  # the web copy still plays the earlier bytes
        player = broker.refresh_player(a, ScriptedEngine(opened("http://127.0.0.1:1/x/")))
        self.assertEqual(
            (player["ready"], player["error"]),
            (False, "The playable copy was made, but it does not play this build's ROM."),
        )

    def test_a_first_preview_that_fails_leaves_nothing_stale(self):
        broker = guards_broker()
        a = lane(broker, "a")
        player = broker.refresh_player(a, ScriptedEngine(FAILED))
        self.assertEqual((player["ready"], player["stale"]), (False, False))


if __name__ == "__main__":
    unittest.main()


class ActivityFrame(unittest.TestCase):
    def remember(self, made, frame, data):
        result = {
            "structuredContent": {"frame": frame},
            "content": [{"type": "image", "mimeType": "image/png", "data": data}],
        }
        made.remember("emulator_step", "tool", result, 0.1)

    def test_an_image_too_large_to_keep_moves_the_frame_on_without_a_picture(self):
        made = Lane(("profile", "chat"))
        self.remember(made, 10, "small")
        self.remember(made, 20, "x" * 400_000)  # a scaled contact sheet
        self.assertEqual((made.last_frame["frame"], made.last_frame["data"]), (20, None))
