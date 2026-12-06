"""Deleting batches (backend/benchmark/removal.py): out of the history at once, every one asked or none, never one
that runs or whose chat Hermes is busy with; then its chats and its folder for good, the folder only once every chat
is gone."""

import json
import sys
import threading
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from backend.benchmark import batches, removal, store  # noqa: E402 - the repository root goes on sys.path first
from tests.support import isolated_home  # noqa: E402

OPUS = {"provider": "claude-sub", "model": "claude-opus-5-5[1m]"}
GPT = {"provider": "openai-codex", "model": "gpt-6.1-sol"}


class Gateway:
    """Hermes's chats as removal.py asks for them: ``chats`` are in its store, ``busy`` refused, ``stuck`` not
    deleted."""

    def __init__(self, chats=(), busy=False, stuck=()):
        self.chats = set(chats)
        self.busy = busy
        self.stuck = set(stuck)
        self.asked_busy = []

    def chats_busy(self, sessions):
        self.asked_busy.append(list(sessions))
        return self.busy

    def delete_chat(self, session):
        if session in self.stuck:
            return False
        self.chats.discard(session)
        return True


class Removal(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).home
        self.batches = self.home / "benchmark" / "batch"
        self.announced = []

    def make(self, state="finished", sessions=("s-1", "s-2")):
        made = batches.create("a" * 16, {"name": None, "text": "Make a game."}, [OPUS, GPT], "high", 300)
        for run, session in zip(made["runs"], sessions, strict=False):
            batches.write_run(made["id"], run["folder"], batches.RUN, {"session": session})
            batches.write_prompt(made["id"], run["folder"], "Make a game.")
        batches.update(made["id"], lambda body: body.update(state=state))
        return made

    def delete(self, ids, gateway):
        taken = removal.begin(ids, gateway)
        removal.resume(gateway, self.announced.append)
        for thread in threading.enumerate():
            if thread.name == "hermretro-benchmark-delete":
                thread.join(10)
        return taken

    def refused(self, code, ids, gateway):
        with self.assertRaises(store.StoreError) as raised:
            removal.begin(ids, gateway)
        self.assertEqual(raised.exception.code, code)

    def test_a_batch_its_runs_and_their_chats_go_for_good(self):
        made, other = self.make(), self.make(sessions=("s-3",))
        gateway = Gateway(chats={"s-1", "s-2", "s-3"})
        self.assertEqual(self.delete([made["id"]], gateway), [made["id"]])
        self.assertEqual(gateway.chats, {"s-3"})
        self.assertEqual(sorted(path.name for path in self.batches.iterdir()), [other["id"]])
        self.assertEqual([batch["id"] for batch in batches.listing()], [other["id"]])
        self.assertEqual(self.announced, [{"batch": made["id"], "deleted": True}])

    def test_several_batches_are_deleted_in_one_ask(self):
        first, second = self.make(sessions=("s-1",)), self.make(sessions=("s-2",))
        gateway = Gateway(chats={"s-1", "s-2"})
        self.delete([first["id"], second["id"]], gateway)
        self.assertEqual((list(self.batches.iterdir()), gateway.chats), ([], set()))
        self.assertEqual(gateway.asked_busy, [["s-1", "s-2"]])

    def test_a_held_chat_is_deleted_and_let_go_and_the_resets_list_is_kept(self):
        made = self.make(sessions=())
        folder = made["runs"][0]["folder"]
        batches.hold_session(made["id"], "late", folder)
        batches.hold_session("2001-01-01_00-00-00", "another", "01-x")
        reset = self.home / "benchmark" / batches.RESET_HELD
        reset.write_text(json.dumps({"version": 1, "sessions": {"old": [made["id"], folder]}}), encoding="utf-8")
        gateway = Gateway(chats={"late", "old", "another"})
        self.delete([made["id"]], gateway)
        self.assertEqual(gateway.chats, {"another"})
        held = json.loads((self.home / "benchmark" / batches.HELD).read_text(encoding="utf-8"))["sessions"]
        self.assertEqual(held, {"another": ["2001-01-01_00-00-00", "01-x"]})
        self.assertIn("old", json.loads(reset.read_text(encoding="utf-8"))["sessions"])

    def test_a_batch_that_runs_is_refused_and_nothing_changes(self):
        ended, running = self.make(), self.make(state="running")
        self.refused("BATCH_RUNNING", [ended["id"], running["id"]], Gateway())
        batches.update(running["id"], lambda body: body.update(state="stopped"))
        batches.set_active(running["id"])  # its driver has not let go yet
        self.refused("BATCH_RUNNING", [running["id"]], Gateway())
        self.assertEqual(sorted(path.name for path in self.batches.iterdir()), sorted([ended["id"], running["id"]]))

    def test_a_chat_hermes_is_busy_with_refuses_the_delete(self):
        made = self.make()
        self.refused("CHATS_BUSY", [made["id"]], Gateway(busy=True))
        self.assertEqual([batch["id"] for batch in batches.listing()], [made["id"]])

    def test_every_batch_asked_is_one_there_or_none_is_deleted(self):
        made = self.make()
        self.refused("BATCH_UNKNOWN", [made["id"], "2001-01-01_00-00-00"], Gateway())
        for ids in ([], [made["id"], made["id"]], ["../" + made["id"]], made["id"], [None]):
            self.refused("INVALID_ARGUMENTS", ids, Gateway())
        self.assertEqual([batch["id"] for batch in batches.listing()], [made["id"]])

    def test_a_chat_hermes_does_not_delete_keeps_the_folder_until_a_later_read(self):
        made = self.make()
        batches.hold_session(made["id"], "s-2", made["runs"][1]["folder"])
        gateway = Gateway(chats={"s-1", "s-2"}, stuck={"s-2"})
        self.delete([made["id"]], gateway)
        self.assertEqual(batches.listing(), [])  # out of the history at once
        self.assertEqual([path.name.startswith(".deleting-") for path in self.batches.iterdir()], [True])
        self.assertIn("s-2", batches.held())  # still under its run's rules
        self.assertEqual(self.announced, [])
        gateway.stuck.clear()
        removal.resume(gateway, self.announced.append)
        for thread in threading.enumerate():
            if thread.name == "hermretro-benchmark-delete":
                thread.join(10)
        self.assertEqual((list(self.batches.iterdir()), gateway.chats, batches.held()), ([], set(), {}))
        self.assertEqual(self.announced, [{"batch": made["id"], "deleted": True}])

    def test_a_link_in_a_run_is_deleted_and_what_it_leads_to_is_not(self):
        made = self.make()
        outside = self.home / "keep-me.txt"
        outside.write_text("mine", encoding="utf-8")
        (self.batches / made["id"] / made["runs"][0]["folder"] / "game").symlink_to(self.home)
        (self.batches / made["id"] / "link.txt").symlink_to(outside)
        self.delete([made["id"]], Gateway())
        self.assertEqual(list(self.batches.iterdir()), [])
        self.assertEqual(outside.read_text(encoding="utf-8"), "mine")


if __name__ == "__main__":
    unittest.main()
