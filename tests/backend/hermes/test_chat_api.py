"""backend/hermes/api_chats.py, answered through api.py: what deleting a chat reaches, read with Hermes's own reader (a fake one here:
the unit tests run without Hermes), and the delete through Hermes's own CLI."""

import sqlite3
import subprocess
import sys
import time
import types
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.hermes import api, api_chats  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home  # noqa: E402


class FakeStore:
    """A profile's store: ``rows`` the session ids, ``walk`` each id's delete targets, ``pending`` the ids with
    unfinished work."""

    def __init__(self, rows, walk, pending=(), broken=False):
        self.rows, self.walk, self.pending, self.broken = set(rows), walk, set(pending), broken
        self.sessions = types.SimpleNamespace(
            get=lambda identifier: {"id": identifier} if identifier in self.rows else None
        )
        self.runtime = types.SimpleNamespace(
            delete_footprint=lambda identifier, _owner: types.SimpleNamespace(targets=tuple(self.walk[identifier])),
            pending_ledger_status=lambda key: "started" if key in self.pending else None,
        )

    def module(self):
        store = self

        class Reader:
            def __enter__(self):
                if store.broken:
                    raise OSError("database is locked")
                return store

            def __exit__(self, *_exc):
                return False

        return types.SimpleNamespace(open_persistence_reader=lambda _path: Reader())


class ChatFootprints(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.profile = self.home.base / "profile"
        self.profile.mkdir(parents=True, exist_ok=True)
        with sqlite3.connect(self.profile / "state.db") as store:  # Hermes's two transcript guards
            store.execute("CREATE TABLE session_turn_leases (conversation_id TEXT, holder TEXT, expires_at REAL)")
            store.execute("CREATE TABLE compression_locks (session_id TEXT, holder TEXT, expires_at REAL)")

    def guard(self, table, identifier, expires_in):
        with sqlite3.connect(self.profile / "state.db") as store:
            store.execute(f"INSERT INTO {table} VALUES (?, 'pid=1:turn=a', ?)", (identifier, time.time() + expires_in))

    def read(self, store, ids):
        with mock.patch.dict(sys.modules, {"persistence_assembly": store.module()}):
            return api.chat_footprints(self.profile, ids)

    def test_each_id_with_what_its_delete_takes(self):
        walk = {"root": ["root", "continued", "delegate"], "lone": ["lone"]}
        found = self.read(FakeStore({"root", "continued", "delegate", "lone"}, walk), ["root", "lone"])
        self.assertEqual(found["root"], {"targets": ["root", "continued", "delegate"], "busy": False})
        self.assertEqual(found["lone"], {"targets": ["lone"], "busy": False})

    def test_work_on_any_target_makes_it_busy(self):
        walk = {"root": ["root", "delegate"]}
        found = self.read(FakeStore({"root", "delegate"}, walk, pending={"delegate"}), ["root"])
        self.assertTrue(found["root"]["busy"])

    def test_a_live_turn_lease_or_compression_lock_makes_it_busy(self):
        walk = {"root": ["root", "continued"], "lone": ["lone"]}
        store = FakeStore({"root", "continued", "lone"}, walk)
        self.guard("session_turn_leases", "root", 300)  # a turn outside the ledger: keyed by its lineage root
        self.guard("compression_locks", "lone", 300)  # a compression between turns
        found = self.read(store, ["root", "lone"])
        self.assertTrue(found["root"]["busy"])
        self.assertTrue(found["lone"]["busy"])

    def test_an_expired_guard_is_not_busy(self):
        self.guard("session_turn_leases", "root", -1)
        self.guard("compression_locks", "root", -1)
        self.assertFalse(self.read(FakeStore({"root"}, {"root": ["root"]}), ["root"])["root"]["busy"])

    def test_guards_that_cannot_be_read_are_none(self):
        (self.profile / "state.db").unlink()
        (self.profile / "state.db").write_bytes(b"")  # a store without the guard tables
        self.assertIsNone(self.read(FakeStore({"root"}, {"root": ["root"]}), ["root"]))

    def test_a_hermes_without_the_reader_is_none(self):
        with mock.patch.dict(sys.modules, {"persistence_assembly": None}):
            self.assertIsNone(api.chat_footprints(self.profile, ["root"]))

    def test_an_id_not_in_the_store_is_absent(self):
        self.assertEqual(self.read(FakeStore(set(), {}), ["gone"]), {"gone": {"absent": True}})

    def test_a_store_that_cannot_be_read_is_none(self):
        self.assertIsNone(self.read(FakeStore({"root"}, {"root": ["root"]}, broken=True), ["root"]))

    def test_a_profile_without_a_store_has_no_chats(self):
        (self.profile / "state.db").unlink()
        self.assertEqual(api.chat_footprints(self.profile, ["a"]), {"a": {"absent": True}})

    def test_a_store_that_cannot_be_looked_at_or_is_not_a_file_proves_nothing(self):
        with mock.patch.object(Path, "stat", side_effect=PermissionError):
            self.assertIsNone(api.chat_footprints(self.profile, ["a"]))
        (self.profile / "state.db").unlink()
        (self.profile / "state.db").mkdir()
        self.assertIsNone(api.chat_footprints(self.profile, ["a"]))


def segment(calls, usd, status="estimated", tokens=1):
    """One session's stored totals, as Hermes's reader answers them."""
    return types.SimpleNamespace(
        input_tokens=tokens,
        output_tokens=2 * tokens,
        cache_read_tokens=3 * tokens,
        cache_write_tokens=4 * tokens,
        reasoning_tokens=5 * tokens,
        api_call_count=calls,
        estimated_cost_usd=usd,
        cost_status=status,
    )


class ChatUsage(unittest.TestCase):
    """What a chat has spent so far, read with Hermes's own reader (a fake one here)."""

    def setUp(self):
        self.home = isolated_home(self)
        self.profile = self.home.base / "profile"
        self.profile.mkdir(parents=True, exist_ok=True)
        (self.profile / "state.db").write_bytes(b"")

    def read(self, rows, chain=None, broken=False):
        """``rows`` the sessions by id; ``chain`` each id's compression chain forward (the id alone by default)."""
        store = FakeStore(set(), {}, broken=broken)
        store.sessions = types.SimpleNamespace(get=rows.get)
        store.lineage = types.SimpleNamespace(chain=lambda identifier: (chain or {}).get(identifier, (identifier,)))
        with mock.patch.dict(sys.modules, {"persistence_assembly": store.module()}):
            return api.chat_usage(self.profile, "run")

    def test_its_tokens_calls_and_cost(self):
        self.assertEqual(
            self.read({"run": segment(6, 0.25)}),
            {
                "tokens": {"input": 1, "output": 2, "cache_read": 3, "cache_write": 4, "reasoning": 5},
                "calls": 6,
                "cost": {"usd": 0.25, "status": "estimated"},
            },
        )

    def test_the_sessions_hermes_continued_it_in_after_a_compaction_count_too(self):
        rows = {"run": segment(6, 0.25), "continued": segment(4, 0.5, tokens=10), "stale": segment(99, 9.0)}
        usage = self.read(rows, chain={"run": ("run", "continued")})
        self.assertEqual((usage["calls"], usage["cost"]["usd"], usage["tokens"]["input"]), (10, 0.75, 11))

    def test_a_cost_hermes_could_not_price_is_not_known_and_a_priced_zero_is_zero(self):
        self.assertEqual(
            self.read({"run": segment(2, 0.0, status="unknown")})["cost"], {"usd": None, "status": "unknown"}
        )
        rows = {"run": segment(2, 0.25), "continued": segment(1, 0.0, status="unknown")}
        self.assertEqual(
            self.read(rows, chain={"run": ("run", "continued")})["cost"], {"usd": None, "status": "unknown"}
        )
        self.assertEqual(
            self.read({"run": segment(2, 0.0, status="included")})["cost"], {"usd": 0.0, "status": "included"}
        )

    def test_a_cost_not_reported_yet_is_not_known_and_a_new_continuation_leaves_the_cost_so_far(self):
        self.assertEqual(self.read({"run": segment(0, None, status=None)})["cost"], {"usd": None, "status": None})
        rows = {"run": segment(3, 0.4), "continued": segment(0, None, status=None)}
        self.assertEqual(
            self.read(rows, chain={"run": ("run", "continued")})["cost"], {"usd": 0.4, "status": "estimated"}
        )

    def test_a_chat_not_in_the_store_is_none(self):
        self.assertIsNone(self.read({}))

    def test_a_store_that_cannot_be_read_is_none(self):
        self.assertIsNone(self.read({"run": segment(1, 0.1)}, broken=True))

    def test_a_hermes_without_the_reader_is_none(self):
        with mock.patch.dict(sys.modules, {"persistence_assembly": None}):
            self.assertIsNone(api.chat_usage(self.profile, "run"))

    def test_a_profile_without_a_store_is_none(self):
        (self.profile / "state.db").unlink()
        self.assertIsNone(api.chat_usage(self.profile, "run"))


class DeleteChat(unittest.TestCase):
    def test_hermes_deletes_the_exact_id_in_its_profile(self):
        done = subprocess.CompletedProcess([], 0, "", "")
        with mock.patch.object(api_chats.subprocess, "run", return_value=done) as ran:
            api.delete_chat(Path("/profiles/hermretro"), "20260101_abc")
        command = ran.call_args.args[0]
        self.assertEqual(command[-4:], ["sessions", "delete", "20260101_abc", "--yes"])
        self.assertEqual(ran.call_args.kwargs["env"]["HERMES_HOME"], "/profiles/hermretro")

    def test_a_refusal_is_an_error_with_what_hermes_said(self):
        done = subprocess.CompletedProcess([], 1, "", "Session is busy\n")
        with mock.patch.object(api_chats.subprocess, "run", return_value=done):
            with self.assertRaises(api.ChatDeleteError) as refused:
                api.delete_chat(Path("/profiles/hermretro"), "s")
        self.assertIn("busy", str(refused.exception))


if __name__ == "__main__":
    unittest.main()
