import argparse
import contextlib
import importlib.util
import io
import json
import os
import shutil
import sys
import tarfile
import unittest
from pathlib import Path
from unittest import mock

from backend.setup import first_run_store as store, studio_settings
from tests.support import isolated_home, throwaway_deps

TOP = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(TOP / "tools" / "dev"))
import state_files
import studio
import studio_inside
import studio_states
import studio_sync
import studio_ui


class Restore(unittest.TestCase):
    def setUp(self):
        base = isolated_home(self).base
        self.sandbox = base / "sandbox"
        self.home = self.sandbox / "hermes"
        self.profile = self.home / "profiles" / "hermretro"
        for owner, name, value in (
            (studio, "SANDBOX", self.sandbox),
            (studio, "HOME", self.home),
            (studio, "PROFILE", self.profile),
            (studio, "CONFIG", self.sandbox / "sandbox.json"),
            (studio_states, "SNAPSHOTS", self.sandbox / "snapshots"),
            (studio_states, "BROWSER_STATE", self.sandbox / "browser-state.json"),
        ):
            self.enterContext(mock.patch.object(owner, name, value))
        self.marker = self.profile / studio_settings.MARKER
        self.tombstone = self.home / "profiles" / ".deleted" / "hermretro"
        self.tools = self.enterContext(throwaway_deps(self.home / "hermretro")) / "toolchain"
        self.receipt = self.tools / "receipts" / "cli.json"

    def toolchain(self, linked_to=None):
        """The game tools: installed in the sandbox (packed with it), or a link to a folder outside it."""
        folder = linked_to or self.tools
        (folder / "receipts").mkdir(parents=True)
        (folder / "receipts" / "cli.json").write_text("{}")
        if linked_to:
            self.tools.parent.mkdir(parents=True, exist_ok=True)
            self.tools.symlink_to(linked_to, target_is_directory=True)

    def seeded(self, marker, verified):
        """A studio as the seed leaves it: marker and first-run record bound to its folders, the tool check passed."""
        self.marker.parent.mkdir(parents=True)
        self.tombstone.parent.mkdir(parents=True)
        self.tombstone.write_text("gone")
        self.marker.write_text(json.dumps({**marker, "incarnation": store.incarnation(self.profile)}))
        record = store.new(self.profile, "snapshot", legacy=True)
        record.update(
            profile=store.incarnation(self.profile),
            deletion=store.deletion_stamp(self.tombstone),
            deletion_path=str(self.tombstone),
            verified=store.tool_identity() if verified else None,
        )
        store.record_path().parent.mkdir(parents=True, exist_ok=True)
        store.save(record)
        return record

    def unpacked(self):
        """The same files in new folders, as a snapshot restore leaves them."""
        before = (store.incarnation(self.profile), store.deletion_stamp(self.tombstone))
        packed = self.sandbox / "packed"
        shutil.copytree(self.home, packed, symlinks=True)
        shutil.rmtree(self.home)
        packed.rename(self.home)
        self.assertNotEqual((store.incarnation(self.profile), store.deletion_stamp(self.tombstone)), before)

    def test_the_marker_and_the_record_name_the_restored_folders(self):
        self.toolchain()
        seeded = self.seeded({"made_by": "hermretro", "version": "1.0.0"}, verified=True)
        self.unpacked()
        self.assertNotEqual(store.tool_identity(), seeded["verified"], "unpacking gave the tools new stamps")
        studio_inside.rebind_studio(self.profile)
        marker = json.loads(self.marker.read_text())
        record = store.read()
        self.assertEqual(marker["incarnation"], store.incarnation(self.profile))
        self.assertEqual(marker["version"], "1.0.0")
        self.assertEqual(record["profile"], store.incarnation(self.profile))
        self.assertEqual(record["deletion"], store.deletion_stamp(self.tombstone))
        self.assertEqual(record["verified"], store.tool_identity())
        self.assertFalse(store.needs_repair(record))
        self.assertEqual(record["session"], seeded["session"])

    def test_tools_changed_since_their_check_still_need_repair(self):
        self.toolchain()
        self.seeded({"made_by": "hermretro"}, verified=True)
        self.receipt.write_text('{"version": "other"}')
        self.unpacked()
        studio_inside.rebind_studio(self.profile)
        self.assertTrue(store.needs_repair(store.read()))

    def test_a_linked_toolchain_keeps_its_check(self):
        shared = self.sandbox.parent / "real-toolchain"
        self.toolchain(linked_to=shared)
        seeded = self.seeded({"made_by": "hermretro"}, verified=True)
        self.unpacked()
        studio_inside.rebind_studio(self.profile)
        self.assertEqual(store.read()["verified"], seeded["verified"])
        self.assertFalse(store.needs_repair(store.read()))
        (shared / "receipts" / "cli.json").unlink()
        (shared / "receipts" / "cli.json").write_text("[]")
        studio_inside.rebind_studio(self.profile)
        self.assertTrue(store.needs_repair(store.read()), "tools replaced behind the link still show as changed")

    def test_tools_never_checked_stay_unchecked(self):
        self.seeded({"made_by": "hermretro"}, verified=False)
        self.unpacked()
        studio_inside.rebind_studio(self.profile)
        self.assertIsNone(store.read()["verified"])

    def test_a_marker_from_before_incarnations_is_left_as_it_is(self):
        self.seeded({"made_by": "hermretro"}, verified=False)
        data = json.loads(self.marker.read_text())
        del data["incarnation"]
        self.marker.write_text(json.dumps(data))
        studio_inside.rebind_studio(self.profile)
        self.assertNotIn("incarnation", json.loads(self.marker.read_text()))

    def test_a_sandbox_without_a_studio_is_untouched(self):
        studio_inside.rebind_studio(self.profile)
        self.assertFalse(self.home.exists())
        self.assertIsNone(store.read())

    def restore(self, rebind=None, made=True):
        """Restore a packed snapshot, the sandbox's processes stubbed; returns the calls in order. ``made`` is false
        for a sandbox a failed creation left."""
        snapshots = self.sandbox / "snapshots"
        snapshots.mkdir(parents=True)
        studio.write_settings({"ports": {"model": 1, "webapp": 2}, **({"token": "token"} if made else {})})
        (self.sandbox / "hermes-packed" / "hermes" / "profiles").mkdir(parents=True)
        (self.sandbox / "hermes-packed" / "hermes" / "plugins").mkdir()
        (self.sandbox / "hermes-packed" / "hermes" / "plugins" / "hermretro").symlink_to(self.sandbox / "seeder")
        with tarfile.open(snapshots / "builds.tar.gz", "w:gz") as archive:
            archive.add(self.sandbox / "hermes-packed" / "hermes", arcname="hermes")
        self.home.mkdir(parents=True)
        calls = []
        for step in ("stop", "stop_broker", "create"):
            self.enterContext(mock.patch.object(studio, step, lambda *args, step=step, **_: calls.append(step)))
        self.enterContext(mock.patch.object(studio, "up", lambda desktop, sync=True: calls.append(("up", sync))))
        self.enterContext(mock.patch.object(studio, "alive", return_value=False))
        link = self.home / "plugins" / "hermretro"
        self.enterContext(
            mock.patch.object(
                studio, "in_hermes", side_effect=rebind or (lambda flag: calls.extend([link.resolve(), flag]))
            )
        )
        studio_states.restore(snapshots / "builds.tar.gz", TOP)
        return calls

    def test_a_restore_links_this_checkout_then_rebinds_before_the_sandbox_starts_as_the_checkout_is(self):
        calls = self.restore()
        self.assertEqual(calls[-3:], [studio.TOP, "--rebind-studio", ("up", False)])
        self.assertTrue((self.home / "profiles").is_dir())

    def test_a_sandbox_a_failed_creation_left_is_made_before_the_snapshot_is_restored(self):
        calls = self.restore(made=False)
        self.assertEqual(calls[0], "create")
        self.assertEqual(calls[-1], ("up", False))
        self.assertTrue((self.home / "profiles").is_dir(), "the restored home is not there")

    def test_a_failed_rebind_says_how_to_go_on(self):
        failed = studio.StudioError("`hermes --run-module cProfile` failed in the sandbox: bad record")
        with self.assertRaises(studio.StudioError) as raised:
            self.restore(rebind=mock.Mock(side_effect=failed))
        self.assertIn("FIX: python tools/dev studio seed", str(raised.exception))

    def packed(self, archive_path):
        for step in ("call", "stop", "stop_broker", "up"):
            self.enterContext(mock.patch.object(studio, step))
        studio_states.pack(archive_path, TOP)

    def test_a_snapshot_is_packed_whole_under_its_name(self):
        (self.home / "profiles").mkdir(parents=True)
        (self.home / "installs").mkdir()
        archive_path = self.sandbox / "snapshots" / "states" / "builds.tar.gz"
        self.packed(archive_path)
        with tarfile.open(archive_path) as archive:
            self.assertEqual(archive.getnames(), ["hermes/profiles"])
        self.assertEqual(os.listdir(archive_path.parent), ["builds.tar.gz"])

    def test_a_pack_that_fails_leaves_the_snapshot_that_was_there(self):
        archive_path = self.sandbox / "snapshots" / "mine.tar.gz"
        archive_path.parent.mkdir(parents=True)
        archive_path.write_text("older")
        with self.assertRaises(OSError):
            self.packed(archive_path)  # no Hermes home to pack
        self.assertEqual(archive_path.read_text(), "older")


class StatesTest(unittest.TestCase):
    """Which states a command makes, restores and plays, with the sandbox itself faked."""

    def setUp(self):
        base = isolated_home(self).base
        self.folder, self.snapshots = base / "states", base / "sandbox" / "snapshots"
        self.folder.mkdir()
        self.made = self.snapshots / "states"
        self.tools, self.backend, self.did = "tools", "backend", []
        self.state("root", saved=True, steps=["wait Ready"])
        self.state("one", saved=True, steps=["say one"], **{"from": "root"})
        self.state("two", saved=True, steps=["say two"], **{"from": "root"})
        self.state("played", steps=["say live --no-wait"], **{"from": "one"})
        stamps = lambda paths, desktop=None: self.backend if paths == studio_sync.BACKEND else self.tools
        for owner, name, value in (
            (studio_states, "SNAPSHOTS", self.snapshots),
            (studio_states, "MADE", self.made),
            (studio_states, "held", None),
            (state_files, "read", lambda: self.read()),
            (studio_sync, "stamp", stamps),
            (studio_states, "restore", self.restore),
            (studio_states, "pack", self.pack),
            (studio_ui, "play", lambda steps: self.did.append(f"play {' / '.join(steps)}")),
            (studio, "clear_state", lambda: self.did.append("new sandbox")),
            (studio, "up", lambda desktop, sync=True: None),
        ):
            self.enterContext(mock.patch.object(owner, name, value))
        self.said = io.StringIO()
        self.enterContext(contextlib.redirect_stdout(self.said))

    def state(self, name, **fields):
        (self.folder / f"{name}.json").write_text(json.dumps({"shows": name, **fields}), encoding="utf-8")

    def read(self):
        return READ(self.folder)

    def restore(self, archive_path, desktop):
        studio_states.held = None
        self.did.append(f"restore {archive_path.relative_to(self.snapshots)}")

    def pack(self, archive_path, desktop, sync=True):
        archive_path.parent.mkdir(parents=True, exist_ok=True)
        archive_path.write_text("packed")
        self.did.append(f"pack {archive_path.relative_to(self.snapshots)}")

    def run_(self, command, *args, **kwargs):
        """One command: the state files read first, and nothing held from the command before."""
        studio_states.held, self.did = None, []
        command(studio_states.states(), *args, TOP, **kwargs)
        return self.did

    def test_a_state_asked_for_first_makes_its_chain_and_nothing_else(self):
        did = self.run_(studio_states.scenario, "one")
        self.assertEqual(
            did, ["new sandbox", "play wait Ready", "pack states/root.tar.gz", "play say one", "pack states/one.tar.gz"]
        )
        self.assertEqual(sorted(os.listdir(self.made)), ["one.json", "one.tar.gz", "root.json", "root.tar.gz"])
        self.assertIn("scenario one ready", self.said.getvalue())

    def test_a_state_that_is_current_is_restored(self):
        self.run_(studio_states.scenario, "one")
        self.assertEqual(self.run_(studio_states.scenario, "one"), ["restore states/one.tar.gz"])
        self.assertEqual(self.run_(studio_states.load, "one"), ["restore states/one.tar.gz"])

    def test_a_played_state_restores_the_one_it_starts_from_then_plays(self):
        self.run_(studio_states.scenario, "one")
        did = self.run_(studio_states.scenario, "played", before_steps=lambda: self.did.append("before"))
        self.assertEqual(did, ["restore states/one.tar.gz", "before", "play say live --no-wait"])
        self.assertEqual(sorted(os.listdir(self.made)), ["one.json", "one.tar.gz", "root.json", "root.tar.gz"])

    def test_an_edited_state_is_made_again_from_the_one_before_it(self):
        self.run_(studio_states.scenario, "one")
        self.state("one", saved=True, steps=["say one, again"], **{"from": "root"})
        did = self.run_(studio_states.scenario, "one")
        self.assertEqual(did, ["restore states/root.tar.gz", "play say one, again", "pack states/one.tar.gz"])

    def test_what_a_state_shows_and_another_state_file_leave_it_current(self):
        self.run_(studio_states.scenario, "one")
        (self.folder / "one.json").write_text(
            json.dumps({"shows": "reworded", "saved": True, "steps": ["say one"], "from": "root"})
        )
        self.state("three", saved=True, steps=["say three"], **{"from": "one"})
        self.assertEqual(self.run_(studio_states.scenario, "one"), ["restore states/one.tar.gz"])

    def test_other_tools_or_an_edited_state_above_make_the_chain_again(self):
        self.run_(studio_states.scenario, "one")
        self.tools = "other tools"
        self.assertEqual(len(self.run_(studio_states.scenario, "one")), 5)
        self.state("root", saved=True, steps=["wait Readier"])
        self.assertEqual(len(self.run_(studio_states.scenario, "one")), 5)

    def test_a_backend_or_hermes_change_keeps_a_state_and_says_so(self):
        self.run_(studio_states.scenario, "one")
        self.backend = "another backend"
        self.assertEqual(self.run_(studio_states.scenario, "one"), ["restore states/one.tar.gz"])
        self.assertIn("since one was made; it stays as made until `studio seed`", self.said.getvalue())

    def test_a_make_that_fails_leaves_nothing_taken_for_the_state(self):
        self.run_(studio_states.scenario, "one")
        self.state("one", saved=True, steps=["say one, again"], **{"from": "root"})
        failed = mock.patch.object(studio_ui, "play", side_effect=studio.StudioError("step 'say one, again': no box"))
        with failed, self.assertRaises(studio.StudioError) as raised:
            self.run_(studio_states.scenario, "one")
        self.assertIn(f"{state_files.FOLDER / 'one.json'}: step 'say one, again': no box", str(raised.exception))
        self.assertEqual(sorted(os.listdir(self.made)), ["root.json", "root.tar.gz"])
        self.assertEqual(len(self.run_(studio_states.scenario, "one")), 3)

    def test_a_state_edited_while_it_is_made_is_not_recorded(self):
        def edited(archive_path, desktop, sync=True):
            self.pack(archive_path, desktop)
            self.state("root", saved=True, steps=["wait Readier"])

        with mock.patch.object(studio_states, "pack", edited), self.assertRaises(studio.StudioError) as raised:
            self.run_(studio_states.scenario, "root")
        self.assertIn("what makes root changed while it was made", str(raised.exception))
        self.assertEqual(os.listdir(self.made), ["root.tar.gz"])
        self.assertFalse(studio_states.current(studio_states.states(), "root"))

    def test_an_archive_without_its_stamp_is_made_again(self):
        self.made.mkdir(parents=True)
        (self.made / "root.tar.gz").write_text("half made")
        self.assertEqual(self.run_(studio_states.scenario, "root")[0], "new sandbox")

    def test_a_check_runs_before_the_state_is_saved(self):
        self.state("root", saved=True, steps=["wait Ready"], check="built")
        with mock.patch.dict(studio_states.CHECKS, {"built": lambda: self.did.append("check")}):
            did = self.run_(studio_states.scenario, "root")
        self.assertEqual(did[-2:], ["check", "pack states/root.tar.gz"])

    def test_a_seed_makes_every_saved_state_again_each_from_the_one_it_starts_from(self):
        self.run_(studio_states.scenario, "one")
        did = self.run_(studio_states.seed)
        self.assertEqual(
            did,
            ["new sandbox", "play wait Ready", "pack states/root.tar.gz", "play say one", "pack states/one.tar.gz",
             "restore states/root.tar.gz", "play say two", "pack states/two.tar.gz"],
        )  # fmt: skip

    def test_ensure_makes_what_the_named_states_start_from_and_restores_nothing(self):
        did = self.run_(studio_states.ensure, ["played", "one", "two"])
        self.assertEqual([step for step in did if step.startswith("pack")][-1], "pack states/two.tar.gz")
        self.assertEqual(self.run_(studio_states.ensure, ["played", "one", "two"]), [])

    def test_a_snapshot_saved_by_hand_is_loaded_as_it_is_and_no_make_touches_it(self):
        self.snapshots.mkdir(parents=True)
        for name in ("mine", "one"):
            (self.snapshots / f"{name}.tar.gz").write_text("by hand")
        self.assertEqual(self.run_(studio_states.load, "mine"), ["restore mine.tar.gz"])
        self.assertEqual(self.run_(studio_states.load, "one"), ["restore one.tar.gz"])
        self.run_(studio_states.seed)
        self.assertEqual(self.run_(studio_states.scenario, "one"), ["restore states/one.tar.gz"])
        self.assertEqual((self.snapshots / "one.tar.gz").read_text(), "by hand")
        self.assertEqual(studio_states.snapshots(), ["mine", "one"])

    def test_load_plays_nothing_and_says_what_there_is(self):
        with self.assertRaises(studio.StudioError) as raised:
            self.run_(studio_states.load, "played")
        self.assertIn("FIX: python tools/dev studio scenario played", str(raised.exception))
        with self.assertRaises(studio.StudioError) as raised:
            self.run_(studio_states.load, "nothing")
        self.assertIn("no snapshot 'nothing' (there: one, root, two)", str(raised.exception))

    def test_a_scenario_that_is_no_state_is_refused(self):
        with self.assertRaises(studio.StudioError) as raised:
            studio_states.named(studio_states.states(), "nothing")
        self.assertIn("one of: one, played, root, two", str(raised.exception))

    def test_a_step_that_is_no_ui_line_and_a_check_that_is_none_name_their_file(self):
        self.state("one", saved=True, steps=["resize wide"], **{"from": "root"})
        with self.assertRaises(studio.StudioError) as raised:
            studio_states.states()
        self.assertIn(f"{state_files.FOLDER / 'one.json'}: step 'resize wide'", str(raised.exception))
        self.state("one", saved=True, check="nothing", **{"from": "root"})
        with self.assertRaises(studio.StudioError) as raised:
            studio_states.states()
        self.assertIn("one.json: no check 'nothing'", str(raised.exception))

    def test_a_state_file_that_does_not_read_stops_the_command(self):
        (self.folder / "one.json").write_text("{")
        with self.assertRaises(studio.StudioError) as raised:
            studio_states.states()
        self.assertIn(str(self.folder / "one.json"), str(raised.exception))


class CommandOrderTest(unittest.TestCase):
    """A command that plays states syncs the checkout, reads the files, and only then takes the slot."""

    def setUp(self):
        spec = importlib.util.spec_from_file_location("dev_cli", TOP / "tools" / "dev" / "__main__.py")
        self.cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(self.cli)
        self.did = []
        self.found = {"builds": {"saved": True}}

        @contextlib.contextmanager
        def taken(desktop):
            self.did.append("take the slot")
            yield

        for owner, name, value in (
            (studio_sync, "sync_checkout", lambda: self.did.append("sync")),
            (studio_states, "states", self.states),
            (studio, "taken", taken),
            (studio_states, "scenario", lambda found, name, desktop: self.did.append(f"scenario {name}")),
            (studio_states, "seed", lambda found, desktop: self.did.append("seed")),
            (studio_states, "load", lambda found, name, desktop: self.did.append(f"load {name}")),
            (self.cli.mockup, "shoot", lambda folder, desktop, found, **asked: self.did.append(asked["states"])),
        ):
            self.enterContext(mock.patch.object(owner, name, value))
        self.enterContext(contextlib.redirect_stdout(io.StringIO()))

    def states(self):
        self.did.append("read")
        if isinstance(self.found, Exception):
            raise self.found
        return self.found

    def studio(self, verb, name=None):
        return self.cli.cmd_studio(argparse.Namespace(verb=verb, name=name, desktop=str(TOP)))

    def test_each_syncs_then_reads_then_takes_the_slot(self):
        for verb, name, last in (
            ("scenario", "builds", "scenario builds"),
            ("load", "mine", "load mine"),
            ("seed", None, "seed"),
        ):
            with self.subTest(verb=verb):
                self.did.clear()
                self.studio(verb, name)
                self.assertEqual(self.did, ["sync", "read", "take the slot", last])

    def test_state_files_that_do_not_read_or_a_name_that_is_no_state_leave_the_slot_alone(self):
        with self.assertRaises(studio.StudioError):
            self.studio("scenario", "nothing")
        self.found = studio.StudioError("states/builds.json: `sevad` is not a key of a state")
        with self.assertRaises(studio.StudioError):
            self.studio("seed")
        self.assertNotIn("take the slot", self.did)

    def test_a_mockup_round_checks_its_states_before_it_takes_the_slot(self):
        folder = isolated_home(self).base / "round"
        folder.mkdir()
        (folder / "round.json").write_text(json.dumps({"states": ["builds", "nothing"]}))
        asked = argparse.Namespace(
            folder=str(folder), desktop=str(TOP), states=None, widths=None, themes=None, only=None
        )
        with self.assertRaises(studio.StudioError):
            self.cli.cmd_mockup(asked)
        self.assertEqual(self.did, ["sync", "read"])
        asked.states = "builds"
        self.cli.cmd_mockup(asked)
        self.assertEqual(self.did[-2:], ["take the slot", ["builds"]])


READ = state_files.read
