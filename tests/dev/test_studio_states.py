"""tools/dev: a restored snapshot's studio is bound to the folders it was unpacked into, the way the plugin's
first-run check reads them, before the sandbox starts again."""

import json
import shutil
import sys
import tarfile
import unittest
from pathlib import Path
from unittest import mock

from backend.setup import first_run_store as store, studio_settings
from tests.support import isolated_home

TOP = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(TOP / "tools" / "dev"))
import studio
import studio_states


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
            (studio_states, "SNAPSHOTS", self.sandbox / "snapshots"),
            (studio_states, "BROWSER_STATE", self.sandbox / "browser-state.json"),
        ):
            self.enterContext(mock.patch.object(owner, name, value))
        self.marker = self.profile / studio_settings.MARKER
        self.tombstone = self.home / "profiles" / ".deleted" / "hermretro"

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
        seeded = self.seeded({"made_by": "hermretro", "version": "1.0.0"}, verified=True)
        self.unpacked()
        studio.rebind_studio()
        marker = json.loads(self.marker.read_text())
        record = store.read()
        self.assertEqual(marker["incarnation"], store.incarnation(self.profile))
        self.assertEqual(marker["version"], "1.0.0")
        self.assertEqual(record["profile"], store.incarnation(self.profile))
        self.assertEqual(record["deletion"], store.deletion_stamp(self.tombstone))
        self.assertEqual(record["verified"], store.tool_identity())
        self.assertFalse(store.needs_repair(record))
        self.assertEqual(record["session"], seeded["session"])

    def test_tools_never_checked_stay_unchecked(self):
        self.seeded({"made_by": "hermretro"}, verified=False)
        self.unpacked()
        studio.rebind_studio()
        self.assertIsNone(store.read()["verified"])

    def test_a_marker_from_before_incarnations_is_left_as_it_is(self):
        self.seeded({"made_by": "hermretro"}, verified=False)
        data = json.loads(self.marker.read_text())
        del data["incarnation"]
        self.marker.write_text(json.dumps(data))
        studio.rebind_studio()
        self.assertNotIn("incarnation", json.loads(self.marker.read_text()))

    def test_a_sandbox_without_a_studio_is_untouched(self):
        studio.rebind_studio()
        self.assertFalse(self.home.exists())
        self.assertIsNone(store.read())

    def load(self, rebind=None):
        """Load a packed snapshot, the sandbox's processes stubbed; returns the calls in order."""
        snapshots = self.sandbox / "snapshots"
        snapshots.mkdir(parents=True)
        (self.sandbox / "hermes-packed" / "hermes" / "profiles").mkdir(parents=True)
        with tarfile.open(snapshots / "builds.tar.gz", "w:gz") as archive:
            archive.add(self.sandbox / "hermes-packed" / "hermes", arcname="hermes")
        self.home.mkdir(parents=True)
        calls = []
        for name in ("stop", "stop_broker", "up"):
            self.enterContext(mock.patch.object(studio, name, lambda *args, name=name, **_: calls.append(name)))
        self.enterContext(mock.patch.object(studio, "alive", return_value=False))
        self.enterContext(mock.patch.object(studio_states, "current", return_value=True))
        self.enterContext(
            mock.patch.object(studio, "in_hermes", side_effect=rebind or (lambda flag: calls.append(flag)))
        )
        studio_states.load("builds", TOP)
        return calls

    def test_a_load_rebinds_before_the_sandbox_starts_again(self):
        calls = self.load()
        self.assertEqual(calls[-2:], ["--rebind-studio", "up"])
        self.assertTrue((self.home / "profiles").is_dir())

    def test_a_failed_rebind_says_how_to_go_on(self):
        failed = studio.StudioError("`hermes --run-module cProfile` failed in the sandbox: bad record")
        with self.assertRaises(studio.StudioError) as raised:
            self.load(rebind=mock.Mock(side_effect=failed))
        self.assertIn("FIX: python tools/dev studio seed", str(raised.exception))


if __name__ == "__main__":
    unittest.main()
