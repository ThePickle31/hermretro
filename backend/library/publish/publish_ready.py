"""Nothing here reaches the network.

A game is ready when its layout has no problem; its card is complete and names a licence whose ``LICENSE`` text it
has; it has a README of its own (``readme_problems``); its ROM is the last build of its sources (for a game with its source, ``pipeline.rom_state``: digests, never file
times), fits a Chromatic cartridge and is the one ``game.json``'s ``romSha256`` names; a publish with the source has
the project; the pre-publish scan (``publish_scan``) blocks nothing; and the files a publish would hold pass the very
checks an install of them runs (``installable``: ``install_git.tree_problems``, ``install_check.take_payload`` and
``install_check.check``), so a ready game is one others can install.

Two warnings never block: a README link to a file the publish does not hold (``readme_links``), and an asset of a
GB Studio game's publish with the source that nothing in the project uses (``unused_assets``).
"""

from __future__ import annotations

import json
import posixpath
import re
import shutil
import tempfile
from pathlib import Path, PurePosixPath
from urllib.parse import unquote

from ... import catalog
from ...catalog import cartridge, game_card, layout, licence, pipeline, release
from ...catalog import install_check, install_git
from . import publish_scan
from ...catalog import game_project_file
from ...catalog import file_sha256


def readiness(root: Path, *, source: bool, last_build: dict | None = None, sources: str | None = None) -> dict:
    """``{ok, problems, warnings}`` (module docstring). ``last_build`` is the library's record of the game's last build
    (``games.json``'s ``lastBuild``), which says what a game with its source was built from; ``sources`` the source
    digest to hold it to (a publish's copy: the game's), else the folder's own. Each finding is ``{code, path,
    message}``; the warnings are the scan's."""
    root = Path(root)
    problems = list(layout.check(root)["problems"])
    card = game_card.status(root, strict=True)
    if not card["complete"]:
        problems.append(_finding("CARD", game_card.CARD_FILE, "The game card is missing " + ", ".join(card["missing"])))
    stored = game_card.load(root)
    problems += licence_problems(root, stored)
    problems += readme_problems(root)
    problems += rom_problems(root, last_build, sources)
    if source and game_project_file(root) is None:
        problems.append(_finding("NO_SOURCE", "", "The game has no source to publish."))
    found = scan(root, source=source)
    problems += found["blocking"]
    if not problems:
        problems += installable(root, source=source)
    names = release.files(root, source=source)
    warnings = found["warnings"] + readme_links(root, names) + unused_assets(root, names)
    return {"ok": not problems, "problems": problems, "warnings": warnings}


def rom_problems(root: Path, last_build: dict | None, sources: str | None) -> list[dict]:
    problems = []
    stored = game_card.load(root)
    relative = layout.game_rom(root)
    rom = root / relative
    if not (rom.is_file() and not rom.is_symlink()):
        problems.append(_finding("NO_ROM", relative, "The game has not been built."))
    else:
        if game_project_file(root) is not None and (why := pipeline.rom_state(root, last_build, sources)["problem"]):
            problems.append(_finding("ROM_OLD", relative, why))
        info = cartridge.inspect(rom)
        for problem in info["problems"] + cartridge.check_name(info, relative):
            problems.append(_finding("ROM_UNFIT", relative, problem["message"]))
        if stored.get("romSha256") != file_sha256(rom):
            problems.append(_finding("ROM_SHA_STALE", relative, "game.json's romSha256 is not this ROM; build again."))
    return problems


def scan(root: Path, *, source: bool) -> dict:
    """``{blocking, warnings}``: what a publish of the game would carry that it must not (``publish_scan``)."""
    return publish_scan.scan(Path(root), release.files(root, source=source))


def readme_problems(root: Path) -> list[dict]:
    """``NO_README`` unless the game has a README someone wrote for it: a regular ``README.md`` a publish holds, with
    text in it, that is neither a template project's nor one an older hermretro made from the card. Only publishing
    asks for it: installing, updating and presenting a game never do."""
    path = root / "README.md"
    try:
        written = "README.md" in release.files(root, source=False) and not layout.replaceable(path)
        written = written and bool(path.read_text(encoding="utf-8").strip())
    except (OSError, ValueError):
        written = False
    if written:
        return []
    return [_finding("NO_README", "README.md", "The game has no README of its own: write the game's README.md.")]


# A Markdown link's or image's target, a reference definition's, or an HTML image's source.
_LINK = re.compile(
    r"\]\(\s*<?([^()\s<>]+)>?[^)]*\)|^ {0,3}\[[^\]]+\]:\s*<?(\S+?)>?(?:\s|$)|<img\b[^>]*?\bsrc=[\"']([^\"']+)",
    re.MULTILINE | re.IGNORECASE,
)
_SCHEME = re.compile(r"^[a-z][a-z0-9+.-]*:", re.IGNORECASE)


def readme_links(root: Path, names: list[str]) -> list[dict]:
    """``README_LINK`` for each relative link in ``README.md`` to a file or folder that is not among ``names`` (what
    the publish holds): it opens here and is broken in the repository. Web links and anchors are not looked at."""
    try:
        text = (Path(root) / "README.md").read_text(encoding="utf-8")
    except (OSError, ValueError):
        return []
    held = set(names) | {str(parent) for name in names for parent in PurePosixPath(name).parents}
    missing = []
    for match in _LINK.finditer(text):
        target = next(group for group in match.groups() if group)
        if _SCHEME.match(target) or target.startswith(("#", "//")):
            continue
        path = posixpath.normpath(unquote(target.split("#")[0].split("?")[0]).lstrip("/"))
        if path != "." and path not in held and path not in missing:
            missing.append(path)
    return [
        _finding("README_LINK", "README.md", f"README.md links to {path}, which the publish does not hold.")
        for path in missing
    ]


def unused_assets(root: Path, names: list[str]) -> list[dict]:
    """``UNUSED_ASSET`` for each asset among ``names`` (a GB Studio game's publish with the source) whose ID no file
    of the project, its plugins or its ``.gbsproj`` names: no scene, script or setting uses it, so it goes out with the
    source but is not in the game (an earlier version of a picture, say). A game written in C uses an asset by
    including it from ``src/``, which no ID shows."""
    root = Path(root)
    if catalog.project.game_kind(root) != "gbstudio":
        return []
    sidecars = [name for name in names if name.startswith("assets/") and name.endswith(".gbsres")]
    users = [
        name for name in names if name.startswith(("project/", "plugins/")) or catalog.descriptors.is_project_name(name)
    ]
    if not sidecars:
        return []
    try:
        named = "\n".join((root / name).read_text(encoding="utf-8", errors="replace") for name in users).lower()
    except OSError:
        return []
    found = []
    for sidecar in sidecars:
        try:
            asset_id = json.loads((root / sidecar).read_text(encoding="utf-8")).get("id")
        except (OSError, ValueError, AttributeError):
            continue
        asset = sidecar.removesuffix(".gbsres")
        if isinstance(asset_id, str) and asset_id and asset_id.lower() not in named and asset in names:
            message = f"{asset} is used by no scene, script or setting: it goes out with the source, not in the game."
            found.append(_finding("UNUSED_ASSET", asset, message))
    return found


def licence_problems(root: Path, card: dict) -> list[dict]:
    """``NO_LICENSE`` (the card names none), ``NO_LICENSE_TEXT`` (the game has no ``LICENSE``) or ``LICENSE_STALE``
    (the ``LICENSE`` hermretro wrote is not the card's licence: ``layout.ensure`` writes it again). A ``LICENSE`` of the
    user's own is theirs to keep in step with the card."""
    if licence.chosen(card) is None:
        return [_finding("NO_LICENSE", game_card.CARD_FILE, "The game names no licence; choose one first.")]
    path = Path(root) / licence.LICENSE_FILE
    if not (path.is_file() and not path.is_symlink()):
        return [_finding("NO_LICENSE_TEXT", licence.LICENSE_FILE, "The game has no LICENSE file for its licence.")]
    if layout.licence_replaceable(root, path) and path.read_text(encoding="utf-8", errors="replace") != licence.text(
        root, card
    ):
        return [
            _finding("LICENSE_STALE", licence.LICENSE_FILE, "LICENSE is not the card's licence; save the card again.")
        ]
    return []


def installable(root: Path, *, source: bool) -> list[dict]:
    """What an install of exactly the files a publish holds would refuse, each as ``INSTALL_<its code>``: the files go
    through the install's own tree, payload and folder checks, in a copy made for them."""
    root = Path(root)
    names = release.files(root, source=source)
    entries = [{"path": name, "mode": "100644", "kind": "blob", "size": (root / name).stat().st_size} for name in names]
    problems = install_git.tree_problems(
        entries, max_files=install_check.MAX_FILES, max_total=install_check.MAX_TOTAL_BYTES
    )
    if not problems:
        with tempfile.TemporaryDirectory(prefix="hermretro-publish-") as folder:
            checkout, game = Path(folder) / "checkout", Path(folder) / "game"
            for name in names:
                (checkout / name).parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(root / name, checkout / name, follow_symlinks=False)
            mode, problems = install_check.take_payload(checkout, game)
            if not problems:
                report = install_check.check(game)
                problems = report["problems"]
                if report["mode"] != ("game+source" if source else "game"):
                    problems.append(_finding("MODE", "", f"An install of these files would be {report['mode']}."))
    return [{**item, "code": f"INSTALL_{item['code']}"} for item in problems]


def _finding(code: str, path: str, message: str) -> dict:
    return {"code": code, "path": path, "message": message}
