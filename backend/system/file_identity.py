"""File identities saved and compared again after a restart.

A saved identity starts with ``st_dev``, the shape every release has written, so a gateway still running the previous
release reads what a newer broker wrote. The device number is never compared once saved: btrfs numbers each subvolume
when it is mounted, so after a reboot the same folder can report another ``st_dev``. The path it is read back at
already fixes the filesystem. A comparison inside one process keeps the whole stat (``os.path.samestat``).
"""

from __future__ import annotations

import os


def inode(info: os.stat_result) -> list[int]:
    return [info.st_dev, info.st_ino]


def stamp(info: os.stat_result) -> list[int]:
    return [info.st_dev, info.st_ino, info.st_ctime_ns, info.st_size]


def is_inode(value) -> bool:
    return isinstance(value, list) and len(value) == 2 and all(type(part) is int for part in value)


def without_device(value):
    return value[1:] if isinstance(value, list) and value else value


def same(saved, current) -> bool:
    return without_device(saved) == without_device(current)
