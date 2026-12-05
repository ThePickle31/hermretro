"""backend/history/compactions.py and the ``compactions`` RPC: what a Build chat's compactions left the model.

Run alone: python -m unittest tests.backend.history.test_compactions
"""

import sqlite3
import unittest
from contextlib import closing
from unittest import mock

from backend.hermes import host
from backend.history import rpcs
from backend.history.compactions import compactions
from tests.support import isolated_home


class Compactions(unittest.TestCase):
    def setUp(self):
        self.database = isolated_home(self).base / "state.db"

    def store(self, rows, sessions=(("chat", None),)):
        with closing(sqlite3.connect(self.database)) as db:
            db.executescript("""
                CREATE TABLE sessions (id TEXT PRIMARY KEY, parent_session_id TEXT);
                CREATE TABLE messages (
                    id INTEGER PRIMARY KEY, session_id TEXT, message_uid TEXT, timestamp REAL, content TEXT,
                    _compressed_summary INTEGER
                );
            """)
            db.executemany("INSERT INTO sessions VALUES (?, ?)", sessions)
            db.executemany(
                "INSERT INTO messages (session_id, message_uid, timestamp, content, _compressed_summary) "
                "VALUES (?, ?, ?, ?, ?)",
                rows,
            )
            db.commit()

    def test_each_summary_once_oldest_first_across_the_sessions_compacted_from_the_chat(self):
        self.store(
            [
                ("chat", "u1", 10.0, "Make it.", 0),
                ("chat", "s1", 20.5, "[CONTEXT SUMMARY]: first", 1),
                ("chat", "s1", 20.5, "[CONTEXT SUMMARY]: first", 1),  # carried into a later copy of the chat
                ("later", "s2", 30.0, "[CONTEXT SUMMARY]: second", 1),
                ("other", "s3", 25.0, "[CONTEXT SUMMARY]: another chat's", 1),
                ("chat", "s4", 0, "[CONTEXT SUMMARY]: no time", 1),
            ],
            sessions=(("chat", None), ("later", "chat"), ("other", None)),
        )

        self.assertEqual(
            compactions(self.database, "chat"),
            [{"at": 20500, "text": "[CONTEXT SUMMARY]: first"}, {"at": 30000, "text": "[CONTEXT SUMMARY]: second"}],
        )

    def test_a_store_that_is_missing_or_not_hermes_s_reads_as_none(self):
        self.assertEqual(compactions(self.database, "chat"), [])
        self.database.write_text("not a database")
        self.assertEqual(compactions(self.database, "chat"), [])

    def test_only_the_game_s_own_chat_is_read(self):
        self.store([("chat", "s1", 20.0, "[CONTEXT SUMMARY]: first", 1)])
        bound = {"id": "bolt", "session": {"storedId": "chat"}}
        with (
            mock.patch.object(host, "_bound_game", lambda stored, _conversation: bound if stored == "chat" else None),
            mock.patch.object(host, "_data_dir", lambda: self.database.parent / "plugin-data" / "hermretro"),
        ):
            listed = rpcs.rpc_compactions(None)
            self.assertEqual(listed({"game": "bolt", "stored": "chat"})["compactions"][0]["at"], 20000)
            for params in (
                {"game": "other", "stored": "chat"},
                {"game": "bolt", "stored": "x"},
                {"game": "bolt"},
                None,
            ):
                with self.subTest(params=params):
                    self.assertEqual(listed(params)["code"], "NO_CHAT")


if __name__ == "__main__":
    unittest.main()
