"""How a game's ``art/`` is organized: the source of its art, kept beside the project and published with its source.
Standard library only.

``art/`` mirrors ``assets/``: ``art/sprites/hero.png`` is the source of ``assets/sprites/hero.png``, with the script
that draws it and its metadata beside it (``art/sprites/hero.mjs``, ``art/sprites/hero.json``); a cover's source goes
in ``art/cover/``, and files the whole game shares (a level map, a palette) directly in ``art/``. ``check`` reports
what does not follow that, as layout warnings that never block anything; ``tidy`` fixes the one part that can be
fixed without asking, the line endings of the text files the agent writes there.

Only what a publish holds is looked at (``release.files``): no linked ``art/``, nothing reached through a link,
no hidden file, no editor leftover and no Python cache folder. GB Studio's files (``project/``, ``assets/``, the
``.gbsproj``) are never written here; ``assets/`` is only listed, to tell an art file named after the asset it mirrors.
"""

from __future__ import annotations

import json
import os
import tempfile
from pathlib import Path

from .project import PYTHON_CACHE, SAVE_LEFTOVERS

ART = "art"
# The codes of check's warnings.
CODES = frozenset({"ART_FOLDER", "ART_NAME", "ART_FILE", "ART_FORMAT"})
# The folders of art/: assets/'s own (one per kind of asset), and the cover's.
KINDS = ("avatars", "backgrounds", "cover", "emotes", "fonts", "music", "sounds", "sprites", "tilesets", "ui")
# The kinds of file art/ holds: images, their metadata and data, the scripts that draw them, audio sources, and
# editors' own files and palettes.
FILE_KINDS = frozenset(
    {
        ".png",
        ".json",
        ".txt",
        ".md",
        ".gbsres",
        ".mjs",
        ".js",
        ".py",
        ".uge",
        ".mod",
        ".wav",
        ".sav",
        ".vgm",
        ".vgz",
        ".aseprite",
        ".ase",
        ".pxo",
        ".tmx",
        ".tmj",
        ".gpl",
        ".pal",
    }
)
# The text files tidy may rewrite: ones only the agent writes. JSON is not among them: art/ may hold a GB Studio
# resource kept byte for byte (a native sprite import checks its SHA-256), so JSON is only checked, never rewritten,
# and a GB Studio resource (``_resourceType``) not even checked.
TIDY_KINDS = frozenset({".md", ".txt", ".mjs", ".js", ".py"})
MAX_FILES = 5_000
NOT_UTF8 = "is not UTF-8 text: save it as UTF-8"
MAX_TEXT_BYTES = 1024 * 1024


def check(root: Path) -> list[dict]:
    """The layout warnings for ``root``'s ``art/``, each ``{code, path, message}``. Never raises: a file that cannot
    be read is skipped."""
    warnings, folders = [], set()
    try:
        files = art_files(Path(root))
    except OSError:
        return []
    for relative, path in files:
        parts = relative.split("/")[1:]
        if len(parts) > 1 and parts[0] not in KINDS and parts[0] not in folders:
            folders.add(parts[0])
            warnings.append(
                _finding(
                    "ART_FOLDER",
                    f"{ART}/{parts[0]}",
                    f"{ART}/{parts[0]}/ is not one of art/'s folders ({', '.join(KINDS)}): move its files to the "
                    "folder of the assets they make, or to art/ itself when the whole game shares them.",
                )
            )
        if not well_named(Path(root), parts):
            warnings.append(
                _finding("ART_NAME", relative, f"Rename {relative} in lowercase with dashes, without spaces.")
            )
        suffix = path.suffix.lower()
        if suffix not in FILE_KINDS:
            warnings.append(
                _finding("ART_FILE", relative, f"{relative} is not a kind of file art/ holds: keep it in scratch/.")
            )
        elif suffix in TIDY_KINDS or suffix == ".json":
            problem = format_problem(path)
            if problem:
                warnings.append(_finding("ART_FORMAT", relative, f"{relative} {problem}."))
    return warnings


def tidy(root: Path) -> list[str]:
    """Give every text file the agent wrote in ``art/`` LF line endings and a final newline, in place: only the bytes
    of those line endings change, the file keeps its mode, and a file that is not UTF-8 is left as it is. Returns
    the paths it rewrote. The caller holds the game folder's lock."""
    root = Path(root)
    art = (root / ART).resolve()
    rewrote = []
    for relative, path in art_files(root):
        if path.suffix.lower() not in TIDY_KINDS:
            continue
        try:
            data = _text_bytes(path)
            if data is None or format_problem(path) in (None, NOT_UTF8):
                continue
            fixed = data.replace(b"\r\n", b"\n").replace(b"\r", b"\n")
            if fixed and not fixed.endswith(b"\n"):
                fixed += b"\n"
            real = path.resolve()
            if fixed == data or art not in real.parents or path.is_symlink():
                continue
            _replace(real, fixed)
        except OSError:
            continue
        rewrote.append(relative)
    return rewrote


def art_files(root: Path) -> list[tuple[str, Path]]:
    """The regular files a publish of the source holds under ``art/``, sorted, as (relative path, path): none when
    ``art/`` is a link, nothing reached through a linked folder, no hidden name, no editor leftover and nothing in a
    Python cache folder. At most MAX_FILES."""
    art = root / ART
    if art.is_symlink() or not art.is_dir():
        return []
    found = []
    for directory, folders, names in os.walk(art):
        folders[:] = sorted(
            name
            for name in folders
            if not name.startswith(".") and name != PYTHON_CACHE and not Path(directory, name).is_symlink()
        )
        for name in sorted(names):
            path = Path(directory, name)
            if name.startswith(".") or name.endswith(SAVE_LEFTOVERS) or path.is_symlink() or not path.is_file():
                continue
            found.append((path.relative_to(root).as_posix(), path))
            if len(found) >= MAX_FILES:
                return found
    return found


def well_named(root: Path, parts: list[str]) -> bool:
    """Whether an art file's path below ``art/`` is named the way new files are: lowercase, no spaces, words joined by
    dashes. An underscore is the name of the asset it mirrors: a folder that ``assets/`` has in the same place, or a
    file whose stem is a regular file's under ``assets/`` beside it (``art/sprites/rolling_can.mjs`` beside
    ``assets/sprites/rolling_can.png``)."""
    if any(" " in part or part != part.lower() for part in parts):
        return False
    *folders, name = parts
    mirrored = root.joinpath("assets", *folders) if folders and folders[0] in KINDS else None
    if any("_" in folder for folder in folders) and not (mirrored and mirrored.is_dir() and not mirrored.is_symlink()):
        return False
    if "_" not in name:
        return True
    if mirrored is None:
        return False
    try:
        entries = list(mirrored.iterdir())
    except OSError:
        return False
    return any(entry.is_file() and stem(entry.name) == stem(name) for entry in entries)


def stem(name: str) -> str:
    """A file's name without its extension, and a GB Studio sidecar's without the asset's too (``hero.mjs`` and
    ``hero.png.gbsres`` are ``hero``; ``boss.walk.png`` is ``boss.walk``)."""
    if name.lower().endswith(".gbsres"):
        name = name[: -len(".gbsres")]
    return Path(name).stem


def format_problem(path: Path) -> str | None:
    """What is wrong with a text file's encoding, line endings or (JSON) indentation, or None (a file too large to read
    is not checked, and neither is a GB Studio resource)."""
    try:
        data = _text_bytes(path)
    except OSError:
        return None
    if data is None:
        return None
    try:
        text = data.decode("utf-8")
    except UnicodeDecodeError:
        return NOT_UTF8
    value = _json(text) if path.suffix.lower() == ".json" else None
    if isinstance(value, dict) and "_resourceType" in value:
        return None  # GB Studio's, kept as GB Studio wrote it
    if "\r" in text:
        return "has Windows or old Mac line endings: use LF"
    if text and not text.endswith("\n"):
        return "does not end with a newline"
    if path.suffix.lower() != ".json":
        return None
    if value is _INVALID:
        return "is not valid JSON"
    return None if _indented(text, value) else "is not JSON indented by 2 spaces"


def _indented(text: str, value) -> bool:
    """Whether JSON text is laid out with 2-space indents: a list or object with anything in it spans lines, and each
    line starts with exactly 2 spaces for every list or object it is inside (a closing bracket one level out)."""
    lines = text.rstrip("\n").split("\n")
    if isinstance(value, (list, dict)) and value and len(lines) == 1:
        return False
    depth = 0
    for line in lines:
        body = line.lstrip(" ")
        closing = body[:1] in ("]", "}")
        if len(line) - len(body) != 2 * (depth - 1 if closing else depth):
            return False
        depth += _depth_change(body)
    return True


def _depth_change(line: str) -> int:
    """How many lists and objects a line of JSON opens minus how many it closes, outside its strings."""
    change, quoted, escaped = 0, False, False
    for char in line:
        if escaped:
            escaped = False
        elif quoted:
            escaped = char == "\\"
            quoted = char != '"'
        elif char == '"':
            quoted = True
        elif char in "[{":
            change += 1
        elif char in "]}":
            change -= 1
    return change


_INVALID = object()


def _json(text: str):
    """The value of strict JSON text (no NaN or Infinity), or _INVALID."""
    try:
        return json.loads(text, parse_constant=_refuse)
    except (ValueError, RecursionError):
        return _INVALID


def _refuse(name: str):
    raise ValueError(f"{name} is not JSON")


def _text_bytes(path: Path) -> bytes | None:
    if path.stat().st_size > MAX_TEXT_BYTES:
        return None
    return path.read_bytes()


def _replace(path: Path, data: bytes) -> None:
    """Replace ``path``'s bytes atomically, keeping its mode."""
    mode = path.stat().st_mode & 0o7777
    handle, temporary = tempfile.mkstemp(prefix=f".{path.name}.", suffix=".tmp", dir=str(path.parent))
    try:
        with os.fdopen(handle, "wb") as stream:
            stream.write(data)
        os.chmod(temporary, mode)
        os.replace(temporary, path)
    except BaseException:
        Path(temporary).unlink(missing_ok=True)
        raise


def _finding(code: str, path: str, message: str) -> dict:
    return {"code": code, "path": path, "message": message}
