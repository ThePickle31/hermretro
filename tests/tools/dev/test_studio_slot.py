import contextlib
import io
import json
import shutil
import sys
import tempfile
import threading
import unittest
from pathlib import Path
from unittest import mock

TOP = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(TOP / "tools" / "dev"))
import studio
import studio_slot


class Pool(unittest.TestCase):
    def setUp(self):
        self.base = Path(tempfile.mkdtemp()).resolve()
        self.addCleanup(shutil.rmtree, self.base, ignore_errors=True)
        self.pool = self.base / "pool"
        self.enterContext(mock.patch.object(studio_slot, "POOL", self.pool))

    def checkout(self, name):
        folder = self.base / name
        (folder / "desktop").mkdir(parents=True)
        (folder / "plugin.yaml").write_text("name: hermretro\n")
        (folder / "__init__.py").write_text("")
        (folder / "desktop" / "plugin.js").write_text("")
        return folder

    def slot(self, number, holder=None):
        slot = self.pool / str(number)
        slot.mkdir(parents=True)
        if holder:
            studio_slot.record(slot, holder)
        return slot


class PathTest(Pool):
    def test_the_first_sandbox_is_slot_one_and_nothing_is_made(self):
        self.assertEqual(studio_slot.path(self.checkout("a")), self.pool / "1")
        self.assertFalse(self.pool.exists())

    def test_a_checkout_finds_the_slot_it_holds_past_free_ones(self):
        mine = self.checkout("a")
        self.slot(1)
        held = self.slot(2, mine)
        self.assertEqual(studio_slot.path(mine), held)

    def test_a_new_checkout_gets_the_lowest_free_slot(self):
        self.slot(1, self.checkout("a"))
        free = self.slot(2)
        self.slot(3)
        self.assertEqual(studio_slot.path(self.checkout("b")), free)

    def test_a_removed_checkout_frees_its_slot(self):
        gone = self.checkout("a")
        slot = self.slot(1, gone)
        self.assertEqual(studio_slot.holder(slot), gone)
        shutil.rmtree(gone)
        self.assertIsNone(studio_slot.holder(slot))
        self.assertEqual(studio_slot.path(self.checkout("b")), slot)

    def test_every_slot_held_means_the_next_number(self):
        self.slot(1, self.checkout("a"))
        self.slot(3, self.checkout("b"))
        (self.pool / "3.lock").write_text("")
        self.assertEqual(studio_slot.path(self.checkout("c")), self.pool / "4")

    def test_a_damaged_record_reads_as_free(self):
        slot = self.slot(1)
        (slot / studio_slot.RECORD).write_text("{")
        self.assertIsNone(studio_slot.holder(slot))


class LockTest(Pool):
    def test_a_second_command_waits_for_the_first(self):
        slot = self.pool / "1"
        order = []
        inside, done = threading.Event(), threading.Event()

        def first():
            with studio_slot.locked(slot):
                inside.set()
                done.wait(5)
                order.append("first ends")

        def second():
            with mock.patch.object(sys, "stderr"), studio_slot.locked(slot):
                order.append("second starts")

        one = threading.Thread(target=first)
        one.start()
        self.assertTrue(inside.wait(5))
        two = threading.Thread(target=second)
        two.start()
        two.join(0.2)
        self.assertTrue(two.is_alive(), "the second command got in while the first held the slot")
        done.set()
        one.join(5)
        two.join(5)
        self.assertEqual(order, ["first ends", "second starts"])
        self.assertFalse(slot.exists(), "locking a slot does not create its folder")


class Holding(Pool):
    def setUp(self):
        super().setUp()
        self.mine = self.checkout("mine")
        self.sandbox = self.pool / "1"
        self.desktop = self.base / "hermes-agent" / "apps" / "desktop"
        self.desktop.mkdir(parents=True)
        self.stopped = []
        for name, value in (
            ("TOP", self.mine),
            ("SANDBOX", self.sandbox),
            ("HOME", self.sandbox / "hermes"),
            ("PROFILE", self.sandbox / "hermes" / "profiles" / "hermretro"),
            ("CONFIG", self.sandbox / "sandbox.json"),
            ("PROCESSES", self.sandbox / "processes.json"),
            ("down", lambda: self.stopped.append(studio_slot.holder(self.sandbox))),
        ):
            self.enterContext(mock.patch.object(studio, name, value))
        self.enterContext(mock.patch.object(studio.shutil, "which", return_value="/usr/bin/hermes"))


class TakenTest(Holding):
    def test_a_free_slot_is_stopped_before_it_is_recorded(self):
        gone = self.checkout("gone")
        self.slot(1, gone)
        shutil.rmtree(gone)
        with studio.taken(self.desktop):
            self.assertEqual(self.stopped, [None], "what the removed checkout left is stopped while the slot is free")
            self.assertTrue(studio_slot.holds(self.sandbox, self.mine))

    def test_a_slot_it_holds_is_left_running(self):
        self.slot(1, self.mine)
        with studio.taken(self.desktop):
            self.assertEqual(self.stopped, [])

    def test_a_slot_another_checkout_took_meanwhile_is_refused(self):
        other = self.checkout("other")
        self.slot(1, other)
        with self.assertRaises(studio.StudioError) as refused, studio.taken(self.desktop):
            self.fail("ran in a slot another checkout holds")
        self.assertIn(str(other), str(refused.exception))
        self.assertTrue(str(refused.exception).endswith("FIX: run the command again"))
        self.assertEqual(self.stopped, [])
        self.assertTrue(studio_slot.holds(self.sandbox, other))

    def test_a_checkout_that_took_another_slot_meanwhile_does_not_take_a_second(self):
        self.slot(1)
        self.slot(2, self.mine)
        with self.assertRaises(studio.StudioError) as refused, studio.taken(self.desktop):
            self.fail("took a second slot")
        self.assertTrue(str(refused.exception).endswith("FIX: run the command again"))
        self.assertEqual(self.stopped, [])
        self.assertIsNone(studio_slot.holder(self.sandbox))

    def test_no_other_slot_changes_hands_while_this_one_is_stopped(self):
        waiting, seen = threading.Event(), []

        def another_claim():
            with mock.patch.object(sys, "stderr", mock.Mock(write=lambda text: waiting.set())), studio_slot.claiming():
                seen.append(studio_slot.holder(self.sandbox))

        claim = threading.Thread(target=another_claim)

        def down():
            claim.start()
            waiting.wait(5)

        with mock.patch.object(studio, "down", down), studio.taken(self.desktop):
            pass
        claim.join(5)
        self.assertEqual(seen, [self.mine], "another claim ran before this slot was recorded")

    def test_keys_in_the_hermes_source_stop_it_before_the_slot_is_touched(self):
        (self.desktop.parents[1] / ".env").write_text("KEY=1\n")
        with self.assertRaises(studio.StudioError) as refused, studio.taken(self.desktop):
            self.fail("ran with Hermes's own keys in reach")
        self.assertIn("FIX: move them to ~/.hermes/.env", str(refused.exception))
        self.assertEqual(studio_slot.slots(), [])

    def test_keys_that_appear_while_it_waits_for_the_slot_still_stop_it(self):
        self.keys_appear_behind(studio_slot.locked(self.sandbox))

    def test_keys_that_appear_while_it_waits_for_another_claim_still_stop_it(self):
        self.keys_appear_behind(studio_slot.claiming())

    def keys_appear_behind(self, lock):
        waiting, outcome = threading.Event(), []

        def command():
            with mock.patch.object(sys, "stderr", mock.Mock(write=lambda text: waiting.set())):
                try:
                    with studio.taken(self.desktop):
                        outcome.append("ran")
                except studio.StudioError as error:
                    outcome.append(str(error))

        with lock:
            queued = threading.Thread(target=command)
            queued.start()
            self.assertTrue(waiting.wait(5), "the command did not wait")
            (self.desktop.parents[1] / ".env").write_text("KEY=1\n")
        queued.join(5)
        self.assertEqual(len(outcome), 1)
        self.assertIn("FIX: move them to ~/.hermes/.env", outcome[0])
        self.assertEqual(self.stopped, [])
        self.assertIsNone(studio_slot.holder(self.sandbox))


class StopBrokerTest(unittest.TestCase):
    def setUp(self):
        self.signals = []
        self.enterContext(mock.patch.object(studio.os, "kill", lambda pid, sent: self.signals.append((pid, sent))))
        self.enterContext(mock.patch.object(studio.time, "sleep", lambda seconds: None))

    def test_it_returns_only_once_the_broker_is_gone(self):
        seen = iter([[4242], [4242], [4242], []])
        with mock.patch.object(studio, "brokers", lambda: next(seen)):
            studio.stop_broker()
        self.assertEqual(self.signals, [(4242, studio.signal.SIGTERM)])
        self.assertEqual(list(seen), [], "it stopped looking while the broker was still there")

    def test_a_listing_that_failed_is_not_a_broker_that_is_gone(self):
        failed = mock.Mock(returncode=1, stdout="", stderr="ps: out of memory")
        with mock.patch.object(studio.subprocess, "run", return_value=failed):
            with self.assertRaises(studio.StudioError) as refused:
                studio.stop_broker()
        self.assertIn("FIX: run `ps -A`", str(refused.exception))

    def test_a_broker_that_stays_fails_with_what_to_look_at(self):
        with mock.patch.object(studio, "brokers", lambda: [4242]), self.assertRaises(studio.StudioError) as failed:
            studio.stop_broker(timeout=0)
        self.assertIn("FIX: look at it (ps -ww -p 4242)", str(failed.exception))


class HeldTest(Holding):
    def test_a_slot_it_does_not_hold_is_not_up(self):
        self.slot(1)
        with self.assertRaises(studio.StudioError) as refused, studio.held():
            self.fail("drove a slot it does not hold")
        self.assertEqual(str(refused.exception), "the sandbox is not up\nFIX: python tools/dev studio up")

    def test_a_reset_leaves_the_slot_free_and_its_lock_in_place(self):
        slot = self.slot(1, self.mine)
        (slot / "hermes").mkdir()
        with studio.held():
            studio.reset()
        self.assertFalse(slot.exists())
        self.assertEqual(studio_slot.path(self.checkout("b")), slot)
        self.assertTrue((self.pool / "1.lock").is_file())


class LinkTest(Holding):
    def test_both_plugin_links_point_at_this_checkout(self):
        seeder = self.checkout("seeder")
        links = [home / "plugins" / "hermretro" for home in (studio.HOME, studio.PROFILE)]
        for link in links:
            link.parent.mkdir(parents=True)
            link.symlink_to(seeder, target_is_directory=True)
        shutil.rmtree(seeder)
        studio.link_checkout()
        self.assertEqual([link.resolve() for link in links], [self.mine, self.mine])


class CreateTest(Holding):
    def test_what_a_failed_try_left_is_cleared_before_it_creates_again(self):
        self.slot(1, self.mine)
        left = studio.HOME / "plugins" / "hermretro"
        left.parent.mkdir(parents=True)
        left.symlink_to(self.mine, target_is_directory=True)
        (studio.HOME / "installs").mkdir()
        (self.sandbox / "snapshots").mkdir()
        seen = {}

        def first_step(flag):
            seen.update(link=left.is_symlink(), installs=(studio.HOME / "installs").is_dir())
            raise studio.StudioError("stop here")

        with mock.patch.object(studio, "in_hermes", first_step), self.assertRaises(studio.StudioError):
            studio.create()
        self.assertEqual(seen, {"link": False, "installs": True})
        self.assertTrue(studio_slot.holds(self.sandbox, self.mine))
        self.assertEqual(json.loads((self.sandbox / studio_slot.RECORD).read_text())["checkout"], str(self.mine))

    def test_a_sandbox_made_again_keeps_its_ports_and_the_webapp_hermes_was_asked_for(self):
        self.slot(1, self.mine)
        ports = {"model": 4001, "webapp": 4002}
        asked = {"hermes": "/hermes-agent", "commit": "one"}
        studio.write_settings({"ports": ports, "token": "older", "webapp": asked})
        for owner, name, value in (
            (studio, "in_hermes", lambda flag: studio.PROFILE.mkdir(parents=True)),
            (studio, "run_hermes", mock.Mock()),
            (studio, "free_port", mock.Mock(side_effect=AssertionError("it chose other ports"))),
            (studio.hermes, "hermes_root", lambda: self.base),
        ):
            self.enterContext(mock.patch.object(owner, name, value))
        with contextlib.redirect_stdout(io.StringIO()):
            studio.create()
        self.assertEqual(studio.settings()["ports"], ports)
        self.assertEqual(studio.settings()["webapp"], asked)
        self.assertNotEqual(studio.settings()["token"], "older")
        self.assertEqual((self.sandbox / "model.port").read_text(), "4001")

    def test_a_creation_that_fails_keeps_the_ports_and_is_still_to_be_made(self):
        self.slot(1, self.mine)
        ports = {"model": 4001, "webapp": 4002}
        studio.write_settings({"ports": ports, "token": "older", "endpoint": studio.ENDPOINT})
        failed = mock.patch.object(studio, "in_hermes", side_effect=studio.StudioError("hermes failed"))
        with failed, contextlib.redirect_stdout(io.StringIO()), self.assertRaises(studio.StudioError):
            studio.create()
        self.assertEqual(studio.settings(), {"ports": ports})

    def test_a_clearing_that_stops_partway_has_kept_the_ports(self):
        self.slot(1, self.mine)
        ports = {"model": 4001, "webapp": 4002}
        studio.write_settings({"ports": ports, "token": "older"})
        (self.sandbox / "logs").mkdir()
        with mock.patch.object(studio, "remove", side_effect=OSError("busy")), self.assertRaises(OSError):
            studio.clear_state()
        self.assertEqual(studio.settings(), {"ports": ports})
        self.assertEqual(sorted(path.name for path in self.sandbox.iterdir()), ["logs", "sandbox.json", "slot.json"])
