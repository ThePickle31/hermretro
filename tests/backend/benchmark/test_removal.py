"""Deleting batches (backend/benchmark/removal.py): every one asked or none, in one write of the record; never one
that runs, one a Keep copies from, or one whose chat Hermes is busy with; its chats' every row deleted by exact id
and seen gone before its folder goes; nothing a reset keeps lost; no id given twice."""

import json
import shutil
import sys
import threading
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from backend.benchmark import batches, deletions, removal, reset, store  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home  # noqa: E402

OPUS = {"provider": "claude-sub", "model": "claude-opus-5-5[1m]"}
GPT = {"provider": "openai-codex", "model": "gpt-6.1-sol"}


class Hermes:
    """Hermes's chats as removal.py reaches them: ``rows`` maps each chat to the rows its delete reaches (a delete
    of a row takes only that row here, as Hermes's single-row delete may leave a delegate's continuation)."""

    def __init__(self, rows=None, busy=(), refused=(), unreadable=False):
        self.rows = {chat: set(reach) for chat, reach in (rows or {}).items()}
        self.present = {row for reach in self.rows.values() for row in reach} | set(self.rows)
        self.busy = set(busy)
        self.refused = set(refused)
        self.unreadable = unreadable
        self.deleted = []

    def footprints(self, ids):
        if self.unreadable:
            return None
        found = {}
        for chat in ids:
            if chat not in self.present:
                found[chat] = {"absent": True}
            else:
                reach = sorted(({chat} | self.rows.get(chat, set())) & self.present)
                found[chat] = {"targets": reach, "busy": bool(self.busy & set(reach))}
        return found

    def delete_chat(self, row):
        assert row in self.present, "only a row seen present is deleted (no prefix match)"
        if row in self.refused:
            return False
        self.present.discard(row)
        self.deleted.append(row)
        return True


class Removal(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).home
        self.batches = self.home / "benchmark" / "batch"
        self.announced = []
        self.enterContext(mock.patch.object(removal, "RETRY_SECONDS", 0.05))

    def make(self, state="finished", sessions=("s-1", "s-2")):
        made = batches.create("a" * 16, {"name": None, "text": "Make a game."}, [OPUS, GPT], "high", 300)
        for run, session in zip(made["runs"], sessions, strict=False):
            batches.write_run(made["id"], run["folder"], batches.RUN, {"session": session})
            batches.write_prompt(made["id"], run["folder"], "Make a game.")
        batches.update(made["id"], lambda body: body.update(state=state))
        return made

    def settle(self):
        for thread in threading.enumerate():
            if thread.name == "hermretro-benchmark-delete":
                thread.join(10)

    def delete(self, ids, hermes, until_done=True):
        taken = removal.begin(ids, store.store_id(), hermes)
        removal.resume(hermes, self.announced.append)
        if until_done:
            self.settle()
        return taken

    def refused(self, code, ids, hermes, asked=None):
        with self.assertRaises(store.StoreError) as raised:
            removal.begin(ids, asked or store.store_id(), hermes)
        self.assertEqual(raised.exception.code, code)

    def record(self):
        return json.loads((self.home / "benchmark" / deletions.RECORD).read_text(encoding="utf-8"))

    def test_a_batch_its_runs_and_every_row_of_its_chats_go_for_good(self):
        made, other = self.make(), self.make(sessions=("s-3",))
        hermes = Hermes(rows={"s-1": {"s-1b"}, "s-2": set(), "s-3": set()})
        self.assertEqual(self.delete([made["id"]], hermes), [made["id"]])
        self.assertEqual(hermes.present, {"s-3"})
        self.assertEqual(sorted(path.name for path in self.batches.iterdir()), [other["id"]])
        self.assertEqual([batch["id"] for batch in batches.listing()], [other["id"]])
        self.assertEqual(self.record()["pending"], {})
        self.assertEqual(self.record()["gone"], [made["id"]])
        self.assertEqual(self.announced, [{"batch": made["id"], "deleted": True}])

    def test_accepted_is_out_of_every_read_at_once_and_its_id_is_never_given_again(self):
        made = self.make()
        hermes = Hermes(rows={"s-1": set(), "s-2": set()}, refused={"s-2"})
        self.delete([made["id"]], hermes, until_done=False)
        self.assertEqual(batches.listing(), [])
        with self.assertRaises(store.StoreError) as raised:
            batches.read(made["id"])
        self.assertEqual(raised.exception.code, "BATCH_UNKNOWN")
        self.assertTrue((self.batches / made["id"]).is_dir())  # kept until its chats are gone
        with mock.patch.object(batches.time, "time", return_value=made["started"]):
            again = batches.create("b" * 16, {"name": None, "text": "x"}, [OPUS], "high", 300)
        self.assertNotEqual(again["id"], made["id"])
        hermes.refused.clear()
        self.settle()
        self.assertFalse((self.batches / made["id"]).exists())
        with mock.patch.object(batches.time, "time", return_value=made["started"]):
            third = batches.create("c" * 16, {"name": None, "text": "x"}, [OPUS], "high", 300)
        self.assertNotIn(third["id"], (made["id"], again["id"]))

    def test_several_batches_are_accepted_in_one_write(self):
        first, second = self.make(sessions=("s-1",)), self.make(sessions=("s-2",))
        hermes = Hermes(rows={"s-1": set(), "s-2": set()})
        with mock.patch.object(deletions, "write", wraps=deletions.write) as written:
            removal.begin([first["id"], second["id"]], store.store_id(), hermes)
        self.assertEqual(written.call_count, 1)
        self.assertEqual(sorted(written.call_args.args[1]["pending"]), sorted([first["id"], second["id"]]))
        removal.resume(hermes, self.announced.append)
        self.settle()
        self.assertEqual((list(self.batches.iterdir()), hermes.present), ([], set()))

    def test_a_held_chat_goes_and_is_let_go_and_an_earlier_stores_holds_are_left(self):
        made = self.make(sessions=())
        folder = made["runs"][0]["folder"]
        batches.hold_session(made["id"], "late", folder)
        batches.hold_session("2001-01-01_00-00-00", "another", "01-x")
        earlier = self.home / "benchmark" / batches.RESET_HELD
        earlier.write_text(json.dumps({"version": 1, "sessions": {"old": [made["id"], folder]}}), encoding="utf-8")
        hermes = Hermes(rows={"late": set(), "old": set(), "another": set()})
        self.delete([made["id"]], hermes)
        self.assertEqual(hermes.present, {"another", "old"})
        held = json.loads((self.home / "benchmark" / batches.HELD).read_text(encoding="utf-8"))["sessions"]
        self.assertEqual(held, {"another": ["2001-01-01_00-00-00", "01-x"]})

    def test_what_is_refused_changes_nothing(self):
        ended, running = self.make(), self.make(state="running")
        hermes = Hermes(rows={"s-1": set(), "s-2": set()})
        self.refused("BATCH_RUNNING", [ended["id"], running["id"]], hermes)
        batches.update(running["id"], lambda body: body.update(state="stopped"))
        batches.set_active(running["id"])  # its driver has not let go yet
        self.refused("BATCH_RUNNING", [running["id"]], hermes)
        self.refused("CHATS_BUSY", [ended["id"]], Hermes(rows={"s-1": {"s-1b"}}, busy={"s-1b"}))
        self.refused("CHATS_BUSY", [ended["id"]], Hermes(unreadable=True))
        self.refused("STORE_CHANGED", [ended["id"]], hermes, asked="another")
        with removal.keeping(ended["id"]):
            self.refused("BATCH_BUSY", [ended["id"]], hermes)
        self.refused("BATCH_UNKNOWN", [ended["id"], "2001-01-01_00-00-00"], hermes)
        for ids in ([], [ended["id"], ended["id"]], ["../" + ended["id"]], ended["id"], [None]):
            self.refused("INVALID_ARGUMENTS", ids, hermes)
        self.assertFalse((self.home / "benchmark" / deletions.RECORD).exists())
        self.assertEqual(len(batches.listing()), 2)

    def test_the_folder_stays_until_hermes_says_every_row_is_gone(self):
        made = self.make()
        hermes = Hermes(rows={"s-1": {"s-1b"}, "s-2": set()}, refused={"s-1b"})
        batches.hold_session(made["id"], "s-2", made["runs"][1]["folder"])
        self.delete([made["id"]], hermes, until_done=False)
        removal._wake.set()
        self.assertTrue((self.batches / made["id"]).is_dir())
        self.assertIn("s-2", batches.held())  # still under its run's rules
        hermes.refused.clear()  # the thread tries again by itself
        self.settle()
        self.assertEqual((list(self.batches.iterdir()), hermes.present, batches.held()), ([], set(), {}))
        self.assertEqual(self.announced, [{"batch": made["id"], "deleted": True}])

    def test_hermes_that_cannot_say_leaves_the_batch_pending(self):
        made = self.make()
        hermes = Hermes(rows={"s-1": set(), "s-2": set()})
        removal.begin([made["id"]], store.store_id(), hermes)
        hermes.unreadable = True
        removal.resume(hermes, self.announced.append)
        removal._wake.set()
        self.assertTrue((self.batches / made["id"]).is_dir())
        self.assertIn(made["id"], self.record()["pending"])
        hermes.unreadable = False
        self.settle()
        self.assertFalse((self.batches / made["id"]).exists())

    def test_a_factory_reset_keeps_the_chats_still_to_delete_and_lets_go_of_their_holds(self):
        made = self.make()
        batches.hold_session(made["id"], "s-2", made["runs"][1]["folder"])
        batches.hold_session("2001-01-01_00-00-00", "another", "01-x")
        hermes = Hermes(rows={"s-1": set(), "s-2": set(), "another": set()})
        removal.begin([made["id"]], store.store_id(), hermes)
        with reset.paused() as places:
            for place in places:  # as the reset deletes them
                shutil.rmtree(place) if place.is_dir() and not place.is_symlink() else place.unlink()
        self.assertIn(made["id"], self.record()["pending"])
        self.assertIn("s-2", batches.held())
        removal.resume(hermes, self.announced.append)
        self.settle()
        self.assertEqual((hermes.present, self.record()["pending"]), ({"another"}, {}))
        self.assertEqual(batches.held(), {"another": ["2001-01-01_00-00-00", "01-x"]})

    def test_a_chat_continued_since_gives_the_batch_back_and_nothing_new_is_deleted(self):
        made = self.make()
        hermes = Hermes(rows={"s-1": set(), "s-2": set()})
        removal.begin([made["id"]], store.store_id(), hermes)
        hermes.rows["s-2"].add("s-2-next")
        hermes.present.add("s-2-next")
        removal.resume(hermes, self.announced.append)
        self.settle()
        self.assertIn("s-2-next", hermes.present)
        self.assertNotIn("s-2", hermes.deleted)
        self.assertEqual(self.record()["pending"], {})
        self.assertNotIn(made["id"], self.record()["gone"])
        self.assertEqual([batch["id"] for batch in batches.listing()], [made["id"]])
        self.assertEqual(self.announced, [{"batch": made["id"], "deleted": False}])
        self.assertEqual(self.record()["returned"], {made["id"]: ["s-1", "s-2"]})

    def test_a_batch_given_back_is_deleted_anew_with_the_rows_it_had(self):
        made = self.make()
        hermes = Hermes(rows={"s-1": {"s-1-delegate"}, "s-2": set()}, refused={"s-1-delegate"})
        removal.begin([made["id"]], store.store_id(), hermes)
        self.assertTrue(removal._round(hermes, self.announced.append))  # one round, here: s-1 goes, its delegate not
        self.assertEqual(hermes.present, {"s-1-delegate", "s-2"})
        hermes.rows["s-2"].add("s-2-next")
        hermes.present.add("s-2-next")
        hermes.refused.clear()
        self.assertFalse(removal._round(hermes, self.announced.append))
        self.assertIn("s-1-delegate", hermes.present)  # only the record still names it
        self.assertEqual([batch["id"] for batch in batches.listing()], [made["id"]])
        with mock.patch.object(batches.time, "time", return_value=made["started"]):
            again = batches.create("b" * 16, {"name": None, "text": "x"}, [OPUS], "high", 300)
        self.assertNotEqual(again["id"], made["id"])
        self.delete([made["id"]], hermes)
        self.assertEqual(hermes.present, set())
        self.assertNotIn(made["id"], self.record()["returned"])

    def test_a_batch_given_back_then_reset_keeps_its_id(self):
        made = self.make()
        hermes = Hermes(rows={"s-1": set(), "s-2": set()})
        removal.begin([made["id"]], store.store_id(), hermes)
        hermes.rows["s-2"].add("s-2-next")
        hermes.present.add("s-2-next")
        self.assertFalse(removal._round(hermes, self.announced.append))
        with reset.paused() as places:
            for place in places:
                shutil.rmtree(place) if place.is_dir() and not place.is_symlink() else place.unlink()
        with mock.patch.object(batches.time, "time", return_value=made["started"]):
            again = batches.create("b" * 16, {"name": None, "text": "x"}, [OPUS], "high", 300)
        self.assertNotEqual(again["id"], made["id"])

    def test_a_delete_whose_batch_was_given_back_meanwhile_is_refused(self):
        made = self.make()
        hermes = Hermes(rows={"s-1": set(), "s-2": set()})
        given_back = {"version": 1, "pending": {}, "returned": {made["id"]: ["s-1", "s-1-delegate"]}, "gone": []}
        chats = removal._chats

        def meanwhile(batch):
            found = chats(batch)
            (self.home / "benchmark" / deletions.RECORD).write_text(json.dumps(given_back), encoding="utf-8")
            return found

        with mock.patch.object(removal, "_chats", side_effect=meanwhile):
            self.refused("CHATS_BUSY", [made["id"]], hermes)
        self.assertEqual(self.record(), given_back)

    def test_a_batch_a_reset_took_is_not_given_back_and_its_id_and_holds_stay(self):
        made = self.make()
        batches.hold_session(made["id"], "s-2", made["runs"][1]["folder"])
        hermes = Hermes(rows={"s-1": set(), "s-2": set()})
        removal.begin([made["id"]], store.store_id(), hermes)
        with reset.paused() as places:
            for place in places:
                shutil.rmtree(place) if place.is_dir() and not place.is_symlink() else place.unlink()
        hermes.rows["s-2"].add("s-2-next")
        hermes.present.add("s-2-next")
        removal.resume(hermes, self.announced.append)
        self.settle()
        self.assertEqual((self.record()["pending"], self.record()["returned"]), ({}, {}))
        self.assertIn(made["id"], self.record()["gone"])
        self.assertIn("s-2-next", hermes.present)
        self.assertEqual(batches.held()["s-2"], [made["id"], made["runs"][1]["folder"]])  # still under its run's rules
        with mock.patch.object(batches.time, "time", return_value=made["started"]):  # the same wall time again
            again = batches.create("b" * 16, {"name": None, "text": "x"}, [OPUS, GPT], "high", 300)
        self.assertNotEqual(again["id"], made["id"])

    def test_a_batch_without_chats_goes_whatever_hermes_says(self):
        made = self.make(sessions=())
        self.delete([made["id"]], Hermes(unreadable=True))
        self.assertEqual(list(self.batches.iterdir()), [])

    def test_a_named_chat_absent_when_accepted_is_still_checked_before_the_folder_goes(self):
        made = self.make()
        hermes = Hermes(rows={"s-1": set()})
        removal.begin([made["id"]], store.store_id(), hermes)
        self.assertEqual(self.record()["pending"][made["id"]]["rows"], ["s-1", "s-2"])
        hermes.rows["s-2"] = set()
        hermes.present.add("s-2")
        removal.resume(hermes, self.announced.append)
        self.settle()
        self.assertEqual((hermes.present, list(self.batches.iterdir())), (set(), []))

    def test_a_record_naming_what_is_not_a_batch_is_refused_whole(self):
        made = self.make()
        for body in (
            {"version": 1, "pending": {"../..": {"chats": [], "rows": []}}, "gone": []},
            {"version": 1, "pending": {}, "gone": ["/home"]},
        ):
            (self.home / "benchmark" / deletions.RECORD).write_text(json.dumps(body), encoding="utf-8")
            self.assertEqual(batches.listing(), [])
            with self.assertRaises(store.StoreError) as raised:
                batches.read(made["id"])
            self.assertEqual(raised.exception.code, "STATE_UNAVAILABLE")
            removal.resume(Hermes(), self.announced.append)
            self.settle()
            self.assertTrue((self.batches / made["id"]).is_dir())
            self.assertTrue(self.home.is_dir())

    def test_a_record_the_store_could_not_read_back_is_never_written(self):
        made = self.make()
        endless = {f"{index}-" + "x" * (1 << 20) for index in range(9)}  # a chat whose delete reaches 9 MiB of ids
        self.refused("STORE_FULL", [made["id"]], Hermes(rows={"s-1": endless, "s-2": set()}))
        self.assertFalse((self.home / "benchmark" / deletions.RECORD).exists())
        self.assertEqual(len(batches.listing()), 1)

    def test_two_workers_finish_a_batch_once(self):
        made = self.make()
        hermes = Hermes(rows={"s-1": set(), "s-2": set()})
        removal.begin([made["id"]], store.store_id(), hermes)
        entry = self.record()["pending"][made["id"]]
        self.assertTrue(removal._finish(made["id"], entry, hermes))
        self.assertTrue(removal._finish(made["id"], entry, hermes))  # a second copy of the plugin, a round behind
        self.assertEqual(self.record()["gone"], [made["id"]])

    def test_a_link_in_a_run_is_deleted_and_what_it_leads_to_is_not(self):
        made = self.make()
        outside = self.home / "keep-me.txt"
        outside.write_text("mine", encoding="utf-8")
        (self.batches / made["id"] / made["runs"][0]["folder"] / "game").symlink_to(self.home)
        (self.batches / made["id"] / "link.txt").symlink_to(outside)
        self.delete([made["id"]], Hermes())
        self.assertEqual(list(self.batches.iterdir()), [])
        self.assertEqual(outside.read_text(encoding="utf-8"), "mine")


if __name__ == "__main__":
    unittest.main()
