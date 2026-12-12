from __future__ import annotations

import json
from functools import lru_cache
from pathlib import Path

from . import engine_tree, paths


@lru_cache(maxsize=1)
def verify_engine() -> dict:
    return check_bundled_engine()


def check_bundled_engine() -> dict:
    """The packed vendor archives and the Linux capture builds may be absent: that is the distributable form."""
    if not (paths.ENGINE_ROOT / "scripts" / "start-mcp.mjs").is_file():
        return {"present": False, "identity": None, "verified": False, "detail": "Bundled engine is missing."}
    try:
        problems = engine_tree.compare_tree(
            paths.ENGINE_ROOT,
            {e["path"]: e["sha256"] for e in loaded_entries()},
            optional=frozenset(paths.VENDOR_ARCHIVES + paths.CAPTURE_FFMPEG),
        )
        return {
            "present": True,
            "identity": paths.engine_identity(),
            "verified": not problems,
            "detail": engine_tree.describe_problems(problems),
            "vendor_archives_bundled": all((paths.ENGINE_ROOT / rel).is_file() for rel in paths.VENDOR_ARCHIVES),
        }
    except (OSError, ValueError, KeyError, TypeError) as error:
        return {"present": True, "identity": None, "verified": False, "detail": f"Could not verify: {error}"}


def runtime_file(relative: str) -> bool:
    """The server already contains the source modules. These browser scripts and data are read from disk."""
    if relative.startswith("src/"):
        return (
            relative.startswith(("src/web-annotations/", "src/device-capture/"))
            or relative == "src/events/gb-studio-events.json"
        )
    return relative not in paths.VENDOR_ARCHIVES


def loaded_entries() -> list[dict]:
    manifest = json.loads(paths.ENGINE_MANIFEST.read_text())
    if paths._identity(manifest) != paths.ENGINE_IDENTITY:
        raise ValueError("the engine changed since this process loaded it")
    if engine_tree.manifest_digest(manifest["entries"]) != manifest["aggregate_sha256"]:
        raise ValueError("the engine's manifest entries do not match its digest")
    return manifest["entries"]


def staged_engine_problems(stage: Path) -> list[str]:
    """Only an exact copy of the runtime this process loaded can be published or started."""
    if stage.is_symlink():
        return ["the runtime directory is a link"]
    entries = loaded_entries()
    return engine_tree.compare_tree(
        stage,
        {e["path"]: e["sha256"] for e in entries if runtime_file(e["path"])},
        optional=frozenset(paths.CAPTURE_FFMPEG),
        engine_folder=False,
        executable=engine_tree.executable(entries),
    )


def verify_prepared_engine() -> dict:
    if not paths.PREPARED_ENGINE.is_dir():
        return {"present": False, "verified": False, "detail": ""}
    try:
        problems = staged_engine_problems(paths.PREPARED_ENGINE)
        return {"present": True, "verified": not problems, "detail": engine_tree.describe_problems(problems)}
    except (OSError, ValueError, KeyError, TypeError) as error:
        return {"present": True, "verified": False, "detail": str(error)}


def select_engine() -> dict:
    prepared = verify_prepared_engine()
    if prepared["verified"]:
        return {"root": paths.PREPARED_ENGINE, "prepared": True, "check": {"verified": True}}
    return {"root": paths.ENGINE_ROOT, "prepared": False, "check": verify_engine()}
