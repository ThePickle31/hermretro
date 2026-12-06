"""File identities that are saved and compared again after a restart.

A device number (``st_dev``) never goes in one. btrfs numbers each subvolume when it is mounted, so after a reboot
the same folder can report another ``st_dev``, and a saved ``[st_dev, st_ino]`` stops matching: setup read the
user's own studio profile as someone else's. The path a saved identity is read back at already fixes the
filesystem, so the inode says which entry it is, and a file's change time and size say whether it was rewritten.
A comparison inside one process keeps the whole stat (``os.path.samestat``).
"""

from __future__ import annotations

import os


def inode(info: os.stat_result) -> list[int]:
    """Which entry a path names."""
    return [info.st_ino]


def stamp(info: os.stat_result) -> list[int]:
    """Which entry a path names and whether it was rewritten since."""
    return [info.st_ino, info.st_ctime_ns, info.st_size]


def saved(value, size: int):
    """A saved identity, read without the device number releases before this one wrote first.

    ``size`` is the length of the current shape (1 for ``inode``, 3 for ``stamp``); a list one longer is the old one.
    """
    if isinstance(value, list) and len(value) == size + 1:
        return value[1:]
    return value
