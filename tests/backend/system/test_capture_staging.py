"""A cross-volume capture copy left by a crash is found again after a reboot renumbers its folder's device."""

import os
import unittest
from unittest import mock

from backend.system import capture_lock, capture_staging, paths
from tests.support import isolated_home

PREFIX = capture_staging.COPY_STAGE_PREFIX


class CopiesAfterAReboot(unittest.TestCase):
    def setUp(self):
        self.folder = isolated_home(self).base / "game" / "captures"
        self.folder.mkdir(parents=True)
        self.runtime = paths.runtime_dir()
        self.runtime.mkdir(parents=True, exist_ok=True)
        info = self.folder.stat()
        self.old = f"{PREFIX}{info.st_dev + 1:x}-{info.st_ino:x}-"  # the folder's name before the reboot

    def records(self):
        return [name for name in os.listdir(self.runtime) if name.startswith(PREFIX)]

    def copy(self, *, abandon=False):
        """One copy into the folder, as a capture saved across volumes makes it; abandoned, as a crash leaves it."""
        with (
            capture_lock.capture_changes(),
            capture_staging.open_directory(self.folder) as folder,
            capture_staging.runtime_directory() as records,
            mock.patch.object(capture_staging, "_clear") if abandon else mock.MagicMock(),
            capture_staging.stage_directory(folder, PREFIX, records=records) as stage,
            capture_staging.new_file(stage, "media", "wb") as stream,
        ):
            stream.write(b"recording")

    def test_a_copy_abandoned_before_the_reboot_is_reclaimed_by_the_next(self):
        self.copy(abandon=True)
        (name,) = self.records()
        renamed = self.old + name[-32:]
        (self.folder / name).rename(self.folder / renamed)
        stage_inode = (self.folder / renamed).stat().st_ino
        (self.runtime / name).unlink()
        (self.runtime / renamed).write_text(f"{self.folder.stat().st_dev + 1}:{stage_inode}")
        self.copy()
        self.assertEqual(os.listdir(self.folder), [])
        self.assertEqual(self.records(), [])

    def test_a_record_without_its_stage_here_is_kept_whatever_its_device_number(self):
        current = self.folder.stat()
        for device in (current.st_dev, current.st_dev + 1):  # another filesystem's captures folder with this inode
            with self.subTest(device=device):
                other = self.runtime / f"{PREFIX}{device:x}-{current.st_ino:x}-{'b' * 32}"
                other.write_text("1:2")
                self.copy()
                self.assertEqual(self.records(), [other.name])
                other.unlink()


if __name__ == "__main__":
    unittest.main()
