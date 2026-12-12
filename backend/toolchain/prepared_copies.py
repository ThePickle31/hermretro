"""Immutable worker runtimes. A worker can start Python or a preview long after a plugin update."""

from __future__ import annotations

import re
import shutil
import tempfile
from pathlib import Path

from ..system import engine_check, engine_tree, paths
from ..system.safe_io import remove_tree
from . import cli_cache, copy_lease, provision
from .seed import _seed_source


def _prepare_runtime() -> None:
    """The provision lock serializes first starts and keeps Setup's removal out until publication."""
    with provision.lock(wait=True):
        if engine_check.verify_prepared_engine()["verified"]:
            return
        provision.require_loaded_engine()
        with tempfile.TemporaryDirectory(prefix="runtime.staging-", dir=paths.DEPS_ROOT) as folder:
            stage = Path(folder) / "runtime"
            stage.mkdir()
            for source in engine_tree.engine_entries(paths.ENGINE_ROOT):
                relative = source.relative_to(paths.ENGINE_ROOT)
                if engine_check.runtime_file(relative.as_posix()):
                    target = stage / relative
                    target.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copy2(source, target, follow_symlinks=False)
            problems = engine_check.staged_engine_problems(stage)
            if problems:
                raise provision.ProvisionError("ENGINE_NOT_VERIFIED", engine_tree.describe_problems(problems))
            provision.require_loaded_engine()
            provision.publish(stage, paths.PREPARED_ENGINE)


def select_engine(node_path: str | None = None) -> dict:
    """Only start from a verified runtime. No CLI is needed to build or play a game."""
    selection = engine_check.select_engine()
    if not selection["check"].get("verified"):
        return selection
    if not selection["prepared"]:
        try:
            _prepare_runtime()
            prune_prepared_copies()
        except (OSError, ValueError, KeyError, TypeError, provision.ProvisionError) as error:
            return {"check": {"verified": False, "detail": str(error)}}
        selection = {"root": paths.PREPARED_ENGINE, "prepared": True, "check": {"verified": True}}
    selection["cli"] = cli_cache.choose(node_path)
    return selection


def prune_prepared_copies() -> int:
    """Remove obsolete runtimes only. Earlier engine-<digest>/device-cli-* pairs still serve downgrades."""
    if not paths.PREPARED_ENGINE.is_dir():
        return 0
    removed = 0
    try:
        with provision.lock():
            provision.require_loaded_engine()
            if not engine_check.verify_prepared_engine()["verified"]:
                return 0
            for copy in paths.DEPS_ROOT.glob("engine-runtime-*"):
                if copy == paths.PREPARED_ENGINE or copy.is_symlink():
                    continue
                if re.fullmatch(r"engine-runtime-[0-9a-f]{12}[.]lease", copy.name):
                    if not copy.with_suffix("").exists():
                        copy.unlink(missing_ok=True)
                    continue
                if not re.fullmatch(r"engine-runtime-[0-9a-f]{12}", copy.name) or not copy.is_dir():
                    continue
                try:
                    with copy_lease.unused(copy) as unused:
                        if unused:
                            remove_tree(copy)
                            if not copy.exists():
                                copy_lease.path_for(copy).unlink(missing_ok=True)
                                removed += 1
                except OSError:
                    continue  # a later broker can try again
    except (provision.ProvisionError, OSError):
        pass
    return removed


def summary() -> dict:
    """Status may reuse an existing CLI. It does not create a worker runtime or download anything."""
    selection = engine_check.select_engine()
    cli = cli_cache.choose() if selection["check"]["verified"] else None
    return {
        "root": str(paths.DEPS_ROOT),
        "toolchain_root": str(paths.setup_root()),
        "toolchain_cache_reused_from": _seed_source(),
        "engine_root": str(selection["root"]),
        "device_cli": cli_cache.status(cli),
    }
