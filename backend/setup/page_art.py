"""The pictures the page asks for instead of carrying them in its bundle: the cartridge and the provider logos,
from ``art/`` in the plugin folder, as data URLs."""

from __future__ import annotations

import base64
from pathlib import Path

from ..system import paths

TYPES = {".png": "image/png", ".svg": "image/svg+xml"}


def data_url(path: Path) -> str:
    return f"data:{TYPES[path.suffix]};base64,{base64.b64encode(path.read_bytes()).decode('ascii')}"


def page_art() -> dict:
    providers = paths.ART_DIR / "providers"
    return {
        "ok": True,
        "cart": data_url(paths.ART_DIR / "cart-hermretro.png"),
        "logos": {path.name: data_url(path) for path in sorted(providers.iterdir()) if path.suffix in TYPES},
    }
