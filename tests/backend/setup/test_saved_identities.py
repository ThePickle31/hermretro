"""Setup's saved identities survive a reboot that renumbers the filesystem's devices (btrfs does on each mount)."""

import json
import os
from types import SimpleNamespace
from unittest import mock

from backend import setup
from backend.setup import first_run, first_run_store as store, studio_profile
from backend.system import paths
from tests.backend.setup.studio_fixture import StudioFixture
from tests.support import throwaway_deps


def from_before(value, device):
    """An inode or stamp as a release before this one saved it: the device number first."""
    return None if value is None else [device, *value]


class SavedIdentities(StudioFixture):
    def setUp(self):
        super().setUp()
        self.enterContext(throwaway_deps(self.base))
        self.enterContext(mock.patch.object(setup, "free_space", return_value={"enough": True}))
        self.enterContext(mock.patch.object(studio_profile, "studio_dir", return_value=self.target))
        paths.setup_root().mkdir(parents=True, exist_ok=True)
        self.doctor = mock.Mock(
            return_value={
                "ok": True,
                "ready": {"play": True, "projectBuild": True},
                "setup_root": str(paths.setup_root()),
                "components": [
                    {"id": name, "probe": "pass", "status": "ready"}
                    for name in ("node", "runtime", "cli", "gbdk", "python", "pyboy", "pillow")
                ],
            }
        )
        self.ensure = mock.Mock(side_effect=AssertionError("unexpected broker start"))
        self.marker = self.target / studio_profile.MARKER

    def rpc(self, params):
        ctx = SimpleNamespace(profile_name=studio_profile.STUDIO_PROFILE)
        return first_run.handler(ctx, self.doctor, self.ensure)(params)

    def verified_studio(self, *, marker_incarnation):
        self.finish(create=True)
        if not marker_incarnation:
            data = json.loads(self.marker.read_text())
            del data["incarnation"]
            self.marker.write_text(json.dumps(data))
        self.assertEqual(self.rpc({})["state"], "verify")
        self.assertEqual(self.rpc({"action": "verify", "snapshot": self.rpc({})["snapshot"]})["state"], "ready")

    def rebooted(self):
        """Rewrite what setup saved as an earlier release wrote it, with a device number the folders no longer have."""
        device = os.stat(self.target).st_dev + 1
        with store.locked():
            record = json.loads(store.record_path().read_text())
            record["profile"] = from_before(record["profile"], device)
            record["deletion"] = from_before(record["deletion"], device)
            verified = record["verified"]
            verified["directory"] = from_before(verified["directory"], device)
            verified["artifacts"] = [from_before(stamp, device) for stamp in verified["artifacts"]]
            store.save(record)
        data = json.loads(self.marker.read_text())
        if "incarnation" in data:
            data["incarnation"] = from_before(data["incarnation"], device)
            self.marker.write_text(json.dumps(data))

    def test_a_studio_from_before_incarnations_is_still_ours_after_a_reboot(self):
        self.verified_studio(marker_incarnation=False)
        self.rebooted()
        self.assertEqual(self.rpc({})["state"], "ready")
        self.assertTrue(self.finish()["ok"])

    def test_a_studio_with_an_incarnation_is_still_ours_after_a_reboot(self):
        self.verified_studio(marker_incarnation=True)
        self.rebooted()
        self.assertEqual(self.rpc({})["state"], "ready")
        self.assertTrue(self.finish()["ok"])

    def test_nothing_setup_saves_holds_a_device_number(self):
        self.verified_studio(marker_incarnation=True)
        inode = [self.target.lstat().st_ino]
        record = store.read()
        self.assertEqual(record["profile"], inode)
        self.assertEqual(json.loads(self.marker.read_text())["incarnation"], inode)
        self.assertEqual(record["verified"]["directory"], [paths.setup_root().resolve().lstat().st_ino])
        for stamp in filter(None, record["verified"]["artifacts"]):
            self.assertEqual(len(stamp), 3)
