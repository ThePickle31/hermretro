"""What this computer knows of the games it put on a Chromatic (backend/library/device_records.py): the page flash
records a new broker reads, and the flash receipts: bound only on a fresh admission, settled by the engine's result,
newest first, never for a game that left the library."""

import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import device_records  # noqa: E402 - the repository root goes on sys.path first

FACTS = {"identity": "ab" * 16, "gameVersion": "0.1.0", "commit": None, "title": "Space Game", "via": "page",
         "romSha256": "c" * 64, "sizeBytes": 32768}  # fmt: skip


def admission(request_id: str, created: str = "2099-01-01T00:00:00.000Z") -> dict:
    return {
        "state": "running",
        "command": "flash",
        "operationId": device_records.operation_id(request_id),
        "createdAt": created,
    }


def finished(request_id: str, at: str, *, state="succeeded", sha="c" * 64, size=32768) -> dict:
    return {
        "requestId": request_id,
        "operationId": device_records.operation_id(request_id),
        "state": state,
        "finishedAt": at,
        "result": {"rom": {"sha256": sha, "sizeBytes": size}, "selectedDevice": {"player": 1, "location": None}},
    }


class Receipts(unittest.TestCase):
    def setUp(self):
        self.device = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.known = {FACTS["identity"]}

    def bind(self, request_id, answer=None, at=0.0):
        return device_records.bind(self.device, request_id, FACTS, answer or admission(request_id), at)

    def settle(self, snapshot):
        return device_records.settle(self.device, snapshot, lambda identity: identity in self.known)

    def test_the_operation_id_is_the_engines(self):
        self.assertEqual(
            device_records.operation_id("hermretro-page-abc"),
            "fb2391ac38fd95fca2bfcc2d0ebcbf74bcf1150a15a5ce3ebc4f7af1c244bdb9",  # engine/src/device/chromatic-values.js
        )

    def test_only_a_fresh_admission_is_bound(self):
        self.assertFalse(self.bind("r1", admission("r1", "2020-01-01T00:00:00.000Z"), at=1.7e9))  # a replay
        self.assertFalse(self.bind("r2", {**admission("r2"), "operationId": "f" * 64}))
        self.assertFalse(self.bind("r3", {**admission("r3"), "command": "play"}))
        self.assertFalse(self.bind("r4", {**admission("r4"), "state": "succeeded"}))
        self.assertEqual(device_records.pending(self.device), [])
        self.assertTrue(self.bind("r5"))
        self.assertFalse(self.bind("r5"))

    def test_a_success_naming_the_operation_sha_and_size_is_the_receipt(self):
        self.bind("r1")
        self.assertFalse(self.settle({**finished("r1", "2026-11-28T10:00:00Z"), "operationId": "f" * 64}))
        self.assertFalse(self.settle(finished("r1", "2026-11-28T10:00:00Z", state="running")))
        self.assertTrue(self.settle(finished("r1", "2026-11-28T10:00:00Z")))
        self.assertEqual(device_records.last_flashed(self.device, FACTS["identity"])["gameVersion"], "0.1.0")
        self.assertFalse(self.settle(finished("r1", "2026-11-28T11:00:00Z")))  # a repeated observation
        self.bind("r2")
        self.assertFalse(self.settle(finished("r2", "2026-11-28T12:00:00Z", sha="d" * 64)))  # other bytes
        self.assertEqual(device_records.pending(self.device), [])

    def test_a_failure_only_drops_the_pending_entry(self):
        self.bind("r1")
        self.assertFalse(self.settle(finished("r1", "2026-11-28T10:00:00Z", state="failed")))
        self.assertIsNone(device_records.last_flashed(self.device, FACTS["identity"]))

    def test_the_newest_finish_wins(self):
        for request_id in ("new", "old"):
            self.bind(request_id)
        self.settle(finished("new", "2026-11-28T12:00:00Z"))
        self.settle(finished("old", "2026-11-28T09:00:00Z"))
        self.assertEqual(
            device_records.last_flashed(self.device, FACTS["identity"])["finishedAt"], "2026-11-28T12:00:00Z"
        )

    def test_a_game_no_longer_in_the_library_gets_none(self):
        self.bind("r1")
        self.known = set()
        self.settle(finished("r1", "2026-11-28T10:00:00Z"))
        self.assertIsNone(device_records.last_flashed(self.device, FACTS["identity"]))

    def test_the_newest_sixteen_pending_are_kept(self):
        for number in range(device_records.MAX_PENDING + 2):
            self.bind(f"r{number}", at=float(number))
        kept = device_records.pending(self.device)
        self.assertEqual(len(kept), device_records.MAX_PENDING)
        self.assertNotIn("r0", kept)


class PageRecords(unittest.TestCase):
    def test_a_starting_broker_makes_an_unsettled_record_unknown(self):
        device = Path(self.enterContext(tempfile.TemporaryDirectory()))
        device_records.write_page(device, "a" * 32, {"phase": "admitted", "outcome": None})
        device_records.write_page(device, "b" * 32, {"phase": "settled", "outcome": "succeeded"})
        device_records.unsettled_unknown(device)
        self.assertEqual(device_records.page_record(device, "a" * 32), {"phase": "settled", "outcome": "unknown"})
        self.assertEqual(device_records.page_record(device, "b" * 32)["outcome"], "succeeded")

    def test_a_game_that_left_the_library_loses_its_record(self):
        device = Path(self.enterContext(tempfile.TemporaryDirectory()))
        device_records.write_page(device, "a" * 32, {"phase": "settled"})
        device_records.write_page(device, "b" * 32, {"phase": "settled"}, known=lambda identity: False)
        self.assertEqual(set(device_records.page_records(device)), {"b" * 32})

    def test_a_write_replacing_a_request_needs_that_request_still_there(self):
        device = Path(self.enterContext(tempfile.TemporaryDirectory()))
        game = "a" * 32
        device_records.write_page(device, game, {"requestId": "r-1", "outcome": "unknown"})
        self.assertTrue(
            device_records.write_page(device, game, {"requestId": "r-1", "outcome": "failed"}, replacing="r-1")
        )
        device_records.write_page(device, game, {"requestId": "r-2", "outcome": None})  # a newer flash
        self.assertFalse(device_records.write_page(device, game, {"requestId": "r-1", "outcome": "x"}, replacing="r-1"))
        device_records.forget(device, game)  # Delete
        self.assertFalse(device_records.write_page(device, game, {"requestId": "r-2", "outcome": "x"}, replacing="r-2"))
        self.assertIsNone(device_records.page_record(device, game))


if __name__ == "__main__":
    unittest.main()
