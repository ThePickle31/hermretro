"""The Games page's Install on Chromatic in the broker (backend/broker/page_flash.py, flash_receipts.py): the device
lock, the single-use confirmation, the game read again, holds both ways, its end, a broker that stopped, Check, and
the flash receipts. A fake engine plays the device (page_device.py): no device, no vendor CLI.

Run alone: python -m unittest tests.backend.broker.test_page_flash
"""

import sys
import threading
import time
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.broker import page_flash  # noqa: E402 - the repository root goes on sys.path first
from backend.broker.lane import Denied, Lane  # noqa: E402
from backend.hermes import host as hermes_host  # noqa: E402
from backend.library import device_records, layout  # noqa: E402
from tests.backend.broker.bare import bare_broker  # noqa: E402
from tests.backend.broker.page_device import FakeDevice, now_iso  # noqa: E402
from tests.support import isolated_home, make_installed_game, make_rom  # noqa: E402

PROFILE = "/profiles/hermretro/plugin-data/hermretro"
REAL_MONOTONIC = time.monotonic


class PageFlashCase(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.enterContext(mock.patch.object(page_flash, "POLL_EVERY", 0.01))
        self.game, self.root = make_installed_game(self.home)
        self.identity = layout.game_identity(self.root)
        self.devices = [FakeDevice()]
        self.broker = self.make_broker()

    def make_broker(self):
        broker = bare_broker(
            games=hermes_host._registry(),
            hardware_lock=threading.Lock(),
            prepare_lock=threading.Lock(),
            install={"state": "idle"},
            install_lock=threading.Lock(),
            install_engine=None,
            last_activity=0.0,
        )
        broker.page_flash_init(self.home.base / "device")
        broker.new_engine = lambda _name, workspace=None: self.devices.pop(0) if self.devices else FakeDevice()
        return broker

    def act(self, action, **fields):
        return self.broker.page_flash({"action": action, **fields})

    def opened(self, **fields):
        answer = self.act(
            "devices", game=self.game, root=str(self.root), profile=PROFILE, hardware_enabled=True, **fields
        )
        self.assertTrue(answer["ok"], answer)
        return answer

    def confirmed(self):
        session = self.opened()["session"]
        answer = self.act("confirm", session=session, choice="1", profile=PROFILE)
        self.assertTrue(answer["ok"], answer)
        return session, answer

    def flash(self, session, confirm, hardware_enabled=True):
        return self.act("flash", session=session, confirm=confirm, profile=PROFILE, hardware_enabled=hardware_enabled)

    def settled(self, seconds=5.0):
        deadline = time.monotonic() + seconds
        while self.broker.page_session is not None and time.monotonic() < deadline:
            time.sleep(0.01)
        self.assertIsNone(self.broker.page_session, "the flash did not end")
        return device_records.page_record(self.broker.device_dir, self.identity)

    def refused(self, code, call):
        with self.assertRaises(Denied) as refused:
            call()
        self.assertEqual(refused.exception.code, code, str(refused.exception))


class Flow(PageFlashCase):
    def test_one_device_and_the_dialogs_facts(self):
        found = self.opened()
        self.assertEqual(found["devices"], [{"choice": "1", "player": 1, "location": "1-2.3"}])
        self.assertNotIn("token", str(found))  # device tokens stay in the broker
        session, confirm = self.confirmed()
        rom = (self.root / "build" / "game.gbc").read_bytes()
        self.assertEqual(confirm["sizeBytes"], len(rom))
        self.assertEqual(confirm["version"], layout.game_version(self.root))
        self.assertIsNone(confirm["lastFlashed"])
        self.assertEqual(len(confirm["confirm"]), 43)

    def test_a_flash_runs_to_its_end_and_leaves_a_receipt(self):
        session, confirm = self.confirmed()
        engine = self.broker.page_engine
        answer = self.flash(session, confirm["confirm"])
        self.assertTrue(answer["ok"], answer)
        self.assertEqual(answer["record"]["phase"], "admitted")
        sent = engine.flash_request
        self.assertEqual(sent["romPath"], "build/game.gbc")
        self.assertTrue(sent["confirm"])
        self.assertTrue(sent["requestId"].startswith("hermretro-page-"))
        record = self.settled()
        self.assertEqual((record["phase"], record["outcome"]), ("settled", "succeeded"))
        self.assertFalse(self.broker.hardware_lock.locked())
        self.assertEqual(self.broker.flashing_roots, set())
        self.assertTrue(engine.closed)
        receipt = device_records.last_flashed(self.broker.device_dir, self.identity)
        self.assertEqual(receipt["gameVersion"], layout.game_version(self.root))
        self.assertEqual(receipt["device"]["player"], 1)
        self.devices = [FakeDevice()]
        _session, again = self.confirmed()
        self.assertEqual(again["lastFlashed"]["romSha256"], sent["expectedSha256"])

    def test_a_failed_flash_says_so(self):
        self.devices = [FakeDevice(flash_states=("running", "failed"))]
        session, confirm = self.confirmed()
        self.flash(session, confirm["confirm"])
        record = self.settled()
        self.assertEqual(record["outcome"], "failed")
        self.assertIn("program_failed", record["error"])
        self.assertIsNone(device_records.last_flashed(self.broker.device_dir, self.identity))

    def test_an_unresolved_flash_from_a_live_worker_is_unknown_and_frees_the_game(self):
        device = FakeDevice(flash_states=("running", "unresolved"))
        self.devices = [device]
        session, confirm = self.confirmed()
        self.flash(session, confirm["confirm"])
        record = self.settled()
        self.assertEqual(record["outcome"], "unknown")
        self.assertEqual(self.broker.flashing_roots, set())
        self.assertFalse(self.broker.hardware_lock.locked())
        self.broker._take_hold(str(self.root))  # an unknown flash blocks no change of the game

    def test_a_worker_that_exits_first_is_unknown(self):
        device = FakeDevice(flash_states=("running",))
        self.devices = [device]
        session, confirm = self.confirmed()
        self.flash(session, confirm["confirm"])
        device.living = False
        self.assertEqual(self.settled()["outcome"], "unknown")

    def test_a_refused_admission_is_refused(self):
        device = FakeDevice()
        device.admission = {"error": {"code": "CHROMATIC_BUSY", "message": "busy"}, "operationStarted": False}
        self.devices = [device]
        session, confirm = self.confirmed()
        answer = self.flash(session, confirm["confirm"])
        self.assertEqual(answer["code"], "CHROMATIC_BUSY")
        self.assertEqual(self.settled()["outcome"], "refused")

    def test_no_device(self):
        self.devices = [FakeDevice(devices=())]
        answer = self.act("devices", game=self.game, root=str(self.root), profile=PROFILE, hardware_enabled=True)
        self.assertEqual(answer["code"], "NO_DEVICE")
        self.assertIsNone(self.broker.page_session)
        self.assertFalse(self.broker.hardware_lock.locked())

    def test_hardware_off_is_refused_at_each_step(self):
        self.refused(
            "HARDWARE_DISABLED",
            lambda: self.act("devices", game=self.game, root=str(self.root), profile=PROFILE, hardware_enabled=False),
        )
        session, confirm = self.confirmed()
        self.refused("HARDWARE_DISABLED", lambda: self.flash(session, confirm["confirm"], hardware_enabled=False))


class Confirmation(PageFlashCase):
    def test_another_profile_or_session_has_no_use_for_it(self):
        session, confirm = self.confirmed()
        self.refused(
            "CONFIRM_INVALID",
            lambda: self.act(
                "flash", session=session, confirm=confirm["confirm"], profile="/other", hardware_enabled=True
            ),
        )
        self.refused("CONFIRM_INVALID", lambda: self.flash("another-session", confirm["confirm"]))
        self.refused("CONFIRM_INVALID", lambda: self.flash(session, "not-it"))

    def test_it_works_once(self):
        session, confirm = self.confirmed()
        self.assertTrue(self.flash(session, confirm["confirm"])["ok"])
        self.refused("CONFIRM_INVALID", lambda: self.flash(session, confirm["confirm"]))
        self.settled()

    def test_two_racing_flashes_write_once(self):
        session, confirm = self.confirmed()
        answers, errors = [], []

        def press():
            try:
                answers.append(self.flash(session, confirm["confirm"]))
            except Denied as denial:
                errors.append(denial.code)

        threads = [threading.Thread(target=press) for _ in range(2)]
        for thread in threads:
            thread.start()
        for thread in threads:
            thread.join()
        self.assertEqual((len(answers), errors), (1, ["CONFIRM_INVALID"]))
        self.settled()

    def test_it_expires(self):
        session, confirm = self.confirmed()
        with mock.patch.object(page_flash.time, "monotonic", lambda: REAL_MONOTONIC() + page_flash.CONFIRM_SECONDS + 1):
            self.refused("CONFIRM_INVALID", lambda: self.flash(session, confirm["confirm"]))

    def test_an_update_that_shipped_the_same_bytes_is_stale(self):
        session, confirm = self.confirmed()
        card = (self.root / "game.json").read_text()
        (self.root / "game.json").write_text(card.replace('"gameVersion": "0.1.0"', '"gameVersion": "0.1.1"'))
        self.refused("CONFIRM_STALE", lambda: self.flash(session, confirm["confirm"]))
        self.assertIsNone(self.broker.page_session)

    def test_a_keep_both_that_put_another_game_at_the_same_path_is_stale(self):
        session, confirm = self.confirmed()
        layout.write_state(self.root, layout.IDENTITY_FILE, {"id": "cd" * 16})
        self.refused("CONFIRM_STALE", lambda: self.flash(session, confirm["confirm"]))

    def test_a_rom_changed_since_is_refused(self):
        session, confirm = self.confirmed()
        (self.root / "build" / "game.gbc").write_bytes(make_rom(fill=9))
        self.refused("ROM_CHANGED", lambda: self.flash(session, confirm["confirm"]))


class Locks(PageFlashCase):
    def test_one_device_operation_at_a_time(self):
        with self.broker.hardware_lock:  # a chat's hardware call
            self.refused(
                "OPERATION_IN_PROGRESS",
                lambda: self.act(
                    "devices", game=self.game, root=str(self.root), profile=PROFILE, hardware_enabled=True
                ),
            )
        self.opened()
        self.assertFalse(self.broker.hardware_lock.acquire(blocking=False))  # and the other way round

    def test_a_held_game_is_not_flashed_and_a_flashing_game_is_not_held(self):
        session, confirm = self.confirmed()
        self.broker._take_hold(str(self.root))
        self.refused("GAME_BUSY", lambda: self.flash(session, confirm["confirm"]))
        self.broker._release_hold(str(self.root))
        self.devices = [FakeDevice(flash_states=("running",))]
        session, confirm = self.confirmed()
        self.flash(session, confirm["confirm"])
        self.refused("GAME_BUSY", lambda: self.broker._take_hold(str(self.root)))
        self.broker.page_engine.living = False
        self.settled()

    def test_the_broker_does_not_stop_while_it_writes(self):
        self.devices = [FakeDevice(flash_states=("running",))]
        session, confirm = self.confirmed()
        self.assertFalse(self.broker.page_flash_busy())  # a dialog open, nothing writing
        self.flash(session, confirm["confirm"])
        self.assertTrue(self.broker.page_flash_busy())
        self.refused("BUSY", lambda: self.broker.shutdown(False))
        self.assertEqual(self.broker._retirement_waits(), ("page_flash", []))
        self.refused("FLASH_RUNNING", lambda: self.act("cancel", session=session))
        self.broker.close_page_worker()  # a stopping broker's last try
        self.assertTrue(self.broker.page_engine.closed)
        self.settled()

    def test_cancel_and_expiry_end_a_session_and_free_the_device(self):
        session = self.opened()["session"]
        self.assertEqual(self.act("cancel", session=session), {"ok": True, "cancelled": True})
        self.assertFalse(self.broker.hardware_lock.locked())
        session = self.opened()["session"]
        with mock.patch.object(page_flash.time, "monotonic", lambda: REAL_MONOTONIC() + page_flash.SESSION_IDLE + 1):
            self.broker.page_housekeeping()
        self.assertIsNone(self.broker.page_session)
        self.assertFalse(self.broker.hardware_lock.locked())


class StoppedBroker(PageFlashCase):
    def test_a_new_broker_makes_an_unsettled_flash_unknown_and_holds_nothing(self):
        record = {"requestId": "hermretro-page-old", "phase": "admitted", "outcome": None, "game": self.game}
        device_records.write_page(self.broker.device_dir, self.identity, record)
        broker = self.make_broker()
        self.assertEqual(device_records.page_record(broker.device_dir, self.identity)["outcome"], "unknown")
        self.assertEqual(broker.flashing_roots, set())
        broker._take_hold(str(self.root))

    def check(self, device):
        self.devices = [device]
        record = {"requestId": "hermretro-page-old", "phase": "settled", "outcome": "unknown", "game": self.game}
        device_records.write_page(self.broker.device_dir, self.identity, record)
        return self.act("check", identity=self.identity)["record"]

    def test_check_settles_a_terminal_answer(self):
        device = FakeDevice()
        device.flash_request = {
            "requestId": "hermretro-page-old",
            "expectedSha256": "a" * 64,
            "expectedSizeBytes": 32768,
        }
        device.flash_states = ["succeeded"]
        self.assertEqual(self.check(device)["outcome"], "succeeded")
        self.assertTrue(device.closed)

    def test_check_leaves_an_unresolved_or_unknown_operation_unknown(self):
        device = FakeDevice()
        device.flash_request = {
            "requestId": "hermretro-page-old",
            "expectedSha256": "a" * 64,
            "expectedSizeBytes": 32768,
        }
        device.flash_states = ["unresolved"]
        self.assertEqual(self.check(device)["outcome"], "unknown")
        self.assertEqual(self.check(FakeDevice())["outcome"], "unknown")  # CHROMATIC_OPERATION_UNKNOWN

    def test_an_unknown_flash_blocks_no_other_flash(self):
        device_records.write_page(
            self.broker.device_dir, self.identity, {"requestId": "r", "phase": "settled", "outcome": "unknown"}
        )
        session, confirm = self.confirmed()
        self.assertTrue(self.flash(session, confirm["confirm"])["ok"])
        self.settled()


class ChatReceipts(PageFlashCase):
    def lane(self, root):
        lane = Lane(("profile", "chat"))
        lane.selected_root = str(root)
        return lane

    def chat_flash(self, lane, rom, request_id="chat-request-1", answer=None, dispatched=None):
        arguments = {"romPath": rom, "requestId": request_id, "expectedSha256": "b" * 64, "expectedSizeBytes": 32768}
        answer = answer or {
            "state": "running",
            "command": "flash",
            "operationId": device_records.operation_id(request_id),
            "createdAt": now_iso(),
        }
        self.broker.note_device_call(
            lane, "flash", arguments, {"structuredContent": answer}, dispatched or time.time() - 1
        )
        return arguments

    def test_a_chat_flash_of_its_open_game_is_bound_and_any_status_reader_settles_it(self):
        lane = self.lane(self.root)
        self.chat_flash(lane, "build/game.gbc")
        self.assertEqual(device_records.pending(self.broker.device_dir), ["chat-request-1"])
        status = {
            "requestId": "chat-request-1",
            "operationId": device_records.operation_id("chat-request-1"),
            "state": "succeeded",
            "finishedAt": "2026-11-28T10:00:00.000Z",
            "result": {"rom": {"sha256": "b" * 64, "sizeBytes": 32768}, "selectedDevice": {"player": 2}},
        }
        self.broker.note_device_call(lane, "device", {"command": "operation_status"}, {"structuredContent": status}, 0)
        receipt = device_records.last_flashed(self.broker.device_dir, self.identity)
        self.assertEqual((receipt["romSha256"], receipt["device"]["player"]), ("b" * 64, 2))
        self.assertEqual(device_records.pending(self.broker.device_dir), [])

    def test_another_rom_or_a_replay_or_a_reused_id_is_not_bound(self):
        lane = self.lane(self.root)
        self.chat_flash(lane, "build/other.gb")  # not the game's ROM: not attributed
        old = {
            "state": "running",
            "command": "flash",
            "operationId": device_records.operation_id("r2"),
            "createdAt": "2026-01-01T00:00:00.000Z",
        }
        self.chat_flash(lane, "build/game.gbc", "r2", answer=old)  # an exact replay answers its old snapshot
        other = {
            "state": "running",
            "command": "flash",
            "operationId": "f" * 64,
            "createdAt": "2099-01-01T00:00:00.000Z",
        }
        self.chat_flash(lane, "build/game.gbc", "r3", answer=other)  # not the operation this id derives
        self.broker.note_device_call(
            lane,
            "flash",
            {"romPath": "build/game.gbc", "requestId": "r4"},
            {"structuredContent": {"error": {"code": "CHROMATIC_REQUEST_REUSED"}}, "isError": True},
            0,
        )
        self.assertEqual(device_records.pending(self.broker.device_dir), [])
        self.chat_flash(lane, "build/game.gbc", "r5")
        self.chat_flash(lane, "build/game.gbc", "r5")  # bound once: the first binding stands
        self.assertEqual(device_records.pending(self.broker.device_dir), ["r5"])


if __name__ == "__main__":
    unittest.main()
