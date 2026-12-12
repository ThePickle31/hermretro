"""Setup's saved identities survive a reboot that renumbers the filesystem's devices (btrfs does on each mount)."""

import json
import os
from types import SimpleNamespace
from unittest import mock

from backend import toolchain
from backend.setup import first_run
from backend.setup.profile import studio_profile
from backend.toolchain import first_run_store as store
from backend.system import paths
from tests.backend.setup.studio_fixture import StudioFixture
from tests.support import throwaway_deps


def renumbered(value, device):
    """A saved inode or stamp as the same entry reports it once a reboot gave its filesystem another device number."""
    return None if value is None else [device, *value[1:]]


class SavedIdentities(StudioFixture):
    def setUp(self):
        super().setUp()
        self.enterContext(throwaway_deps(self.base))
        self.enterContext(mock.patch.object(toolchain, "free_space", return_value={"enough": True}))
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
        """What setup saved, as it reads once a reboot has renumbered the filesystem's device."""
        device = os.stat(self.target).st_dev + 1
        with store.locked():
            record = json.loads(store.record_path().read_text())
            record["profile"] = renumbered(record["profile"], device)
            record["deletion"] = renumbered(record["deletion"], device)
            verified = record["verified"]
            verified["directory"] = renumbered(verified["directory"], device)
            verified["artifacts"] = [renumbered(stamp, device) for stamp in verified["artifacts"]]
            store.save(record)
        data = json.loads(self.marker.read_text())
        if "incarnation" in data:
            data["incarnation"] = renumbered(data["incarnation"], device)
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

    def test_what_setup_saves_keeps_the_shape_released_gateways_read(self):
        receipt = paths.setup_root() / "receipts" / "cli.json"
        receipt.parent.mkdir(parents=True)
        receipt.write_text("{}")
        self.verified_studio(marker_incarnation=True)
        folder, tools, receipt_info = self.target.lstat(), paths.setup_root().resolve().lstat(), receipt.lstat()
        record = json.loads(store.record_path().read_text())
        self.assertEqual(record["profile"], [folder.st_dev, folder.st_ino])
        self.assertEqual(json.loads(self.marker.read_text())["incarnation"], [folder.st_dev, folder.st_ino])
        self.assertEqual(record["verified"]["directory"], [tools.st_dev, tools.st_ino])
        self.assertIn(
            [receipt_info.st_dev, receipt_info.st_ino, receipt_info.st_ctime_ns, receipt_info.st_size],
            record["verified"]["artifacts"],
        )

    def test_a_replaced_studio_is_still_told_apart_after_a_reboot(self):
        self.verified_studio(marker_incarnation=True)
        self.rebooted()
        moved = self.base / "moved"
        self.target.rename(moved)
        self.target.mkdir()
        (self.target / "config.yaml").write_text("{}")
        self.assertNotEqual(self.rpc({})["state"], "ready")
