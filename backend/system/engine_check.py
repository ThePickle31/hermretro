from __future__ import annotations

import hashlib
import json
from functools import lru_cache
from pathlib import Path

from . import engine_tree, paths


def _recorded() -> dict[str, str]:
    return {e["path"]: e["sha256"] for e in json.loads(paths.ENGINE_MANIFEST.read_text())["entries"]}


@lru_cache(maxsize=1)
def verify_engine() -> dict:
    """The packed vendor archives and the Linux capture builds may be absent: that is the distributable form."""
    if not (paths.ENGINE_ROOT / "scripts" / "start-mcp.mjs").is_file():
        return {"present": False, "version": None, "verified": False, "detail": "Bundled engine is missing."}
    try:
        problems = engine_tree.compare_tree(
            paths.ENGINE_ROOT, _recorded(), optional=frozenset(paths.VENDOR_ARCHIVES + paths.CAPTURE_FFMPEG)
        )
        version = paths.engine_version(paths.ENGINE_ROOT / "package.json")
        if version is None:
            problems.append("package.json has no x.y.z version")
        return {
            "present": True,
            "version": version,
            "verified": not problems,
            "detail": engine_tree.describe_problems(problems),
            "vendor_archives_bundled": all((paths.ENGINE_ROOT / rel).is_file() for rel in paths.VENDOR_ARCHIVES),
        }
    except (OSError, ValueError, KeyError) as error:
        return {"present": True, "version": None, "verified": False, "detail": f"Could not verify: {error}"}


def prepared_package_json(target: str, source: Path | None = None) -> bytes:
    package = json.loads((source or paths.ENGINE_ROOT / "package.json").read_text())
    package.pop("bundledChromaticFormat", None)
    package["bundledChromaticTarget"] = target
    return (json.dumps(package, indent=2) + "\n").encode()


def staged_engine_problems(stage: Path) -> list[str]:
    """Why a staged copy is not exactly the engine this process loaded. The manifest is read once, so an edit meanwhile
    cannot pass."""
    try:
        manifest = json.loads(paths.ENGINE_MANIFEST.read_text())
        if paths._identity(paths.ENGINE_VERSION, manifest) != paths.ENGINE_IDENTITY:
            return ["the engine's manifest changed since this process loaded it"]
        if engine_tree.manifest_digest(manifest["entries"]) != manifest["aggregate_sha256"]:
            return ["the engine's manifest entries do not match its digest"]
        expected = {e["path"]: e["sha256"] for e in manifest["entries"] if e["path"] not in paths.VENDOR_ARCHIVES}
    except (OSError, ValueError, KeyError, TypeError) as error:
        return [f"the engine's manifest cannot be read: {error}"]
    problems = engine_tree.compare_tree(
        stage,
        expected,
        optional=frozenset(paths.CAPTURE_FFMPEG),
        engine_folder=False,
        executable=engine_tree.executable(manifest["entries"]),
    )
    if paths.engine_version(stage / "package.json") != paths.ENGINE_VERSION:
        problems.append(f"its package.json is not version {paths.ENGINE_VERSION}")
    return problems


def verify_prepared_engine() -> dict:
    """The recorded engine, minus the packed vendor archives, plus exactly the files its receipt lists."""
    try:
        receipt = json.loads(paths.DEVICE_CLI_RECEIPT.read_text())
    except (OSError, ValueError):
        return {"present": False, "verified": False, "detail": ""}
    if not isinstance(receipt, dict):
        return {"present": True, "verified": False, "detail": "unreadable receipt"}
    try:
        if receipt.get("engine_version") != paths.ENGINE_VERSION:
            return {
                "present": True,
                "verified": False,
                "detail": f"prepared for engine {receipt.get('engine_version')}, plugin now has {paths.ENGINE_VERSION}",
            }
        manifest = json.loads(paths.ENGINE_MANIFEST.read_text())
        entries = manifest["entries"]
        # The copy is named for the engine this process loaded: a manifest that is another's cannot vouch for it.
        if (
            paths._identity(paths.ENGINE_VERSION, manifest) != paths.ENGINE_IDENTITY
            or engine_tree.manifest_digest(entries) != manifest["aggregate_sha256"]
        ):
            return {"present": True, "verified": False, "detail": "the engine changed since this process loaded it"}
        expected = {e["path"]: e["sha256"] for e in entries if e["path"] not in paths.VENDOR_ARCHIVES}
        expected.update(receipt["added"])
        expected["package.json"] = hashlib.sha256(prepared_package_json(receipt["target"])).hexdigest()
        executable = engine_tree.executable(entries)
        executable.pop("package.json", None)  # written anew for the copy (provision._prepare), with its own mode
        problems = (
            engine_tree.compare_tree(
                paths.PREPARED_ENGINE,
                expected,
                optional=frozenset(paths.CAPTURE_FFMPEG),
                engine_folder=False,
                executable=executable,
            )
            if paths.PREPARED_ENGINE.is_dir()
            else ["missing engine copy"]
        )
        return {"present": True, "verified": not problems, "detail": engine_tree.describe_problems(problems)}
    except (OSError, ValueError, KeyError, TypeError) as error:
        return {"present": True, "verified": False, "detail": f"Could not verify: {error}"}


def select_engine() -> dict:
    prepared = verify_prepared_engine()
    if prepared["verified"]:
        return {
            "root": paths.PREPARED_ENGINE,
            "prepared": True,
            "check": {**verify_engine(), "verified": True, "detail": ""},
        }
    answer = {"root": paths.ENGINE_ROOT, "prepared": False, "check": verify_engine()}
    if prepared["present"]:
        answer["prepared_problem"] = prepared["detail"]
    return answer
