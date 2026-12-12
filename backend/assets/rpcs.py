from __future__ import annotations

import base64
import json
from pathlib import Path

from .. import catalog
from ..hermes import host
from ..hermes.declare import rpc
from .project_files import project_images
from .sprites import (
    _ASSET_INFO_SCENES,
    _actor_palette,
    _palette_slot,
    _project_index,
    _read_json,
    _scene_view,
    _sprite_animations,
    _sprite_look,
)
from .versions import (
    ASSET_MAX_BYTES,
    ASSET_SUFFIXES,
    AssetOwners,
    ImageTooLarge,
    _asset_file,
    _asset_kind,
    _available_versions,
    _image_root,
    _image_size,
    _is_frames,
    _preview_history,
    _read_image,
    _restore_version,
    _same_folder,
    _shown_in,
    _try_keep_version,
    _version_at,
    size_text,
)
from .writer_lock import RestoreConflict

logger = host.logger


@rpc("asset")
def rpc_asset(ctx):
    """Only from the folder of the library game the page shows (``root``) or the frames Hermes saved from tool
    results."""

    def asset(params, **_kwargs):
        try:
            params = params if isinstance(params, dict) else {}
            raw = str(params.get("path") or "")
            if raw.startswith("file://"):
                raw = raw[len("file://") :]
            candidate = Path(raw).expanduser()
            if not raw or not candidate.is_absolute():
                return {"ok": False, "code": "INVALID", "error": "An absolute image path is required."}
            try:
                real, gone = candidate.resolve(strict=True), False
            except FileNotFoundError:
                real, gone = candidate.resolve(), True
            mime = ASSET_SUFFIXES.get(real.suffix.lower())
            if mime is None or not (gone or real.is_file()):
                return {"ok": False, "code": "NOT_IMAGE", "error": "Not an image."}
            root = _image_root(real)
            if root is None:
                return {"ok": False, "code": "OUTSIDE", "error": "Only images in your games are shown here."}
            if not _shown_in(root, params.get("root")):
                return {"ok": False, "code": "OTHER_GAME", "error": "That image belongs to another game."}
            if gone:
                return _kept_copy(real, root, params, mime)
            with _preview_history(real, root) as folder:
                stat = real.stat()
                earlier = None
                data = None
                wanted = str(params.get("version") or "")
                if wanted:
                    # One kept version by its id (the file's modification time in ns), as the viewer lists them.
                    if not wanted.isdigit():
                        return {"ok": False, "code": "INVALID", "error": "Unknown version."}
                    kept = folder / f"{wanted}{real.suffix.lower()}" if folder is not None else None
                    use_kept = int(wanted) != stat.st_mtime_ns or (
                        stat.st_size > ASSET_MAX_BYTES and kept is not None and kept.is_file()
                    )
                    if use_kept:
                        if kept is None:
                            return {"ok": False, "code": "ERROR", "error": "Image history is unavailable."}
                        earlier = kept
                        try:
                            data, _ = _read_image(earlier, ASSET_MAX_BYTES)
                        except FileNotFoundError:
                            return {"ok": False, "code": "MISSING", "error": "That version is no longer kept."}
                elif folder is not None and params.get("at") is not None:
                    try:
                        earlier = _version_at(real, folder, params["at"])
                        if earlier is not None:
                            data, _ = _read_image(earlier, ASSET_MAX_BYTES)
                    except ImageTooLarge:
                        raise
                    except OSError:
                        logger.debug("hermretro could not read an earlier image", exc_info=True)
                        earlier = None
                if data is None:
                    data, stat = _read_image(real, ASSET_MAX_BYTES)
                if folder is not None:
                    _try_keep_version(real, folder, protect=(earlier,))
            answer = (
                _image_answer(real, root, mime, data, int(earlier.stem) / 1e9, earlier.stem, True)
                if earlier
                else _image_answer(real, root, mime, data, stat.st_mtime, str(stat.st_mtime_ns), False)
            )
            sidecar = real.with_name(real.name + ".gbsres")
            if answer["kind"] == "sprite" and sidecar.is_file() and sidecar.stat().st_size < 2 * 1024 * 1024:
                try:
                    meta = json.loads(sidecar.read_text(encoding="utf-8"))
                    frame_width, frame_height = int(meta.get("canvasWidth") or 0), int(meta.get("canvasHeight") or 0)
                    if frame_width > 0 and frame_height > 0:
                        answer["sprite"] = {
                            "name": meta.get("name"),
                            "frameWidth": frame_width,
                            "frameHeight": frame_height,
                            "animSpeed": meta.get("animSpeed"),
                        }
                        if isinstance(meta, dict) and meta.get("id"):
                            answer["sprite"].update(_sprite_look(root, meta))
                except (ValueError, TypeError, OSError):
                    pass
            return answer
        except ImageTooLarge:
            return {
                "ok": False,
                "code": "TOO_LARGE",
                "error": f"The image is larger than {size_text(ASSET_MAX_BYTES)}, too large to preview.",
            }
        except FileNotFoundError:
            return {"ok": False, "code": "MISSING", "error": "The image is gone."}
        except Exception as error:
            logger.exception("hermretro asset failed")
            return {"ok": False, "code": "ERROR", "error": f"{type(error).__name__}: {error}"}

    return asset


def _image_answer(real: Path, root: Path, mime: str, data: bytes, modified_at: float, version: str, earlier: bool):
    width, height = _image_size(data)
    relative = None if _is_frames(root) else real.relative_to(root).as_posix()
    return {
        "ok": True,
        "path": str(real),
        "relative": relative,
        "name": real.name,
        "kind": _asset_kind(relative) if relative else "frame",
        "width": width,
        "height": height,
        "bytes": len(data),
        "modifiedAt": modified_at,
        "earlier": earlier,
        "versionId": version,
        "dataUrl": f"data:{mime};base64,{base64.b64encode(data).decode('ascii')}",
    }


def _kept_copy(real: Path, root: Path, params: dict, mime: str) -> dict:
    """An image that is gone, as it was kept at the time asked (``at``) or by its version id: a build report's
    picture whose recording was removed."""
    with _preview_history(real, root) as folder:
        wanted = str(params.get("version") or "")
        if folder is None:
            earlier = None
        elif wanted.isdigit():
            earlier = folder / f"{wanted}{real.suffix.lower()}"
        else:
            earlier = _version_at(real, folder, params.get("at"))
        if earlier is None:
            return {"ok": False, "code": "MISSING", "error": "The image is gone."}
        data, _ = _read_image(earlier, ASSET_MAX_BYTES)
    return _image_answer(real, root, mime, data, int(earlier.stem) / 1e9, earlier.stem, True)


@rpc("asset_info")
def rpc_asset_info(ctx):
    def asset_info(params, **_kwargs):
        try:
            params = params if isinstance(params, dict) else {}
            found = _asset_file(params.get("path"), params.get("root"))
            if not found:
                return {"ok": False, "code": "OUTSIDE", "error": "Only images in this game are shown here."}
            real, root = found
            with _preview_history(real, root) as folder:
                versions = []
                if folder is not None:
                    _try_keep_version(real, folder)
                    versions = _available_versions(real, folder)
            frames = _is_frames(root)
            relative = None if frames else real.relative_to(root).as_posix()
            kind = "frame" if frames else _asset_kind(relative)
            answer = {
                "ok": True,
                "path": str(real),
                "relative": relative,
                "kind": kind,
                "versions": versions,
            }
            if not frames and real == catalog.game_card.cover_path(root).resolve():
                answer["kind"] = "cover"
            if frames or kind not in ("sprite", "background"):
                return answer
            meta = _read_json(real.with_name(real.name + ".gbsres"))
            if not meta or not meta.get("id"):
                return answer
            index = _project_index(root)
            sprites_cache = {}
            uses, scenes = [], []
            if kind == "sprite":
                sprite = _sprite_animations(meta)
                sprites_cache[meta["id"]] = sprite
                answer["sprite"] = sprite
                palette = None
                for scene in index["scenes"]:
                    view = _scene_view(index, scene, sprites_cache)
                    mine = [actor for actor in view["actors"] if actor["spriteId"] == meta["id"]]
                    if mine:
                        palette = palette or mine[0]["palette"]
                        uses.append(
                            {
                                "scene": view["name"],
                                "sceneId": view["id"],
                                "as": [actor["name"] for actor in mine][:6],
                                "count": len(mine),
                            }
                        )
                        if len(scenes) < _ASSET_INFO_SCENES:
                            scenes.append(view)
                answer["palette"] = palette or _actor_palette(index, {}, None, _palette_slot(sprite))
            else:
                for scene in index["scenes"]:
                    if scene.get("backgroundId") == meta["id"]:
                        view = _scene_view(index, scene, sprites_cache)
                        uses.append({"scene": view["name"], "sceneId": view["id"], "as": ["Background"], "count": 1})
                        if len(scenes) < _ASSET_INFO_SCENES:
                            scenes.append(view)
                answer["background"] = {"name": meta.get("name"), "autoColor": bool(meta.get("autoColor"))}
            answer["usedIn"] = uses
            answer["scenes"] = scenes
            answer["sprites"] = {
                sprite_id: {key: sprite[key] for key in ("canvasWidth", "canvasHeight")}
                for sprite_id, sprite in sprites_cache.items()
            }
            return answer
        except FileNotFoundError:
            return {"ok": False, "code": "MISSING", "error": "The image is gone."}
        except Exception as error:
            logger.exception("hermretro asset_info failed")
            return {"ok": False, "code": "ERROR", "error": f"{type(error).__name__}: {error}"}

    return asset_info


@rpc("asset_restore")
def rpc_asset_restore(ctx):
    def asset_restore(params, **_kwargs):
        try:
            params = params if isinstance(params, dict) else {}
            found = _asset_file(params.get("path"), params.get("root"))
            wanted = str(params.get("version") or "")
            if not found or not wanted.isdigit():
                return {
                    "ok": False,
                    "code": "INVALID",
                    "error": "Only a kept version of an image in this game can be restored.",
                }
            real, root = found
            if _is_frames(root):
                return {"ok": False, "code": "INVALID", "error": "Playtest frames are not restored."}
            versions = _restore_version(real, root, wanted)
            if versions is None:
                return {"ok": False, "code": "MISSING", "error": "That version is no longer kept."}
            return {"ok": True, "path": str(real), "versions": versions}
        except RestoreConflict as error:
            return {"ok": False, "code": "CONFLICT", "error": str(error)}
        except Exception as error:
            logger.exception("hermretro asset_restore failed")
            return {"ok": False, "code": "ERROR", "error": f"{type(error).__name__}: {error}"}

    return asset_restore


ASSET_LIST_LIMIT = 400


@rpc("assets")
def rpc_assets(ctx):
    def assets(params, **_kwargs):
        try:
            params = params if isinstance(params, dict) else {}
            owners = AssetOwners()
            root = owners.list_root(params.get("game"), params.get("root"))
            if root is None:
                return {"ok": False, "code": "NO_GAME", "error": "Only a game in your library can be listed."}
            items = []
            truncated = False
            cover = catalog.game_card.cover_path(root)
            if cover.is_file():
                real_cover = cover.resolve()
                cover_owner = owners.image_root(real_cover)
                if cover_owner == root or (cover_owner is not None and _same_folder(cover_owner, root)):
                    stat = real_cover.stat()
                    items.append(
                        {
                            "path": str(real_cover),
                            "relative": cover.relative_to(root).as_posix(),
                            "name": "Cover",
                            "file": cover.name,
                            "kind": "cover",
                            "modifiedAt": stat.st_mtime,
                            "bytes": stat.st_size,
                        }
                    )
            for image, real, kind in project_images(root):
                owner = owners.image_root(real)
                if owner is None or (owner != root and not _same_folder(owner, root)):
                    continue  # a game inside this one's art folders keeps its own pictures
                if len(items) >= ASSET_LIST_LIMIT:
                    truncated = True  # a picture is left out; at exactly the cap there is none
                    break
                meta = _read_json(image.with_name(image.name + ".gbsres"), 2 * 1024 * 1024) or {}
                stat = real.stat()
                items.append(
                    {
                        "path": str(real),
                        "relative": real.relative_to(owner).as_posix(),
                        "name": str(meta.get("name") or image.stem),
                        "file": image.name,
                        "kind": kind,
                        "modifiedAt": stat.st_mtime,
                        "bytes": stat.st_size,
                    }
                )
            return {"ok": True, "root": str(root), "assets": items, "truncated": truncated}
        except Exception as error:
            logger.exception("hermretro assets failed")
            return {"ok": False, "code": "ERROR", "error": f"{type(error).__name__}: {error}"}

    return assets
