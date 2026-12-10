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

from backend.hermes import api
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

    def test_each_home_that_is_there_is_told_once_to_borrow_no_login(self):
        configs = {self.home: {"auth": {"adopt_external_logins": True}}, self.profile: {"model": {}}}
        written = []
        self.enterContext(mock.patch.object(api, "read_profile_config", lambda home: configs[home]))
        self.enterContext(mock.patch.object(api, "write_profile_config_key", lambda *args: written.append(args)))
        self.home.mkdir(parents=True)
        studio_inside.own_logins(self.home, self.profile)
        self.assertEqual(written, [(self.home, "auth.adopt_external_logins", False)], "no studio profile yet")
        self.profile.mkdir(parents=True)
        configs[self.home] = {"auth": {"adopt_external_logins": False}}
        del written[:]
        studio_inside.own_logins(self.home, self.profile)
        self.assertEqual(written, [(self.profile, "auth.adopt_external_logins", False)])

    def test_a_sandbox_without_a_studio_is_untouched(self):
        studio_inside.rebind_studio(self.profile)
        self.assertFalse(self.home.exists())
        self.assertIsNone(store.read())

    def restore(self, rebind=None, made=True, state=None, turn=False):
        """Restore a packed snapshot, the sandbox's processes stubbed; returns the calls in order. ``made`` is false
        for a sandbox a failed creation left."""
        snapshots = self.sandbox / "snapshots"
        snapshots.mkdir(parents=True)
        studio.write_settings({"ports": {"model": 1, "webapp": 2}, **({"token": "token"} if made else {})})
        (self.sandbox / "hermes-packed" / "hermes" / "profiles" / "hermretro").mkdir(parents=True)
        (self.sandbox / "hermes-packed" / "hermes" / "profiles" / "hermretro" / "config.yaml").write_text("made")
        (self.sandbox / "hermes-packed" / "hermes" / "profiles" / "note").write_text("made")
        (self.sandbox / "hermes-packed" / "hermes" / "plugins").mkdir()
        (self.sandbox / "seeder").mkdir()
        (self.sandbox / "hermes-packed" / "hermes" / "plugins" / "hermretro").symlink_to(self.sandbox / "seeder")
        with tarfile.open(snapshots / "builds.tar.gz", "w:gz") as archive:
            archive.add(self.sandbox / "hermes-packed" / "hermes", arcname="hermes")
        self.home.mkdir(parents=True)
        calls = self.calls = []
        for step in ("stop", "stop_broker", "create", "release"):
            self.enterContext(mock.patch.object(studio, step, lambda *args, step=step, **_: calls.append(step)))
        self.enterContext(mock.patch.object(studio, "up", lambda desktop, sync=True: calls.append(("up", sync))))
        self.enterContext(mock.patch.object(studio, "alive", return_value=turn))
        link = self.home / "plugins" / "hermretro"
        self.enterContext(
            mock.patch.object(
                studio, "in_hermes", side_effect=rebind or (lambda flag: calls.extend([link.resolve(), flag]))
            )
        )
        (self.home / "kept").write_text("the home before the restore")
        studio_states.restore(snapshots / "builds.tar.gz", TOP, state=state and {"file": "next.json", **state})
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

    def test_a_state_takes_away_and_writes_in_the_home_it_starts_from_before_hermes_runs_on_it(self):
        state = {"remove": ["profiles/hermretro"], "write": {"profiles/note": "{"}}
        seen = []
        self.restore(rebind=lambda flag: seen.append(sorted(os.listdir(self.home / "profiles"))), state=state)
        self.assertEqual(seen, [["note"]])
        self.assertEqual((self.home / "profiles" / "note").read_text(), "{")

    def test_a_state_reaches_nothing_through_a_link_and_only_what_is_there(self):
        for state, said in (
            ({"remove": [], "write": {"plugins/hermretro/__init__.py": ""}}, "is not a folder of the home"),
            ({"remove": ["plugins/hermretro/__init__.py"], "write": {}}, "is not a folder of the home"),
            ({"remove": [], "write": {"profiles/hermretro/config.yaml/more": ""}}, "is not a folder of the home"),
            ({"remove": [], "write": {"plugins/hermretro": ""}}, "a link or a folder, not a file to write over"),
            ({"remove": [], "write": {"profiles": ""}}, "a link or a folder, not a file to write over"),
            ({"remove": [], "write": {"installs": ""}}, "installs: not in the home it starts from"),
            ({"remove": [], "write": {"profiles/games.json": ""}}, "not in the home it starts from"),
            ({"remove": ["profiles/other"], "write": {}}, "not in the home it starts from"),
        ):
            with self.subTest(state=state), self.assertRaises(studio.StudioError) as raised:
                shutil.rmtree(self.sandbox, ignore_errors=True)
                self.restore(state=state, turn=True)
            self.assertIn(said, str(raised.exception))
            self.assertIn("next.json", str(raised.exception))
            self.assertEqual(self.calls, [], "the sandbox that was running is not as it was")
            self.assertEqual(os.listdir(self.home), ["kept"], "the home that was there is not as it was")
            self.assertEqual(os.listdir(self.sandbox / "seeder"), [])

    def test_a_state_takes_away_a_link_and_leaves_what_it_names(self):
        self.restore(state={"remove": ["plugins/hermretro"], "write": {}})
        self.assertTrue((self.sandbox / "seeder").is_dir())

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
            (studio_sync, "sync_checkout", lambda: None),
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

    def restore(self, archive_path, desktop, sync=False, state=None):
        studio_states.held = None
        changed = f" without {', '.join(state['remove'])}" if state else ""
        self.did.append(f"restore {archive_path.relative_to(self.snapshots)}{changed}")

    def pack(self, archive_path, desktop, sync=True):
        archive_path.parent.mkdir(parents=True, exist_ok=True)
        archive_path.write_text("packed")
        self.did.append(f"pack {archive_path.relative_to(self.snapshots)}")

    def run_(self, command, *args, **kwargs):
        """One command: the state files read first, and nothing held from the command before."""
        studio_states.held, self.did = None, []
        command(studio_states.states(), *args, TOP, **kwargs)
        return self.did

    def load(self, name):
        studio_states.held, self.did = None, []
        studio_states.load(studio_states.asked("load", name), name, TOP)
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
        self.assertEqual(self.load("one"), ["restore states/one.tar.gz"])

    def test_a_played_state_restores_the_one_it_starts_from_then_plays(self):
        self.run_(studio_states.scenario, "one")
        did = self.run_(studio_states.scenario, "played", before_steps=lambda: self.did.append("before"))
        self.assertEqual(did, ["restore states/one.tar.gz", "before", "play say live --no-wait"])
        self.assertEqual(sorted(os.listdir(self.made)), ["one.json", "one.tar.gz", "root.json", "root.tar.gz"])

    def test_a_state_that_changes_the_home_restores_it_changed_even_when_the_sandbox_holds_it(self):
        self.state("emptied", steps=["wait Welcome"], remove=["profiles/hermretro"], **{"from": "one"})
        did = self.run_(studio_states.scenario, "emptied")
        self.assertEqual(
            did[-3:],
            ["pack states/one.tar.gz", "restore states/one.tar.gz without profiles/hermretro", "play wait Welcome"],
        )
        did = self.run_(studio_states.scenario, "emptied")
        self.assertEqual(did, ["restore states/one.tar.gz without profiles/hermretro", "play wait Welcome"])
        self.state("after", saved=True, steps=["wait Welcome"], remove=["profiles/hermretro"], **{"from": "one"})
        did = self.run_(studio_states.scenario, "after")
        self.assertEqual(
            did,
            ["restore states/one.tar.gz without profiles/hermretro", "play wait Welcome", "pack states/after.tar.gz"],
        )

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
        self.state("emptied", steps=["wait Welcome"], remove=["profiles/hermretro"], **{"from": "two"})
        self.run_(studio_states.scenario, "two")
        self.backend = "a third backend"
        self.run_(studio_states.scenario, "emptied")
        self.assertIn("since two was made; it stays as made until `studio seed`", self.said.getvalue())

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
        self.assertEqual(self.load("mine"), ["restore mine.tar.gz"])
        self.assertEqual(self.load("one"), ["restore one.tar.gz"])
        self.run_(studio_states.seed)
        self.assertEqual(self.run_(studio_states.scenario, "one"), ["restore states/one.tar.gz"])
        self.assertEqual((self.snapshots / "one.tar.gz").read_text(), "by hand")
        self.assertEqual(studio_states.snapshots(), ["mine", "one"])

    def test_a_snapshot_saved_by_hand_loads_while_a_state_file_does_not_read(self):
        self.snapshots.mkdir(parents=True)
        (self.snapshots / "mine.tar.gz").write_text("by hand")
        (self.folder / "one.json").write_text("{")
        self.assertEqual(self.load("mine"), ["restore mine.tar.gz"])
        with self.assertRaises(studio.StudioError):
            self.load("one")

    def test_what_the_old_seed_left_is_kept_out_of_the_way_of_the_states_and_of_hand_saves(self):
        self.state("builds", saved=True, steps=["say builds"], **{"from": "root"})
        self.state("new-game", saved=True, steps=["say new"], **{"from": "root"})
        self.snapshots.mkdir(parents=True)
        for at, name in enumerate(("builds", "mine", "seed.json", "new-game"), 1):  # new-game saved by hand since
            path = self.snapshots / (name if name.endswith(".json") else f"{name}.tar.gz")
            path.write_text(f"old {name}")
            os.utime(path, (at, at))
        self.assertEqual(studio_states.snapshots(), ["mine", "new-game"])
        self.assertEqual(os.listdir(self.snapshots).count("before-states"), 0, "listing them moved them")
        for refused in ("played", "nothing"):
            with self.assertRaises(studio.StudioError):
                self.load(refused)
        self.assertEqual(os.listdir(self.snapshots).count("before-states"), 0, "a load refused moved them")
        self.assertEqual(self.load("new-game"), ["restore new-game.tar.gz"])
        self.assertEqual(self.load("builds")[-1], "pack states/builds.tar.gz")
        self.assertEqual((self.snapshots / "before-states" / "builds.tar.gz").read_text(), "old builds")
        self.assertEqual((self.snapshots / "mine.tar.gz").read_text(), "old mine")
        self.assertEqual(studio_states.snapshots(), ["mine", "new-game"])
        self.assertFalse((self.snapshots / "seed.json").exists())
        with mock.patch.object(studio_states, "pack", self.pack):
            studio_states.save("builds", TOP)
        self.assertEqual(self.load("builds"), ["restore builds.tar.gz"], "a save by hand after that is one")

    def test_load_plays_nothing_and_says_what_there_is(self):
        with self.assertRaises(studio.StudioError) as raised:
            self.load("played")
        self.assertIn("FIX: python tools/dev studio scenario played", str(raised.exception))
        with self.assertRaises(studio.StudioError) as raised:
            self.load("nothing")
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

    def test_the_text_a_step_really_sends_reaches_only_its_own_scripts(self):
        mine = {"match": "again today", "steps": []}
        self.state("two", saved=True, scripts=[{"match": "make it brighter", "steps": []}], **{"from": "root"})
        self.state("one", saved=True, steps=['say Make it "brighter" again today.'], scripts=[mine], **{"from": "root"})
        with self.assertRaises(studio.StudioError) as raised:
            studio_states.states()
        self.assertIn("one.json: 'Make it brighter again today.' holds 'make it brighter'", str(raised.exception))
        self.state(
            "one", saved=True, steps=["say Once more, again today. --timeout 900"], scripts=[mine], **{"from": "root"}
        )
        self.assertIn("one", studio_states.states())

    def test_a_state_file_that_does_not_read_stops_the_command(self):
        (self.folder / "one.json").write_text("{")
        with self.assertRaises(studio.StudioError) as raised:
            studio_states.states()
        self.assertIn(str(self.folder / "one.json"), str(raised.exception))


class CommandOrderTest(unittest.TestCase):
    """A command that plays states syncs the checkout and reads the files under the slot's lock, and only then lets the
    slot change hands."""

    def setUp(self):
        spec = importlib.util.spec_from_file_location("dev_cli", TOP / "tools" / "dev" / "__main__.py")
        self.cli = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(self.cli)
        self.did = []
        self.found = {"builds": {"saved": True}}
        self.snapshots = isolated_home(self).base / "snapshots"
        self.snapshots.mkdir()

        @contextlib.contextmanager
        def locked(slot):
            self.did.append("lock")
            yield

        for owner, name, value in (
            (studio_states, "SNAPSHOTS", self.snapshots),
            (studio.studio_slot, "locked", locked),
            (studio.studio_slot, "holds", lambda slot, top: False),
            (studio, "take", lambda desktop: self.did.append("take the slot")),
            (studio_sync, "sync_checkout", lambda: self.did.append("sync")),
            (studio_states, "states", self.states),
            (studio_states, "scenario", lambda found, name, desktop: self.did.append(f"scenario {name}")),
            (studio_states, "seed", lambda found, desktop: self.did.append("seed")),
            (studio_states, "load", lambda found, name, desktop: self.did.append(f"load {name} {found}")),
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
        self.did.clear()
        self.cli.cmd_studio(argparse.Namespace(verb=verb, name=name, desktop=str(TOP)))
        return self.did

    def test_each_syncs_and_reads_under_the_lock_before_the_slot_changes_hands(self):
        before = ["lock", "sync", "read", "take the slot"]
        self.assertEqual(self.studio("scenario", "builds"), [*before, "scenario builds"])
        self.assertEqual(self.studio("seed"), [*before, "seed"])
        self.assertEqual(self.studio("load", "builds"), [*before, f"load builds {self.found}"])

    def test_a_load_of_a_snapshot_saved_by_hand_reads_no_state_file(self):
        (self.snapshots / "mine.tar.gz").write_text("by hand")
        self.assertEqual(self.studio("load", "mine"), ["lock", "take the slot", "load mine None"])

    def test_a_command_refused_the_slot_leaves_what_the_old_seed_left_there(self):
        for at, name in enumerate(("builds.tar.gz", "seed.json"), 1):
            (self.snapshots / name).write_text("old")
            os.utime(self.snapshots / name, (at, at))
        refusal = studio.StudioError("another checkout took sandbox 2 just now")
        for verb, name in (("load", "builds"), ("save", "builds"), ("save", "Not A Name")):
            with self.subTest(verb=verb, name=name), mock.patch.object(studio, "take", side_effect=refusal):
                with self.assertRaises(studio.StudioError):
                    self.studio(verb, name)
                self.assertEqual(sorted(os.listdir(self.snapshots)), ["builds.tar.gz", "seed.json"])

    def test_state_files_that_do_not_read_or_a_name_that_is_no_state_leave_the_slot_alone(self):
        for verb in ("scenario", "load"):
            with self.subTest(verb=verb), self.assertRaises(studio.StudioError):
                self.studio(verb, "nothing")
            self.assertEqual(self.did, ["lock", "sync", "read"])
        self.found = studio.StudioError("states/builds.json: `sevad` is not a key of a state")
        with self.assertRaises(studio.StudioError):
            self.studio("seed")
        self.assertEqual(self.did, ["lock", "sync", "read"])

    def test_a_mockup_round_checks_its_states_before_the_slot_changes_hands(self):
        folder = isolated_home(self).base / "round"
        folder.mkdir()
        (folder / "round.json").write_text(json.dumps({"states": ["builds", "nothing"]}))
        asked = argparse.Namespace(
            folder=str(folder), desktop=str(TOP), states=None, widths=None, themes=None, only=None
        )
        with self.assertRaises(studio.StudioError):
            self.cli.cmd_mockup(asked)
        self.assertEqual(self.did, ["lock", "sync", "read"])
        asked.states = "builds"
        self.cli.cmd_mockup(asked)
        self.assertEqual(self.did[-2:], ["take the slot", ["builds"]])


READ = state_files.read
