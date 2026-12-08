"""File identities that are saved and compared again after a restart.

A saved identity starts with the device number (``st_dev``), the shape every release has written, so a gateway
still running the previous release reads what a newer broker wrote. The device number is never compared once saved:
btrfs numbers each subvolume when it is mounted, so after a reboot the same folder can report another ``st_dev``,
and comparing it read the user's own studio profile as someone else's. The path a saved identity is read back at
already fixes the filesystem, so the inode says which entry it is, and a file's change time and size say whether it
was rewritten. A comparison inside one process keeps the whole stat (``os.path.samestat``).
"""

from __future__ import annotations

import os


def inode(info: os.stat_result) -> list[int]:
    """Which entry a path names."""
    return [info.st_dev, info.st_ino]


def stamp(info: os.stat_result) -> list[int]:
    """Which entry a path names and whether it was rewritten since."""
    return [info.st_dev, info.st_ino, info.st_ctime_ns, info.st_size]


def is_inode(value) -> bool:
    """Whether a value read back has the shape ``inode`` saves."""
    return isinstance(value, list) and len(value) == 2 and all(type(part) is int for part in value)


def without_device(value):
    """A saved ``inode`` or ``stamp`` without its device number; anything else (``None``) as it is."""
    return value[1:] if isinstance(value, list) and value else value


def same(saved, current) -> bool:
    """Whether a saved ``inode`` or ``stamp`` names the same entry, unchanged, as one read now."""
    return without_device(saved) == without_device(current)
