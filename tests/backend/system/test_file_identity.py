"""Saved file identities hold no device number, and read the ones earlier releases saved with it."""

import os
import unittest

from backend.system import file_identity
from tests.support import isolated_home


class FileIdentity(unittest.TestCase):
    def test_a_saved_identity_holds_no_device_number(self):
        path = isolated_home(self).base / "file"
        path.write_text("x")
        info = os.lstat(path)
        self.assertEqual(file_identity.inode(info), [info.st_ino])
        self.assertEqual(file_identity.stamp(info), [info.st_ino, info.st_ctime_ns, info.st_size])

    def test_an_identity_saved_with_its_device_number_is_read_without_it(self):
        self.assertEqual(file_identity.saved([62, 7], 1), [7])
        self.assertEqual(file_identity.saved([62, 7, 8, 9], 3), [7, 8, 9])
        self.assertEqual(file_identity.saved([7], 1), [7])
        self.assertEqual(file_identity.saved([7, 8, 9], 3), [7, 8, 9])
        self.assertIsNone(file_identity.saved(None, 1))


if __name__ == "__main__":
    unittest.main()
