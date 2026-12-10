"""``chromatic_graphics_reduce``'s ``sourcePath``, made a picture the engine can take. The engine reads a PNG inside
the game; a generated picture is a file elsewhere on this machine, often a JPEG or a WebP. Such a picture goes to the
engine as its PNG bytes (``sourcePng``), and the engine keeps it in the game beside the output.

Nothing is written here: the engine writes, once the broker has let the call through.
"""

from __future__ import annotations

import base64
import io
from pathlib import Path

from . import host
from .tool_args import tool_error

TOOL = "graphics_reduce"
# The engine's own limits for a PNG (engine/src/graphics/graphics.js).
MAX_BYTES = 24 * 1024 * 1024
MAX_SIDE = 4096
MAX_PIXELS = 4096 * 1024


class Refused(Exception):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


def _format(head: bytes) -> str | None:
    if head.startswith(b"\x89PNG\r\n\x1a\n"):
        return "PNG"
    if head.startswith(b"\xff\xd8\xff"):
        return "JPEG"
    if head[:4] == b"RIFF" and head[8:12] == b"WEBP":
        return "WEBP"
    return None


def _as_png(picture: Path, kind: str, source: str) -> bytes:
    """A JPEG or WebP as a PNG's bytes, turned the way its EXIF orientation shows it."""
    try:
        from PIL import Image, ImageOps
    except ImportError:
        raise Refused(
            "PICTURE_FORMAT",
            f"{source} is a {kind} picture, and this Hermes has no Pillow to read one. Convert it to a PNG with the "
            "terminal, then pass the PNG.",
        ) from None
    try:
        with Image.open(picture, formats=[kind]) as image:
            if max(image.size) > MAX_SIDE or image.width * image.height > MAX_PIXELS:
                raise Refused(
                    "PICTURE_TOO_LARGE",
                    f"{source} is {image.width} x {image.height} pixels: at most {MAX_SIDE} a side and {MAX_PIXELS} "
                    "in all. Pass a smaller one.",
                )
            png = io.BytesIO()
            ImageOps.exif_transpose(image).convert("RGB").save(png, "PNG")
            return png.getvalue()
    except (OSError, ValueError, Image.DecompressionBombError) as error:
        raise Refused("PICTURE_FORMAT", f"{source} could not be read as a {kind} picture ({error}).") from None


def engine_source(root: str | None, arguments: dict) -> dict:
    """The call's arguments, with a picture the engine cannot read given as ``sourcePng``. A PNG in the game named
    as one, and what the engine refuses itself (no project, a missing argument), stay as they are."""
    source = arguments.get("sourcePath")
    if not root or not isinstance(source, str):
        return arguments
    if source.startswith(("http://", "https://")):
        raise Refused(
            "PICTURE_IS_A_LINK",
            "sourcePath is a link. Download it into the game's scratch/ folder with the terminal, then pass that file.",
        )
    game = Path(root).resolve()
    try:
        picture = (game / Path(source).expanduser()).resolve(strict=True)
        size = picture.stat().st_size
        with picture.open("rb") as handle:
            kind = _format(handle.read(12))
    except OSError:
        raise Refused("PICTURE_NOT_FOUND", f"{source} is not a file on this machine.") from None
    if kind == "PNG" and picture.suffix.lower() == ".png" and picture.is_relative_to(game):
        return arguments
    if kind is None:
        raise Refused("PICTURE_FORMAT", f"{source} is not a PNG, JPEG or WebP picture.")
    if size > MAX_BYTES:
        raise Refused("PICTURE_TOO_LARGE", f"{source} is larger than {MAX_BYTES // (1024 * 1024)} MB.")
    png = picture.read_bytes() if kind == "PNG" else _as_png(picture, kind, source)
    rest = {key: value for key, value in arguments.items() if key != "sourcePath"}
    return {**rest, "sourcePng": base64.b64encode(png).decode("ascii")}


def bringing_in(handler):
    """``handler`` for chromatic_graphics_reduce, called with a picture the engine can take."""

    def reduce(args: dict, **kwargs) -> object:
        ids = (str(kwargs.get("conversation_id") or ""), str(kwargs.get("session_id") or ""))
        try:
            args = engine_source(host._chat_project(*ids), args if isinstance(args, dict) else {})
        except Refused as refused:
            return tool_error(str(refused), refused.code)
        except OSError as error:
            return tool_error(f"The picture could not be read ({error}).", "PICTURE_NOT_FOUND")
        return handler(args, **kwargs)

    return reduce
