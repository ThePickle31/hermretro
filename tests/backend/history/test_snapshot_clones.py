"""Snapshots can share extents while keeping independently restorable files."""

import errno
import fcntl
import json
import os
import unittest
from pathlib import Path
from unittest import mock

from backend.history import snapshots
from backend.system import host
from tests.support import isolated_home

STABLE_BYTES = b"stable" * 1024
OLD_BYTES = b"old" * 2048
NEW_BYTES = b"new" * 2048


class SnapshotClones(unittest.TestCase):
    def setUp(self):
        home = isolated_home(self)
        self.root = home.base / "project"
        self.root.mkdir()
        self.base = home.base / "snapshots"
        self.folder = self.base / "game"
        self.stable = self.root / "stable.bin"
        self.stable.write_bytes(STABLE_BYTES)
        self.small = self.root / "tile.bin"
        self.small.write_bytes(b"tile")
        self.edited = self.root / "edited.bin"
        self.edited.write_bytes(OLD_BYTES)
        self.take(1)
        self.enterContext(mock.patch.object(snapshots, "supports_file_clone", return_value=True))

    def take(self, at, **kwargs):
        return snapshots.take(self.base, "game", self.root, now_ms=at, **kwargs)

    def saved(self, identifier, file):
        return self.folder / str(identifier) / "files" / file.name

    def assert_only_first_snapshot(self):
        self.assertEqual(snapshots._ids(self.folder), ["1"])
        self.assertEqual(list(self.folder.glob("*.part")), [])

    @staticmethod
    def simulate_clone(source_fd, target):
        # The filesystem controls whether extents are shared. Exercise the success path on every test volume.
        with target.open("xb") as writer:
            writer.write(os.pread(source_fd, len(STABLE_BYTES), 0))
        return True

    def test_only_unchanged_verified_files_of_clone_size_are_cloned(self):
        self.edited.write_bytes(NEW_BYTES)
        with mock.patch.object(snapshots, "clone_file", side_effect=self.simulate_clone) as clone:
            self.assertEqual(self.take(2, keep=1), {"id": "2", "created": True})
        clone.assert_called_once()
        self.assertEqual(Path(clone.call_args.args[1]).name, self.stable.name)
        self.assertFalse((self.folder / "1").exists())
        self.edited.write_bytes(b"bad")
        self.stable.write_bytes(b"broken")
        answer = snapshots.restore(self.base, "game", self.root, "2", now_ms=3)
        self.assertNotIn("problems", answer)
        self.assertEqual(self.edited.read_bytes(), NEW_BYTES)
        self.assertEqual(self.stable.read_bytes(), STABLE_BYTES)
        self.assertEqual(self.small.read_bytes(), b"tile")

    def test_unsupported_linux_clone_copies_from_live_files(self):
        self.edited.write_bytes(NEW_BYTES)
        error = OSError(errno.EOPNOTSUPP, "cloning unavailable")
        previous = self.saved(1, self.stable)

        def damage_previous(*args):
            previous.write_bytes(b"broken")
            raise error

        with (
            mock.patch.object(host, "LINUX", True),
            mock.patch.object(host, "MACOS", False),
            mock.patch.object(fcntl, "ioctl", side_effect=damage_previous) as ioctl,
        ):
            self.assertEqual(self.take(2), {"id": "2", "created": True})
        ioctl.assert_called_once()
        current = self.saved(2, self.stable)
        self.assertNotEqual(current.stat().st_ino, previous.stat().st_ino)
        self.assertEqual(current.read_bytes(), STABLE_BYTES)

    def test_volume_without_cloning_skips_verifying_prior_file_contents(self):
        self.edited.write_bytes(NEW_BYTES)
        with (
            mock.patch.object(snapshots, "supports_file_clone", return_value=False),
            mock.patch.object(snapshots, "_read_snapshot") as read,
            mock.patch.object(snapshots, "clone_file") as clone,
        ):
            self.assertEqual(self.take(2), {"id": "2", "created": True})
        read.assert_not_called()
        clone.assert_not_called()
        self.assertEqual(self.saved(2, self.stable).read_bytes(), STABLE_BYTES)

    def test_corrupt_previous_snapshot_is_never_a_clone_source(self):
        self.edited.write_bytes(NEW_BYTES)
        self.saved(1, self.edited).write_bytes(b"bad")
        with mock.patch.object(snapshots, "clone_file") as clone:
            self.assertEqual(self.take(2), {"id": "2", "created": True})
        clone.assert_not_called()
        self.assertEqual(self.saved(2, self.stable).read_bytes(), STABLE_BYTES)

    def test_live_file_changed_during_cloning_blocks_publication(self):
        self.edited.write_bytes(NEW_BYTES)

        def edit_during_clone(source_fd, target):
            self.stable.write_bytes(b"edited" * 1024)
            return self.simulate_clone(source_fd, target)

        with mock.patch.object(snapshots, "clone_file", side_effect=edit_during_clone):
            with self.assertRaisesRegex(OSError, "stable.bin changed"):
                self.take(2)
        self.assert_only_first_snapshot()
        self.assertEqual(self.stable.read_bytes(), b"edited" * 1024)

    def test_previous_file_changed_during_cloning_is_copied_from_live(self):
        self.edited.write_bytes(NEW_BYTES)

        def damage_during_clone(source_fd, target):
            self.saved(1, self.stable).write_bytes(b"broken")
            return self.simulate_clone(source_fd, target)

        with mock.patch.object(snapshots, "clone_file", side_effect=damage_during_clone):
            self.assertEqual(self.take(2), {"id": "2", "created": True})
        self.assertEqual(self.saved(2, self.stable).read_bytes(), STABLE_BYTES)

    def test_live_file_changed_while_verifying_identical_snapshot_blocks_reuse(self):
        read_snapshot = snapshots._read_snapshot

        def edit_after_read(*args):
            previous = read_snapshot(*args)
            self.stable.write_bytes(b"edited" * 1024)
            return previous

        with mock.patch.object(snapshots, "_read_snapshot", side_effect=edit_after_read):
            with self.assertRaisesRegex(OSError, "stable.bin changed"):
                self.take(2, build_ref="new-ref")
        self.assert_only_first_snapshot()
        self.assertNotIn("new-ref", (self.folder / "1" / snapshots.META).read_text())

    def test_builds_survive_creation_of_an_excluded_folder_during_capture(self):
        check_tree = snapshots._check_tree
        for at, excluded, expected in ((2, "captures", "1"), (3, "save-states", "3")):
            with self.subTest(excluded=excluded):
                if expected == "3":
                    self.edited.write_bytes(NEW_BYTES)

                def create_excluded(*args, directory=excluded, **kwargs):
                    folder = self.root / directory
                    folder.mkdir()
                    (folder / "user-data").write_bytes(b"user data")
                    return check_tree(*args, **kwargs)

                with mock.patch.object(snapshots, "_check_tree", side_effect=create_excluded):
                    answer = self.take(at, build_ref=excluded)
                self.assertEqual(answer["id"], expected)
                meta = json.loads((self.folder / expected / snapshots.META).read_text())
                self.assertIn(excluded, meta["buildRefs"])
                self.assertFalse((self.folder / expected / "files" / excluded).exists())

    def test_probe_space_failure_cleans_up_and_allows_copy(self):
        for at, low_space in enumerate((errno.ENOSPC, errno.EDQUOT), 2):
            with self.subTest(low_space=low_space):
                self.edited.write_bytes(str(at).encode())

                def fail_probe(_source_fd, target, code=low_space):
                    target.touch()
                    raise OSError(code, "no space for clone probe")

                with (
                    mock.patch.object(snapshots, "supports_file_clone", wraps=host.supports_file_clone),
                    mock.patch.object(host, "clone_file", side_effect=fail_probe) as probe,
                ):
                    self.assertEqual(self.take(at), {"id": str(at), "created": True})
                probe.assert_called_once()
                self.assertEqual({entry.name for entry in (self.folder / str(at)).iterdir()}, {"files", snapshots.META})
                self.assertEqual(self.saved(at, self.stable).read_bytes(), STABLE_BYTES)

    def test_disk_full_during_backup_clone_leaves_project_and_history_intact(self):
        self.edited.write_bytes(NEW_BYTES)
        error = OSError(errno.ENOSPC, "disk full")
        with (
            mock.patch.object(host, "LINUX", True),
            mock.patch.object(host, "MACOS", False),
            mock.patch.object(fcntl, "ioctl", side_effect=error),
        ):
            with self.assertRaises(snapshots.SnapshotError) as failed:
                snapshots.restore(self.base, "game", self.root, "1", now_ms=2)
        self.assertEqual(failed.exception.code, "BACKUP_FAILED")
        self.assert_only_first_snapshot()
        self.assertEqual(self.edited.read_bytes(), NEW_BYTES)
        self.assertEqual(self.saved(1, self.edited).read_bytes(), OLD_BYTES)
