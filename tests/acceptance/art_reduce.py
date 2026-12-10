"""A picture reduced for a background, as GB Studio compiles it, on project B after art_limits.py."""

import math
from pathlib import Path

from tests.acceptance.art import call, sidecar
from tests.support import encode_png

TOO_MANY = ("four color palettes", "unique 8x8px tiles")


def painting(x, y):
    """A sky fading down to striped hills under a sun: smooth colour, as a painting has, 400 x 300."""
    across, down = x / 400, y / 300
    if math.hypot(across - 0.7, down - 0.3) < 0.12:
        return (250, int(220 - 80 * down), 90, 255)
    if down > 0.6 + 0.08 * math.sin(across * 9):
        return (int(40 + 90 * across), int(120 - 60 * (down - 0.6)), int(60 + 40 * math.sin(across * 40) ** 2), 255)
    return (int(70 + 150 * down), int(110 + 60 * across), int(200 - 90 * down), 255)


def check_art_reduce(suite, client_b):
    root = suite.project_b
    (root / "art/painting.png").write_bytes(encode_png(400, 300, painting))
    reduced = call(client_b, "graphics_reduce", {"sourcePath": "art/painting.png", "outputPath": "art/hills.png"})
    imported = call(
        client_b,
        "asset_import",
        {
            "assetPath": "assets/backgrounds/hills.png",
            "kind": "background",
            "sourcePath": "art/hills.png",
            "background": {"autoColor": True},
        },
    )
    scene = call(client_b, "scene_create", {"name": "Hills", "backgroundId": imported.get("id")})
    built = call(client_b, "rom_build", {})
    log = Path(built.get("logPath") or "")
    warned = [line for line in (log.read_text().splitlines() if log.is_file() else ["no build log"]) if "hills" in line]
    suite.check(
        "A12",
        "A painting reduced for a background imports with automatic color and GB Studio builds it with no palette "
        "or tile warning",
        (reduced.get("width"), reduced.get("height")) == (160, 144)
        and 4 <= reduced.get("palettes", 0) <= 7
        and reduced.get("analysis", {}).get("status") == "valid"
        and imported.get("analysis", {}).get("status") == "valid"
        and sidecar(root, "assets/backgrounds/hills.png").get("autoColor") is True
        and "scene" in scene
        and built.get("success") is True
        and not any(text in line for line in warned for text in TOO_MANY),
        reduced=reduced,
        imported=imported,
        warned=warned,
        diagnostics=built.get("diagnostics"),
    )
