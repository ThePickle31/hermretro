"""backend/hermes/store_rows.py: the rows of Hermes's store read without Hermes's reader.

Run alone: python -m unittest tests.backend.hermes.test_store_rows
"""

import sqlite3
import unittest
from contextlib import closing

from backend.hermes import store_rows
from tests.support import isolated_home


class Summaries(unittest.TestCase):
    def setUp(self):
        self.database = isolated_home(self).base / "state.db"

    def store(self, rows):
        with closing(sqlite3.connect(self.database)) as db:
            db.execute(
                "CREATE TABLE messages (id INTEGER PRIMARY KEY, session_id TEXT, message_uid TEXT, timestamp REAL,"
                " content TEXT, _compressed_summary INTEGER)"
            )
            db.executemany(
                "INSERT INTO messages (session_id, message_uid, timestamp, content, _compressed_summary) "
                "VALUES (?, ?, ?, ?, ?)",
                rows,
            )
            db.commit()

    def test_each_summary_of_the_named_sessions_once_oldest_first(self):
        self.store(
            [
                ("chat", "u1", 10.0, "Make it.", 0),
                ("later", "s2", 30.0, "[CONTEXT SUMMARY]: second", 1),
                ("chat", "s1", 20.5, "[CONTEXT SUMMARY]: first", 1),
                ("later", "s1", 20.5, "[CONTEXT SUMMARY]: first", 1),  # carried into the later copy of the chat
                ("helper", "s3", 25.0, "[CONTEXT SUMMARY]: a helper's own", 1),
                ("chat", "s4", 0, "[CONTEXT SUMMARY]: no time", 1),
            ]
        )

        self.assertEqual(
            store_rows.summaries(self.database, ["chat", "later"]),
            [{"at": 20500, "text": "[CONTEXT SUMMARY]: first"}, {"at": 30000, "text": "[CONTEXT SUMMARY]: second"}],
        )
        self.assertEqual(store_rows.summaries(self.database, []), [])

    def test_a_store_that_is_not_hermes_s_raises(self):
        self.database.write_text("not a database")
        with self.assertRaises(sqlite3.Error):
            store_rows.summaries(self.database, ["chat"])


if __name__ == "__main__":
    unittest.main()
