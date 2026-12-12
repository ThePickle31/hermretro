"""Local exports never consult Git, an account or the network."""

from __future__ import annotations

import ctypes
import os
import shutil
import sys
import tempfile
import zipfile
from pathlib import Path

from ...catalog import game_card, release
from ..jobs import JobError
from . import package, publish_copy, publish_game, reviews


def _promote(src: Path, dest: Path):
    # Both paths are on the same volume. Exclusivity must also hold for empty directories.
    libc = ctypes.CDLL(None, use_errno=True)
    if sys.platform == "darwin":
        result = libc.renamex_np(os.fsencode(src), os.fsencode(dest), 4)  # RENAME_EXCL
    else:
        result = libc.renameat2(-100, os.fsencode(src), -100, os.fsencode(dest), 1)  # RENAME_NOREPLACE
    if result:
        error = ctypes.get_errno()
        raise OSError(error, os.strerror(error), dest)


def _write(copy, manifest, target, zipped, job):
    with tempfile.TemporaryDirectory(prefix=".hermretro-export-", dir=target.parent) as temp:
        stage = Path(temp) / target.name
        if zipped:
            with zipfile.ZipFile(stage, "x", zipfile.ZIP_DEFLATED) as archive:
                for item in manifest:
                    archive.write(copy / item["path"], item["path"])
        else:
            stage.mkdir()
            for item in manifest:
                path = stage / item["path"]
                path.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(copy / item["path"], path)
        if job:
            job.commit("saving")
        try:
            _promote(stage, target)
        except FileExistsError as error:
            raise JobError("EXISTS", "That name is taken. Choose another name.") from error


def export(root, game, options, scope, review=None, job=None):
    mode = options.get("mode", "source")
    fmt = options.get("format", "folder")
    if mode not in ("source", "game") or fmt not in ("folder", "zip"):
        raise JobError("BAD_PARAMS", "Choose Source or Game only and Folder or ZIP.")
    folder = options.get("destination") or str(Path.home() / "Downloads")
    if not isinstance(folder, str) or not folder.isprintable() or not Path(folder).expanduser().is_absolute():
        raise JobError("BAD_PARAMS", "Choose an absolute destination folder.")
    folder = Path(folder).expanduser().resolve()
    if folder.is_relative_to(root.resolve()) or not folder.is_dir() and folder != Path.home() / "Downloads":
        raise JobError("BAD_PARAMS", "Choose an existing folder outside the game.")
    with publish_game._game_lock(root), publish_copy.staging(root) as work:
        copy = work / "game"
        ready = package.prepare(root, copy, publish_game._entry(game), mode == "source")
        card = game_card.load(copy)
        slug = publish_game.suggested_repo("game", str(card.get("title") or ""), root).split("/")[1].lower()
        version = release.first_version(card)
        name = options.get("name") or f"{slug}-{version}"
        if (
            not isinstance(name, str)
            or not name.isprintable()
            or not name.strip()
            or name.startswith(".")
            or "/" in name
            or "\\" in name
            or len(name.encode()) > 240
        ):
            raise JobError("BAD_PARAMS", "Choose a short file name without slashes.")
        target = folder / (name.removesuffix(".zip") + ".zip" if fmt == "zip" else name)
        if os.path.lexists(target):
            ready["problems"].append(package.finding("EXISTS", name, "That name is taken. Choose another name."))
        summary = {
            "destination": str(folder),
            "name": name,
            "path": str(target),
            "version": version,
            "mode": mode,
            "format": fmt,
            "files": len(ready["manifest"]),
            "rom": ready["rom"],
        }
        stamp = folder.stat() if folder.is_dir() else None
        value = [ready, summary, (stamp.st_dev, stamp.st_ino) if stamp else None]
        if review:
            review.verify(value)
            if not folder.exists():
                if job:
                    job.commit("saving")
                folder.mkdir()
            _write(copy, ready["manifest"], target, fmt == "zip", job)
            return {"ok": True, **summary}
        answer = {
            "ok": not ready["problems"],
            **summary,
            "manifest": ready["manifest"],
            "warnings": ready["warnings"],
            "blocking": ready["problems"],
        }
        if answer["ok"]:
            chosen = {"mode": mode, "format": fmt, "destination": str(folder), "name": name}
            answer["review"] = reviews.issue(scope, chosen, summary, value)
        return answer
