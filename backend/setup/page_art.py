"""The pictures the page asks for instead of carrying them in its bundle: the cartridge and the provider logos,
from ``art/`` in the plugin folder, as data URLs. Only regular files are read, never through a link."""

from __future__ import annotations

import base64
import os
import stat
from pathlib import Path

from ..system import paths

TYPES = {".png": "image/png", ".svg": "image/svg+xml"}


def regular(path: Path) -> bool:
    return stat.S_ISREG(path.lstat().st_mode)


def data_url(path: Path) -> str:
    with open(os.open(path, os.O_RDONLY | os.O_NOFOLLOW), "rb") as file:
        if not stat.S_ISREG(os.fstat(file.fileno()).st_mode):
            raise FileNotFoundError(f"{path} is not a regular file")
        data = file.read()
    return f"data:{TYPES[path.suffix]};base64,{base64.b64encode(data).decode('ascii')}"


def page_art() -> dict:
    providers = paths.ART_DIR / "providers"
    if providers.is_symlink():
        raise FileNotFoundError(f"{providers} is a link")
    return {
        "ok": True,
        "cart": data_url(paths.ART_DIR / "cart-hermretro.png"),
        "logos": {
            path.name: data_url(path) for path in sorted(providers.iterdir()) if path.suffix in TYPES and regular(path)
        },
    }
