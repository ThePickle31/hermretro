"""``chromatic_graphics_reduce``'s ``sourcePath``, made one the engine can read before it sees the call. The engine
reads a PNG inside the game; a generated picture is a file elsewhere on this machine, often a JPEG or a WebP. Such a
picture is written into the game as a PNG beside the output (``<output>.source.png``), never over a file.

The caller is the agent, which has a terminal as the same user: this step reads and writes nothing it could not.
"""

from __future__ import annotations

from pathlib import Path

from . import host
from .tool_args import tool_error

TOOL = "graphics_reduce"
# The engine's own limits for a PNG it reads (engine/src/graphics/graphics.js).
MAX_BYTES = 24 * 1024 * 1024
MAX_PIXELS = 4096 * 1024
KEPT_FOLDERS = ("assets", "project", "build")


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


def _decoded(picture: Path, kind: str, source: str):
    try:
        from PIL import Image
    except ImportError:
        raise Refused(
            "PICTURE_FORMAT",
            f"{source} is a {kind} picture, and this Hermes has no Pillow to read one. Convert it to a PNG with the "
            "terminal, then pass the PNG.",
        ) from None
    try:
        with Image.open(picture, formats=[kind]) as image:
            if image.width * image.height > MAX_PIXELS:
                raise Refused("PICTURE_TOO_LARGE", f"{source} has more than {MAX_PIXELS} pixels. Pass a smaller one.")
            return image.convert("RGB")
    except (OSError, ValueError, Image.DecompressionBombError) as error:
        raise Refused("PICTURE_FORMAT", f"{source} could not be read as a {kind} picture ({error}).") from None


def _copy_path(game: Path, output: str) -> Path:
    """Where the PNG copy goes: beside the output, inside the game and outside the folders the engine keeps."""
    target = (game / output).resolve()
    if target.suffix.lower() != ".png" or not target.is_relative_to(game):
        raise Refused("INVALID_REDUCE_PATH", "outputPath must be a .png path inside the game.")
    if target.relative_to(game).parts[0].lower() in KEPT_FOLDERS:
        raise Refused(
            "INVALID_REDUCE_PATH",
            "outputPath must be outside assets/, project/ and build/: write the picture under art/ and bring it in "
            "with chromatic_asset_import.",
        )
    return target.with_name(f"{target.stem}.source.png")


def _write_png(picture: Path, kind: str, source: str, copy: Path, game: Path) -> None:
    image = None if kind == "PNG" else _decoded(picture, kind, source)
    copy.parent.mkdir(parents=True, exist_ok=True)
    try:
        handle = copy.open("xb")
    except FileExistsError:
        kept = copy.relative_to(game).as_posix()
        raise Refused(
            "REDUCE_SOURCE_EXISTS",
            f"{kept} already holds a picture brought in for this output, and was left as it is. Pass it as "
            "sourcePath, or choose another outputPath.",
        ) from None
    try:
        with handle:
            if image is None:
                handle.write(picture.read_bytes())
            else:
                image.save(handle, "PNG")
    except BaseException:
        copy.unlink(missing_ok=True)
        raise


def game_source(root: str | None, arguments: dict) -> dict:
    """The call's arguments with a ``sourcePath`` the engine can read. What the engine refuses itself (no project,
    a missing argument) is left for it to refuse."""
    source, output = arguments.get("sourcePath"), arguments.get("outputPath")
    if not root or not isinstance(source, str) or not isinstance(output, str):
        return arguments
    if source.startswith(("http://", "https://")):
        raise Refused(
            "PICTURE_IS_A_LINK",
            "sourcePath is a link. Download it into the game with the terminal (under art/), then pass that file.",
        )
    game = Path(root).resolve()
    try:
        picture = (game / Path(source).expanduser()).resolve(strict=True)
        size = picture.stat().st_size
        with picture.open("rb") as handle:
            kind = _format(handle.read(12))
    except OSError:
        raise Refused("PICTURE_NOT_FOUND", f"{source} is not a file on this machine.") from None
    if kind == "PNG" and picture.is_relative_to(game):
        return arguments
    if kind is None:
        raise Refused("PICTURE_FORMAT", f"{source} is not a PNG, JPEG or WebP picture.")
    if size > MAX_BYTES:
        raise Refused("PICTURE_TOO_LARGE", f"{source} is larger than {MAX_BYTES // (1024 * 1024)} MB.")
    copy = _copy_path(game, output)
    _write_png(picture, kind, source, copy, game)
    return {**arguments, "sourcePath": copy.relative_to(game).as_posix()}


def bringing_in(handler):
    """``handler`` for chromatic_graphics_reduce, called with a ``sourcePath`` the engine can read."""

    def reduce(args: dict, **kwargs) -> object:
        ids = (str(kwargs.get("conversation_id") or ""), str(kwargs.get("session_id") or ""))
        try:
            args = game_source(host._chat_project(*ids), args if isinstance(args, dict) else {})
        except Refused as refused:
            return tool_error(str(refused), refused.code)
        except OSError as error:
            return tool_error(f"The picture could not be written into the game ({error}).", "PICTURE_NOT_COPIED")
        return handler(args, **kwargs)

    return reduce
