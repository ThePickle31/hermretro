import os
import unittest
from unittest import mock

from backend.system import safe_io
from tests.support import isolated_home


class SafeIO(unittest.TestCase):
    def setUp(self):
        self.folder = isolated_home(self).base / "files"
        self.folder.mkdir()
        self.path = self.folder / "file"

    def test_atomic_publication_keeps_the_first_writer_and_cleans_failed_replacements(self):
        safe_io.atomic_write_bytes(self.path, b"original", replace=False)
        safe_io.atomic_write_bytes(self.path, b"other", replace=False)
        with mock.patch.object(os, "replace", side_effect=OSError("full")), self.assertRaises(OSError):
            safe_io.atomic_write_bytes(self.path, b"replacement")
        self.assertEqual(self.path.read_bytes(), b"original")
        self.assertEqual(list(self.folder.iterdir()), [self.path])
        safe_io.atomic_write_bytes(self.path, b"updated")
        self.assertEqual(self.path.read_bytes(), b"updated")

    def test_reads_are_bounded_and_do_not_follow_a_link(self):
        self.path.write_bytes(b"123")
        data, info = safe_io.read_nofollow(self.path, max_bytes=3)
        self.assertEqual((data, info.st_ino), (b"123", self.path.stat().st_ino))
        with self.assertRaises(safe_io.FileTooLarge):
            safe_io.read_nofollow(self.path, max_bytes=2)
        link = self.folder / "link"
        link.symlink_to(self.path)
        with self.assertRaises(OSError):
            safe_io.read_nofollow(link, max_bytes=3)

    def test_a_fifo_is_rejected_without_waiting_for_a_writer(self):
        os.mkfifo(self.path)
        real_open = os.open

        def checked_open(path, flags):
            self.assertTrue(flags & os.O_NONBLOCK)
            return real_open(path, flags)

        with mock.patch.object(os, "open", side_effect=checked_open), self.assertRaises(OSError):
            safe_io.read_nofollow(self.path, max_bytes=3)
