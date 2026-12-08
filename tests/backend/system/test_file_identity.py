"""Saved file identities keep the shape every release wrote, and are compared without their device number."""

import os
import unittest

from backend.system import file_identity
from tests.support import isolated_home


class FileIdentity(unittest.TestCase):
    def test_saved_identities_keep_the_released_shape(self):
        path = isolated_home(self).base / "file"
        path.write_text("x")
        info = os.lstat(path)
        self.assertEqual(file_identity.inode(info), [info.st_dev, info.st_ino])
        self.assertEqual(file_identity.stamp(info), [info.st_dev, info.st_ino, info.st_ctime_ns, info.st_size])

    def test_a_renumbered_device_is_the_same_entry_and_anything_else_is_not(self):
        self.assertTrue(file_identity.same([56, 7], [62, 7]))
        self.assertTrue(file_identity.same([56, 7, 8, 9], [62, 7, 8, 9]))
        self.assertTrue(file_identity.same(None, None))
        self.assertFalse(file_identity.same([56, 7], [56, 8]))
        self.assertFalse(file_identity.same([56, 7, 8, 9], [56, 7, 8, 10]))
        self.assertFalse(file_identity.same([56, 7], None))

    def test_only_a_device_and_an_inode_number_have_the_shape_of_a_saved_inode(self):
        self.assertTrue(file_identity.is_inode([56, 7]))
        for value in (None, [7], [56, 7, 8, 9], ["bad", 7], [56, True], "56", (56, 7)):
            self.assertFalse(file_identity.is_inode(value), value)


if __name__ == "__main__":
    unittest.main()
