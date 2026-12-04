"""The first-run consent and verification record, shared by the gateway and broker.

The directory lock orders admission across processes. A passive read takes no lock and creates
nothing. The file lives outside downloaded tools, so removing those preserves completion history.
"""

from __future__ import annotations

import fcntl
import json
import os
import re
import secrets
from contextlib import contextmanager
from pathlib import Path

from ..system import paths

_FILE = "first-run.json"


class FirstRunError(ValueError):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


def read() -> dict | None:
    try:
        record = json.loads((paths.hermretro_home() / _FILE).read_text(encoding="utf-8"))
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
    ):
        raise FirstRunError("STATE_UNAVAILABLE", "The first-run record could not be read.")
    return record


@contextmanager
def locked():
    home = paths.hermretro_home()
    home.mkdir(parents=True, exist_ok=True)
    fd = os.open(home, os.O_RDONLY | os.O_DIRECTORY)
    try:
        fcntl.flock(fd, fcntl.LOCK_EX)
        yield
    finally:
        os.close(fd)


def save(record: dict) -> None:
    paths.write_json_atomic(paths.hermretro_home() / _FILE, record)


def new(profile_path: Path, snapshot: str, *, legacy: bool) -> dict:
    return {
        "version": 1,
        "session": secrets.token_hex(16),
        "profile_path": str(profile_path),
        "origin": snapshot,
        "operation": secrets.token_hex(8),
        "admitted": False,
        "provider_decision": "legacy" if legacy else "pending",
        "verified": None,
        "completed": False,
    }


def required(session: str) -> dict:
    current = read()
    if not current or current["session"] != session:
        raise FirstRunError("SETUP_CHANGED", "Setup changed. Read its current status.")
    return current


def incarnation(path: Path) -> list[int] | None:
    try:
        info = path.lstat()
    except FileNotFoundError:
        return None
    return [info.st_dev, info.st_ino]


def deletion_stamp(path: Path) -> list[int] | None:
    try:
        info = path.lstat()
    except FileNotFoundError:
        return None
    return [info.st_dev, info.st_ino, info.st_ctime_ns, info.st_size]


@contextmanager
def admission(session: str, operation: str):
    """The broker holds this only through the durable claim and worker admission."""
    with locked():
        record = required(session)
        target = Path(record["profile_path"])
        if (
            operation != record.get("operation")
            or record["completed"]
            or deletion_stamp(Path(record["deletion_path"])) != record["deletion"]
            or incarnation(target) != record["profile"]
        ):
            raise FirstRunError("SETUP_CHANGED", "The installation changed. Read its current status.")
        yield record
