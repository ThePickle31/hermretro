import contextlib
import io
import json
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
import studio
import studio_inside
import studio_states
import studio_sync
import script_model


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
            (studio_states, "SEEDED", self.sandbox / "snapshots" / "seed.json"),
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

    def load(self, rebind=None, name="builds", made=True, **older):
        """Load a packed snapshot, the sandbox's processes stubbed; returns the calls in order. ``older`` names what
        the snapshots were seeded with that has changed since (`code`, `backend`); ``made`` is false for a sandbox
        a failed creation left."""
        snapshots = self.sandbox / "snapshots"
        snapshots.mkdir(parents=True)
        studio.write_settings({"ports": {"model": 1, "webapp": 2}, **({"token": "token"} if made else {})})
        stamps = {
            "code": studio_sync.stamp(studio_sync.SEED_INPUTS),
            "backend": studio_sync.stamp(studio_sync.BACKEND, TOP),
        }
        studio_states.SEEDED.write_text(json.dumps({**stamps, **older}))
        (self.sandbox / "hermes-packed" / "hermes" / "profiles").mkdir(parents=True)
        (self.sandbox / "hermes-packed" / "hermes" / "plugins").mkdir()
        (self.sandbox / "hermes-packed" / "hermes" / "plugins" / "hermretro").symlink_to(self.sandbox / "seeder")
        with tarfile.open(snapshots / f"{name}.tar.gz", "w:gz") as archive:
            archive.add(self.sandbox / "hermes-packed" / "hermes", arcname="hermes")
        self.home.mkdir(parents=True)
        calls = []
        for step in ("stop", "stop_broker", "up", "create"):
            self.enterContext(mock.patch.object(studio, step, lambda *args, step=step, **_: calls.append(step)))
        self.enterContext(mock.patch.object(studio, "alive", return_value=False))
        self.enterContext(mock.patch.object(studio_states, "seed", lambda desktop: calls.append("seed")))
        link = self.home / "plugins" / "hermretro"
        self.enterContext(
            mock.patch.object(
                studio, "in_hermes", side_effect=rebind or (lambda flag: calls.extend([link.resolve(), flag]))
            )
        )
        studio_states.load(name, TOP)
        return calls

    def test_a_load_links_this_checkout_then_rebinds_before_the_sandbox_starts_again(self):
        calls = self.load()
        self.assertEqual(calls[-3:], [studio.TOP, "--rebind-studio", "up"])
        self.assertTrue((self.home / "profiles").is_dir())

    def test_a_backend_or_hermes_change_keeps_the_snapshots_and_says_so(self):
        said = io.StringIO()
        with contextlib.redirect_stdout(said):
            calls = self.load(backend="another backend")
        self.assertNotIn("seed", calls)
        self.assertEqual(calls[-1], "up")
        self.assertIn("they stay as seeded until `studio seed`", said.getvalue())

    def test_changed_seed_scripts_seed_again(self):
        with contextlib.redirect_stdout(io.StringIO()):
            calls = self.load(code="other seed scripts")
        self.assertEqual(calls[0], "seed")

    def test_a_snapshot_saved_by_hand_loads_whatever_made_the_seeded_ones(self):
        with contextlib.redirect_stdout(io.StringIO()):
            calls = self.load(name="mine", code="other seed scripts")
        self.assertNotIn("seed", calls)
        self.assertEqual(calls[-1], "up")

    def test_a_sandbox_a_failed_creation_left_is_made_before_the_snapshot_is_restored(self):
        calls = self.load(made=False)
        self.assertEqual(calls[0], "create")
        self.assertEqual(calls[-1], "up")
        self.assertTrue((self.home / "profiles").is_dir(), "the restored home is not there")

    def test_snapshots_of_this_code_load_with_nothing_said(self):
        said = io.StringIO()
        with contextlib.redirect_stdout(said):
            calls = self.load()
        self.assertNotIn("seed", calls)
        self.assertEqual(said.getvalue(), "")

    def test_seeding_again_keeps_a_snapshot_saved_by_hand(self):
        snapshots = self.sandbox / "snapshots"
        snapshots.mkdir(parents=True)
        for name in ("builds", "mine"):
            (snapshots / f"{name}.tar.gz").write_text("older")
        studio_states.SEEDED.write_text("{}")
        for owner, name in (
            (studio, "clear_state"),
            (studio, "up"),
            (studio, "call"),
            (studio_states, "seed_benchmark"),
        ):
            self.enterContext(mock.patch.object(owner, name))
        left = []
        self.enterContext(
            mock.patch.object(studio_states, "save", lambda name, desktop: left.append(studio_states.snapshots()))
        )
        with contextlib.redirect_stdout(io.StringIO()):
            studio_states.seed(TOP)
        self.assertEqual(left[0], ["mine"], "the first seeded snapshot was saved beside something else")

    def test_a_seed_that_fails_leaves_nothing_a_load_would_take_for_current(self):
        snapshots = self.sandbox / "snapshots"
        snapshots.mkdir(parents=True)
        (snapshots / "builds.tar.gz").write_text("older")
        studio_states.SEEDED.write_text(json.dumps({"code": studio_sync.stamp(studio_sync.SEED_INPUTS)}))
        self.assertTrue(studio_states.current())
        self.enterContext(mock.patch.object(studio, "clear_state", side_effect=studio.StudioError("hermes failed")))
        with self.assertRaises(studio.StudioError):
            studio_states.seed(TOP)
        self.assertFalse(studio_states.current())
        self.assertEqual(studio_states.snapshots(), [])

    def test_a_failed_rebind_says_how_to_go_on(self):
        failed = studio.StudioError("`hermes --run-module cProfile` failed in the sandbox: bad record")
        with self.assertRaises(studio.StudioError) as raised:
            self.load(rebind=mock.Mock(side_effect=failed))
        self.assertIn("FIX: python tools/dev studio seed", str(raised.exception))


class Scenarios(unittest.TestCase):
    def test_the_planning_scenarios_load_the_seeded_plan(self):
        self.assertIn("plan", studio_states.SEEDED_NAMES)
        self.assertEqual(studio_states.SCENARIOS["plan"][:2], ("plan", None))
        self.assertEqual(studio_states.SCENARIOS["plan-working"][0], "plan")

    def test_the_held_planning_turn_waits_for_what_its_script_says_while_held(self):
        _, message, shows, _ = studio_states.SCENARIOS["plan-working"]
        scripts = script_model.load_scripts(TOP / "tools" / "dev" / "scripts")
        step, _ = script_model.next_step([{"role": "user", "content": message}], scripts)
        self.assertTrue(step.get("hold"))
        self.assertEqual(step["say"], shows)

    def test_skipping_the_rest_makes_the_project_only_from_the_brief(self):
        scripts = script_model.load_scripts(TOP / "tools" / "dev" / "scripts")

        def tools(said):
            script = next(script for script in scripts if script["match"].lower() in said.lower())
            return [call["tool"] for step in script["steps"] for call in step.get("call", [])]

        skip = "Skip the rest of the reviews and build the game."
        self.assertEqual(tools(f"Approved: brief. {skip}")[0], "chromatic_project_create")
        self.assertNotIn("chromatic_project_create", tools(f"Approved: style (Dusk). {skip}"))
        self.assertNotIn("chromatic_plan_review", tools(f"Approved: style (Dusk). {skip}"))

    def test_the_scripted_game_keeps_the_cover_the_user_approved(self):
        scripts = script_model.load_scripts(TOP / "tools" / "dev" / "scripts")

        def covers(said):
            script = next(script for script in scripts if script["match"].lower() in said.lower())
            calls = [call for step in script["steps"] for call in step.get("call", [])]
            return [Path(call["args"]["cover"]).name for call in calls if call["tool"] == "chromatic_game_info"]

        skip = "Skip the rest of the reviews and build the game."
        self.assertEqual(covers("Approved: cover (The letter)."), ["cover-letter.png"])
        self.assertEqual(covers("Approved: cover (The leap)."), ["cover-leap.png"])
        self.assertEqual(covers(f"Approved: cover (The round). {skip}"), ["cover-round.png"])
        self.assertEqual(covers(f"Approved: title (Ripples). {skip}"), ["cover-leap.png"])
        for later in (
            "Approved: first level.",
            f"Approved: first level. {skip}",
            "Approved: levels.",
            f"Approved: levels. {skip}",
        ):
            self.assertEqual(covers(later), [], later)

    def test_every_scenario_loads_a_seeded_snapshot_and_says_what_a_script_answers(self):
        scripts = script_model.load_scripts(TOP / "tools" / "dev" / "scripts")
        for name, (snapshot, message, _, _) in studio_states.SCENARIOS.items():
            self.assertIn(snapshot, studio_states.SEEDED_NAMES, name)
            if message:
                self.assertTrue(script_model.next_step([{"role": "user", "content": message}], scripts)[1], name)
