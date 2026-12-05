"""backend/hermes/api.py's chat calls: what deleting a chat reaches, read with Hermes's own reader (a fake one here:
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

from backend.hermes import api  # noqa: E402 - the repository root goes on sys.path first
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


class ChatCompactions(unittest.TestCase):
    """The sessions are Hermes's own compression lineage: a branch or a helper started from the chat is not in it."""

    def setUp(self):
        self.profile = isolated_home(self).base / "profile"
        self.profile.mkdir(parents=True, exist_ok=True)
        with sqlite3.connect(self.profile / "state.db") as store:
            store.execute(
                "CREATE TABLE messages (id INTEGER PRIMARY KEY, session_id TEXT, message_uid TEXT, timestamp REAL,"
                " content TEXT, _compressed_summary INTEGER)"
            )
            store.executemany(
                "INSERT INTO messages (session_id, message_uid, timestamp, content, _compressed_summary)"
                " VALUES (?, ?, ?, ?, 1)",
                [("chat", "a", 1.0, "first"), ("continued", "b", 2.0, "second"), ("branch", "c", 3.0, "a branch's")],
            )

    def read(self, store):
        with mock.patch.dict(sys.modules, {"persistence_assembly": store.module()}):
            return api.chat_compactions(self.profile, "chat")

    def test_the_summaries_of_the_lineage_hermes_walks(self):
        store = FakeStore({"chat", "continued", "branch"}, {})
        store.lineage = types.SimpleNamespace(lineage=lambda identifier: ("chat", "continued"))
        self.assertEqual(self.read(store), [{"at": 1000, "text": "first"}, {"at": 2000, "text": "second"}])

    def test_a_store_that_cannot_be_read_is_none(self):
        self.assertIsNone(self.read(FakeStore(set(), {}, broken=True)))
        (self.profile / "state.db").write_text("not a database")
        store = FakeStore({"chat"}, {})
        store.lineage = types.SimpleNamespace(lineage=lambda identifier: ("chat",))
        self.assertIsNone(self.read(store))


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


class DeleteChat(unittest.TestCase):
    def test_hermes_deletes_the_exact_id_in_its_profile(self):
        done = subprocess.CompletedProcess([], 0, "", "")
        with mock.patch.object(api.subprocess, "run", return_value=done) as ran:
            api.delete_chat(Path("/profiles/hermretro"), "20260101_abc")
        command = ran.call_args.args[0]
        self.assertEqual(command[-4:], ["sessions", "delete", "20260101_abc", "--yes"])
        self.assertEqual(ran.call_args.kwargs["env"]["HERMES_HOME"], "/profiles/hermretro")

    def test_a_refusal_is_an_error_with_what_hermes_said(self):
        done = subprocess.CompletedProcess([], 1, "", "Session is busy\n")
        with mock.patch.object(api.subprocess, "run", return_value=done):
            with self.assertRaises(api.ChatDeleteError) as refused:
                api.delete_chat(Path("/profiles/hermretro"), "s")
        self.assertIn("busy", str(refused.exception))


if __name__ == "__main__":
    unittest.main()
