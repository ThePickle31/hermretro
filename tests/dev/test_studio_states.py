"""tools/dev/studio_states.py: a restored snapshot's studio is bound to the folders it was unpacked into, the way the
plugin's first-run check reads them."""

import json
import shutil
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.setup import first_run_store as store

TOP = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(TOP / "tools" / "dev"))
import studio  # noqa: E402
import studio_states  # noqa: E402


class RebindTest(unittest.TestCase):
    def setUp(self):
        folder = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, folder, ignore_errors=True)
        self.home = folder / "hermes"
        self.profile = self.home / "profiles" / "hermretro"
        for name, value in (("HOME", self.home), ("PROFILE", self.profile)):
            patcher = mock.patch.object(studio, name, value)
            patcher.start()
            self.addCleanup(patcher.stop)
        self.marker = self.profile / "plugin-data" / "hermretro" / "studio-profile.json"
        self.record = self.home / "hermretro" / "first-run" / "record.json"

    def snapshot(self, marker, record):
        """A studio as the seed left it, then packed and unpacked: the same files in new folders."""
        packed = self.home.parent / "packed"
        self.marker.parent.mkdir(parents=True)
        self.record.parent.mkdir(parents=True)
        self.marker.write_text(json.dumps({**marker, "incarnation": store.incarnation(self.profile)}))
        self.record.write_text(json.dumps({**record, "profile": store.incarnation(self.profile)}))
        before = store.incarnation(self.profile)
        shutil.copytree(self.home, packed, symlinks=True)
        shutil.rmtree(self.home)
        packed.rename(self.home)
        self.assertNotEqual(store.incarnation(self.profile), before)

    def test_the_marker_and_the_record_name_the_restored_profile(self):
        tombstone = self.home / "profiles" / ".deleted" / "hermretro"
        self.snapshot(
            {"made_by": "hermretro", "version": "1.0.0"},
            {"session": "a" * 32, "deletion": None, "deletion_path": str(tombstone)},
        )
        studio_states.rebind_studio()
        marker = json.loads(self.marker.read_text())
        record = json.loads(self.record.read_text())
        self.assertEqual(marker["incarnation"], store.incarnation(self.profile))
        self.assertEqual(marker["version"], "1.0.0")
        self.assertEqual(record["profile"], store.incarnation(self.profile))
        self.assertEqual(record["deletion"], store.deletion_stamp(tombstone))
        self.assertEqual(record["session"], "a" * 32)

    def test_a_marker_from_before_incarnations_is_left_as_it_is(self):
        self.snapshot({"made_by": "hermretro"}, {"deletion": None, "deletion_path": "/nowhere"})
        data = json.loads(self.marker.read_text())
        del data["incarnation"]
        self.marker.write_text(json.dumps(data))
        studio_states.rebind_studio()
        self.assertNotIn("incarnation", json.loads(self.marker.read_text()))

    def test_a_sandbox_without_a_studio_is_untouched(self):
        studio_states.rebind_studio()
        self.assertFalse(self.home.exists())


if __name__ == "__main__":
    unittest.main()
