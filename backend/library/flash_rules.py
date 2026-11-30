"""Which ROM the Games page's Install on Chromatic may put on a cartridge. Standard library only: the broker reads the
game with it again before anything reaches a device.

    advisory(root, state, artifacts, last_build)   ``{ok: True}`` or ``{ok: False, code}``, from the records and the
                                       shelf alone: what the page enables, never what flashes
    checked(root, last_build)          the ROM itself, read once and checked: ``{ok: True, relative, sha256,
                                       sizeBytes, identity, version, commit}`` or ``{ok: False, code, error}``

The ROM always comes from the game's own records; nothing a page or a chat sends names one. ``advisory`` reads no
file time and no source: a game of the user's own is enabled when its ROM is the one its last recorded build made of
recorded sources, and whether those sources are still the same is ``checked``'s digest, before anything is written
(so the shelf and the Emulator agree, and saving identical bytes after a build never disables Install).

| Game | The ROM | Refused as |
|---|---|---|
| My games | its current build: ``pipeline.rom_state`` with no ``problem`` (digests, never file times) | ``NOT_BUILT``, ``CHANGED`` |
| Downloaded, game only | the checked ROM, ``install.json`` ``rom.path`` read exactly (never ``play.verified``'s other names) | ``NOT_BUILT``, ``ROM_CHANGED`` |
| Downloaded, game + source | the same, with provenance: ``rom.published`` (its author's ``romSha256``) or the one build here of the installed commit made exactly these bytes (``testBuild``) | ``NOT_BUILT``, ``ROM_CHANGED``, ``NO_PROVENANCE`` |
| A remix of a game-only install | its kept checked ROM (``kept-rom.json``) | ``NOT_BUILT``, ``ROM_CHANGED`` |

Every ROM also passes ``cartridge.check_bytes`` (``NOT_A_ROM``).
"""

from __future__ import annotations

import hashlib
from pathlib import Path

from . import cartridge, layout, pipeline, play, release

REASONS = {
    "NOT_BUILT": "This game has no ROM to install. Build it first.",
    "CHANGED": "The game changed since its last build. Build it again first.",
    "ROM_CHANGED": "This game's ROM is not the one it was installed with. Reinstall or update it first.",
    "NO_PROVENANCE": "This game's ROM has no checksum from its author and was not built here from its source.",
    "NOT_A_ROM": "This game's ROM is not one a Chromatic cartridge can hold.",
}


def _refused(code: str) -> dict:
    return {"ok": False, "code": code, "error": REASONS[code]}


def provenance(record: dict) -> bool:
    """Whether an installed game's checked ROM is known to be its author's: their published ``romSha256`` (checked
    equal at install, ``rom.published``), or the build here of the installed commit made exactly these bytes."""
    rom = record.get("rom") or {}
    if rom.get("published") is True:
        return True
    built = record.get("testBuild")
    return (
        isinstance(built, dict)
        and built.get("commit") == record.get("commit")
        and isinstance(rom.get("sha256"), str)
        and built.get("sha256") == rom["sha256"]
    )


def _recorded(root: Path) -> dict | None:
    """For a game whose ROM is a record's (installed, or kept from a game-only install): ``{relative, sha256, code}``
    (``code`` a refusal, else None). None for a game of the user's own, which builds its ROM."""
    record = release.installed(root)
    if record is not None:
        refused = "NO_PROVENANCE" if record["mode"] == "game+source" and not provenance(record) else None
        sha256 = (record.get("rom") or {}).get("sha256")
        return {"relative": release.installed_rom_path(root), "sha256": sha256, "code": refused}
    kept = play.rom_only_record(root)
    return {"relative": kept["path"], "sha256": kept["sha256"], "code": None} if kept is not None else None


def advisory(root: Path, state: str, artifacts: dict, last_build: dict | None) -> dict:
    """What the page's Install on Chromatic shows for this game, from its records, the shelf's ``state`` (never its
    ``changed``, a file time), the ROM the shelf already read (``artifacts``, the shell's ROM for a recorded one) and
    the library's record of its last build: no other file is read."""
    root = Path(root)
    recorded = _recorded(root)
    if recorded is None:
        if state in ("unbuilt", "failed"):
            return {"ok": False, "code": "NOT_BUILT"}
        last = last_build if isinstance(last_build, dict) else {}
        made = isinstance(last.get("sources"), str) and last.get("sha256") == (artifacts.get("rom") or {}).get("sha256")
        return {"ok": True} if made and last.get("ok") is not False else {"ok": False, "code": "CHANGED"}
    if recorded["code"] is not None:
        return {"ok": False, "code": recorded["code"]}
    if recorded["relative"] is None or not (root / recorded["relative"]).is_file():
        return {"ok": False, "code": "NOT_BUILT"}
    shown = artifacts.get("rom") or {}
    if (
        shown.get("sha256") != recorded["sha256"]
        or Path(str(shown.get("path"))).name != Path(recorded["relative"]).name
    ):
        return {"ok": False, "code": "ROM_CHANGED"}
    return {"ok": True}


def checked(root: Path, last_build: dict | None) -> dict:
    """The ROM Install on Chromatic puts on the cartridge, read once (``play.read_rom``: a regular file in the game's
    own folder, reached through no link): its ``relative`` path, ``sha256`` and ``sizeBytes``, and the game as it is
    now (``identity``, ``version``, the installed ``commit`` or None). Refused (``REASONS``) otherwise."""
    root = Path(root)
    recorded = _recorded(root)
    if recorded is not None:
        if recorded["code"] is not None:
            return _refused(recorded["code"])
        relative, expected = recorded["relative"], recorded["sha256"]
    else:
        current = pipeline.rom_state(root, last_build)
        if current["path"] is None:
            return _refused("NOT_BUILT")
        if current["problem"] is not None:
            return _refused("CHANGED")
        relative, expected = Path(current["path"]).relative_to(root).as_posix(), current["sha256"]
    data = play.read_rom(root, relative) if relative else None
    if data is None:
        return _refused("NOT_BUILT")
    sha256 = hashlib.sha256(data).hexdigest()
    if sha256 != expected:
        return _refused("ROM_CHANGED" if recorded is not None else "CHANGED")
    if not cartridge.check_bytes(data)["ok"]:
        return _refused("NOT_A_ROM")
    record = release.installed(root)
    return {
        "ok": True,
        "relative": relative,
        "sha256": sha256,
        "sizeBytes": len(data),
        "identity": layout.game_identity(root),
        "version": layout.game_version(root),
        "commit": record.get("commit") if record is not None else None,
    }
