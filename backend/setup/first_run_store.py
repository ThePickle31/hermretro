"""Shared by the gateway and broker. The directory lock orders admission across processes. A passive read takes no
lock and creates nothing. The file lives outside downloaded tools, so removing those preserves completion history.
"""

from __future__ import annotations

import fcntl
import hashlib
import json
import os
import re
import secrets
import tempfile
from contextlib import contextmanager
from pathlib import Path

from ..system import file_identity, paths


def record_path() -> Path:
    return paths.hermretro_home() / "first-run" / "record.json"


class FirstRunError(ValueError):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


def fingerprint(value) -> str:
    return hashlib.sha256(json.dumps(value, sort_keys=True).encode()).hexdigest()


def read() -> dict | None:
    try:
        record = json.loads(record_path().read_text(encoding="utf-8"))
    except FileNotFoundError:
        return None
    if not (
        isinstance(record, dict)
        and record.get("version") == 1
        and isinstance(record.get("session"), str)
        and re.fullmatch("[0-9a-f]{32}", record["session"])
        and isinstance(record.get("operation"), str)
        and re.fullmatch("[0-9a-f]{16}", record["operation"])
        and type(record.get("admitted")) is bool
        and type(record.get("completed")) is bool
        and all(key in record for key in ("origin", "profile", "deletion", "verified"))
        and all(
            isinstance(record.get(key), str) and Path(record[key]).is_absolute()
            for key in ("profile_path", "deletion_path")
        )
        and record.get("provider_decision") in ("pending", "legacy", "skipped", "imported", "empty")
        and record.get("image_decision") in (None, "pending", "skipped", "set")
    ):
        raise FirstRunError("STATE_UNAVAILABLE", "The first-run record could not be read.")
    return record


@contextmanager
def locked():
    directory = record_path().parent
    directory.mkdir(mode=0o700, parents=True, exist_ok=True)
    fd = os.open(directory, os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW)
    try:
        fcntl.flock(fd, fcntl.LOCK_EX)
        yield
    finally:
        os.close(fd)


def save(record: dict) -> None:
    path = record_path()
    fd, temporary = tempfile.mkstemp(dir=path.parent, prefix=".record-", suffix=".tmp")
    try:
        with os.fdopen(fd, "w", encoding="utf-8") as writer:
            json.dump(record, writer)
            writer.write("\n")
        os.replace(temporary, path)
    finally:
        Path(temporary).unlink(missing_ok=True)


def new(profile_path: Path, snapshot: str, *, legacy: bool) -> dict:
    return {
        "version": 1,
        "session": secrets.token_hex(16),
        "profile_path": str(profile_path),
        "origin": snapshot,
        "operation": secrets.token_hex(8),
        "admitted": False,
        "provider_decision": "legacy" if legacy else "pending",
        "image_decision": None if legacy else "pending",
        "verified": None,
        "completed": False,
    }


def required(session: str) -> dict:
    current = read()
    if not current or current["session"] != session:
        raise FirstRunError("SETUP_CHANGED", "Setup changed. Read its current status.")
    return current


def provider_decision(record: dict) -> str:
    decision = record.get("provider_before", record["provider_decision"])
    if decision == "pending" and record["completed"] and "provider_visit" not in record:
        return "skipped"
    return decision


def check_visit(record: dict, params: dict) -> None:
    visit = params.get("visit")
    if not isinstance(visit, str) or visit != record.get("provider_visit"):
        raise FirstRunError("PROVIDERS_REOPENED", "Model providers were opened again. Refresh to continue.")


def incarnation(path: Path) -> list[int] | None:
    try:
        return file_identity.inode(path.lstat())
    except FileNotFoundError:
        return None


def deletion_stamp(path: Path) -> list[int] | None:
    try:
        return file_identity.stamp(path.lstat())
    except FileNotFoundError:
        return None


def names(record: dict, target: Path, deletion_path: Path | None = None) -> bool:
    deletion_path = Path(record["deletion_path"]) if deletion_path is None else deletion_path
    return file_identity.same(record["profile"], incarnation(target)) and file_identity.same(
        record["deletion"], deletion_stamp(deletion_path)
    )


def tool_identity() -> dict:
    """Cheap evidence for the last executable probe. A component install replaces its receipt and payload."""
    root = paths.setup_root().resolve()
    local = root / "toolchain" / ".local"
    artifacts = [
        *(root / "receipts" / f"{name}.json" for name in ("cli", "emulator", "gbdk", "uv")),
        local / "vendor/gb-studio/out/cli/gb-studio-cli.js",
        local / "gbdk/bin/lcc",
        local / "gbdk/include/gbdk/version.h",
        local / "pyboy-venv/bin/python",
        local / "pyboy-venv/pyvenv.cfg",
    ]
    return {
        "engine": paths.ENGINE_IDENTITY,
        "root": str(root),
        "directory": incarnation(root),
        "artifacts": [deletion_stamp(path) for path in artifacts],
    }


def needs_repair(record: dict) -> bool:
    return record.get("repair_needed", False) or (
        record["verified"] is not None and not _same_tools(record["verified"], tool_identity())
    )


def _same_tools(checked: dict, now: dict) -> bool:
    def stable(tools):
        return {
            **tools,
            "directory": file_identity.without_device(tools.get("directory")),
            "artifacts": [file_identity.without_device(stamp) for stamp in tools.get("artifacts") or []],
        }

    return stable(checked) == stable(now)


@contextmanager
def admission(session: str, operation: str):
    """The broker holds this only through the durable claim and worker admission."""
    with locked():
        record = required(session)
        target = Path(record["profile_path"])
        if (
            operation != record.get("operation")
            or (record["verified"] is not None and not needs_repair(record))
            or not names(record, target)
        ):
            raise FirstRunError("SETUP_CHANGED", "The installation changed. Read its current status.")
        yield record
