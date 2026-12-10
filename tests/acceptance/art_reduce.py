"""A picture reduced for a background, as GB Studio compiles it, on project B after art_limits.py."""

import base64
import math
from pathlib import Path

from tests.acceptance.art import call, sidecar
from tests.support import encode_png

TOO_MANY = ("four color palettes", "unique 8x8px tiles")


def painting(x, y):
    """A sky fading down to hills under a sun, woven all over with fine threads: smooth colour, as a painting has,
    and more different tiles than a background may hold. 512 x 288."""
    across, down = x / 512, y / 288
    thread = (math.sin(x * 0.9 + y * 0.31) + math.sin(y * 1.3 - x * 0.17)) * 28
    if math.hypot(across - 0.7, down - 0.3) < 0.12:
        color = (250, 220 - 80 * down, 90 + thread)
    elif down > 0.6 + 0.08 * math.sin(across * 9):
        color = (40 + 90 * across + thread, 120 - 60 * (down - 0.6) + thread, 60)
    else:
        color = (70 + 150 * down + thread, 110 + 60 * across, 200 - 90 * down + thread)
    return (*(max(0, min(255, round(channel))) for channel in color), 255)


def check_art_reduce(suite, client_b):
    root = suite.project_b
    picture = encode_png(512, 288, painting)
    (root / "art/painting.png").write_bytes(picture)
    reduced = call(
        client_b, "graphics_reduce", {"sourcePath": "art/painting.png", "outputPath": "art/hills.png", "width": 256}
    )
    given = call(
        client_b,
        "graphics_reduce",
        {"sourcePng": base64.b64encode(picture).decode("ascii"), "outputPath": "art/given.png", "width": 256},
    )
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
    lines = log.read_text().splitlines() if log.is_file() else []
    warned = [line for line in lines if any(text in line for text in TOO_MANY)]
    suite.check(
        "A12",
        "A painting with more tiles than a background holds is reduced the same from a file and from its bytes, "
        "imports with automatic color, and GB Studio builds it with no palette or tile warning",
        (reduced.get("width"), reduced.get("height")) == (256, 144)
        and 4 <= reduced.get("palettes", 0) <= 7
        and reduced.get("mergedTiles", 0) > 0
        and reduced.get("analysis", {}).get("status") == "valid"
        and given.get("source", {}).get("path") == "art/given.source.png"
        and (root / "art/given.source.png").read_bytes() == picture
        and (root / "art/given.png").read_bytes() == (root / "art/hills.png").read_bytes()
        and imported.get("analysis", {}).get("status") == "valid"
        and sidecar(root, "assets/backgrounds/hills.png").get("autoColor") is True
        and "scene" in scene
        and built.get("success") is True
        and lines
        and not warned,
        reduced=reduced,
        given=given,
        imported=imported,
        warned=warned,
        diagnostics=built.get("diagnostics"),
    )
