"""The page flash's end whatever its records do. A fake engine plays the device (page_device.py)."""

from unittest import mock

from backend.catalog import device_records
from tests.backend.broker.page_device import FakeDevice
from tests.backend.broker.page_flash_case import PROFILE, PageFlashCase


class Released(PageFlashCase):
    def free(self):
        self.assertIsNone(self.broker.device_flash.session)
        self.assertFalse(self.broker.device_flash.hardware_lock.locked())
        self.assertEqual(self.broker.device_flash.flashing_roots, set())
        self.broker.holds.take_hold(str(self.root))  # the game is free for a change

    def test_a_receipt_that_cannot_be_written_still_ends_the_flash(self):
        session, confirm = self.confirmed()
        full = OSError(28, "No space left on device")
        with mock.patch.object(device_records, "settle", side_effect=full):
            self.assertTrue(self.flash(session, confirm["confirm"])["ok"])
            record = self.settled()
        self.assertEqual(record["outcome"], "succeeded")  # the engine's outcome, recorded apart from the receipt
        self.free()

    def test_a_library_that_cannot_be_read_before_the_write_ends_the_session(self):
        session, confirm = self.confirmed()
        engine = self.broker.device_flash.engine
        with mock.patch.object(self.broker.games, "get", side_effect=OSError(5, "Input/output error")):
            with self.assertRaises(OSError):
                self.flash(session, confirm["confirm"])
        self.assertIsNone(engine.flash_request)  # nothing written
        self.free()

    def test_a_stop_agreed_while_the_dialog_was_open_refuses_the_write(self):
        session, confirm = self.confirmed()
        engine = self.broker.device_flash.engine
        request = {"session": session, "confirm": confirm["confirm"], "profile": PROFILE, "hardware_enabled": True}
        # The op's own first look passed; then a stop was agreed, a dialog open and nothing writing yet.
        self.assertEqual(self.broker.lifecycle.shutdown(False), {"ok": True})
        self.refused("RESTARTING", lambda: self.broker.device_flash.flash(request))
        self.assertIsNone(engine.flash_request)
        self.free()


class DeletedDuringCheck(PageFlashCase):
    def test_a_check_never_brings_back_the_record_of_a_game_deleted_meanwhile(self):
        device = FakeDevice()
        device.flash_request = {"requestId": "hermretro-page-old", "expectedSha256": "a" * 64, "expectedSizeBytes": 1}
        device.flash_states = ["succeeded"]
        answer = device.call_tool

        def deleted_first(tool, arguments, timeout=None):
            device_records.forget(
                self.broker.device_flash.device_dir, self.identity
            )  # Delete, while Check waits on the worker
            return answer(tool, arguments, timeout)

        device.call_tool = deleted_first
        self.devices = [device]
        record = {"requestId": "hermretro-page-old", "phase": "settled", "outcome": "unknown", "game": self.game}
        device_records.write_page(self.broker.device_flash.device_dir, self.identity, record)
        self.assertIsNone(self.act("check", identity=self.identity)["record"])
        self.assertIsNone(device_records.page_record(self.broker.device_flash.device_dir, self.identity))
