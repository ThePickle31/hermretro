"""The pictures the page asks for instead of carrying them in its bundle: the cartridge and the provider logos,
from ``art/`` in the plugin folder, as data URLs. Only regular files are read, never through a link: ``art`` and
``providers`` are opened without following one, and every file relative to them."""

from __future__ import annotations

import base64
import os
import stat
from contextlib import contextmanager

from ..system import paths

TYPES = {".png": "image/png", ".svg": "image/svg+xml"}
FOLDER = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
# O_NONBLOCK lets a FIFO be identified and refused before the reader waits for a writer.
FILE = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK


@contextmanager
def opened(name: str, flags: int, dir_fd: int | None = None):
    fd = os.open(name, flags, dir_fd=dir_fd)
    try:
        yield fd
    finally:
        os.close(fd)


def regular(name: str, folder: int) -> bool:
    return stat.S_ISREG(os.stat(name, dir_fd=folder, follow_symlinks=False).st_mode)


def data_url(name: str, folder: int) -> str:
    with opened(name, FILE, folder) as fd:
        if not stat.S_ISREG(os.fstat(fd).st_mode):
            raise FileNotFoundError(f"{name} is not a regular file")
        with os.fdopen(fd, "rb", closefd=False) as stream:
            data = stream.read()
    kind = TYPES[os.path.splitext(name)[1]]
    return f"data:{kind};base64,{base64.b64encode(data).decode('ascii')}"


def page_art() -> dict:
    with (
        opened(str(paths.ART_DIR.parent), os.O_RDONLY | os.O_DIRECTORY) as plugin,
        opened(paths.ART_DIR.name, FOLDER, plugin) as art,
        opened("providers", FOLDER, art) as providers,
    ):
        return {
            "ok": True,
            "cart": data_url("cart-hermretro.png", art),
            "logos": {
                name: data_url(name, providers)
                for name in sorted(os.listdir(providers))
                if os.path.splitext(name)[1] in TYPES and regular(name, providers)
            },
        }
