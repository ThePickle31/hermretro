"""Adopt a previously accepted CLI without modifying its original installation or downloading anything."""

from __future__ import annotations

import hashlib
import json
import re
from pathlib import Path

from ..system import paths
from . import provision


_COPY_NAME = re.compile(r"[0-9a-f]{12}|\d+\.\d+\.\d+(?:-[0-9a-f]{12})?")  # by digest; by version before that
_KINDS = ("executable", "notice")
_NOT_REUSABLE: set[tuple] = set()  # earlier copies looked at, by their files' stamps: not read again until one changes


def choose(node_path: str | None = None) -> Path | None:
    """Match the worker's Node architecture, even when Node and Python run under different architectures."""
    if not any(paths.DEPS_ROOT.glob("engine-cli-*")) and not any(paths.DEPS_ROOT.glob("device-cli-*.json")):
        return None
    target = provision.host_target(node_path)["target"]
    if target is None:
        return None
    try:
        pins = provision._pins(target)
        root = provision.cli_root(target, pins)
        if provision.verified_cli(target, pins):
            return root
        if not any(paths.DEPS_ROOT.glob("device-cli-*.json")):
            return None
        with provision.lock():
            if provision.verified_cli(target, pins):
                return root
            found = _reusable_cli(target, pins)
            if found is None:
                return None
            executable, notice, receipt, key = found
            try:
                provision._prepare(
                    target,
                    pins,
                    executable,
                    notice,
                    node_path=node_path,
                    installed_at=receipt.get("installed_at"),
                    refreshed_at=provision._now(),
                )
            except provision.ProvisionError as error:
                if error.code == "ENGINE_REFUSED":
                    _NOT_REUSABLE.add(key)
                return None
            return root
    except (provision.ProvisionError, OSError, ValueError, KeyError, TypeError, StopIteration):
        return None  # missing, busy or unsupported: ordinary gameplay still works


def status(root: Path | None) -> dict:
    """Never downloads or runs the vendor executable."""
    host = provision.host_target()
    answer = {
        "state": "missing",
        "target": host["target"],
        "version": None,
        "location": None,
        "source": "ModRetro npm packages (@modretro/chromatic-cli-*)",
        "terms": provision.VENDOR_TERMS_URL,
        "needed_for": "device discovery, streaming, capture and cartridge flashing only",
    }
    if host["target"] is None:
        answer.update(state="unsupported", detail=host["reason"])
        return answer
    if root is not None and (receipt := provision.read_receipt(root)):
        answer.update(
            state="installed",
            version=receipt.get("cli_version"),
            location=str(root / provision.CLI_DIR / receipt.get("executable", "")),
            installed_at=receipt.get("installed_at"),
        )
    return answer


def _earlier_copies() -> list[tuple[Path, Path]]:
    """A receipt device-cli-<name>.json belongs to the folder engine-<name>; any other name is ignored."""
    found = []
    for receipt in paths.DEPS_ROOT.glob("device-cli-*.json"):
        name = receipt.name.removeprefix("device-cli-").removesuffix(".json")
        copy = paths.DEPS_ROOT / f"engine-{name}"
        try:
            if (
                _COPY_NAME.fullmatch(name)
                and copy.is_dir()
                and not copy.is_symlink()
                and receipt.is_file()
                and not receipt.is_symlink()
            ):
                found.append((receipt.stat().st_mtime_ns, receipt, copy))
        except OSError:
            continue
    return [(receipt, copy) for _stamp, receipt, copy in sorted(found, reverse=True)]


def _reusable_cli(target: str, pins: dict) -> tuple[bytes, bytes, dict, tuple] | None:
    """Only when the user accepted these terms for this CLI release on this computer: (executable, notice, receipt, stamps)."""
    for receipt_path, copy in _earlier_copies():
        files = [copy / provision.CLI_DIR / pins[kind]["path"] for kind in _KINDS]
        try:
            stamps = tuple((f.lstat().st_size, f.lstat().st_mtime_ns) for f in (receipt_path, *files))
        except OSError:
            continue
        key = (str(copy), stamps, pins["executable"]["sha256"], pins["notice"]["sha256"])
        if key in _NOT_REUSABLE:
            continue
        try:
            receipt = json.loads(receipt_path.read_text())
            usable = (
                isinstance(receipt, dict)
                and receipt.get("target") == target
                and receipt.get("cli_version") == pins["version"]
                and receipt.get("vendor_terms") == provision.VENDOR_TERMS_URL
                and receipt.get("vendor_terms_accepted") is True
                and all(
                    f.is_file() and not f.is_symlink() and f.lstat().st_size == int(pins[kind]["bytes"])
                    for f, kind in zip(files, _KINDS, strict=True)
                )
            )
            found = [f.read_bytes() for f in files] if usable else []
        except (OSError, ValueError, KeyError, TypeError):
            found = []
        if found and all(
            hashlib.sha256(data).hexdigest() == pins[kind]["sha256"] for data, kind in zip(found, _KINDS, strict=True)
        ):
            return found[0], found[1], receipt, key
        _NOT_REUSABLE.add(key)
    return None
