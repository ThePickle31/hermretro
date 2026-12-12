"""Recovering the engine's recording-access lease after its owner died.

The engine never takes a lease over and never checks whether its owner is alive: that decision belongs to the host.
A worker killed with SIGKILL (a gateway restart, the OOM killer, a crash, power loss) therefore leaves a lease that
blocks the project's emulator forever. A lease is removed only when its owner is provably gone: no such process, or a
process that started after the lease was written (the pid was reused). The file must look exactly like an engine lease
and must not change between the check and the removal. The broker also holds a lease itself while it prunes a game's
recordings (``exclusive``).
"""

from __future__ import annotations

import json
import os
import platform
import re
import stat
import subprocess
import time
import uuid
from contextlib import ExitStack, contextmanager, suppress
from pathlib import Path

from ..system import capture_staging

NAME = "lease.json"
LEASE = Path("artifacts") / ".recording-access" / NAME
READ = capture_staging.READ_DIRECTORY | os.O_CLOEXEC
_TOKEN = re.compile(r"^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$")
_SLACK = 2.0  # seconds of clock and filesystem timestamp slack when comparing start times


def is_lease_conflict(result: dict) -> bool:
    structured = result.get("structuredContent") if isinstance(result, dict) else None
    failure = structured.get("recordingAccessFailure") if isinstance(structured, dict) else None
    return (
        isinstance(failure, dict)
        and failure.get("operation") == "create-exclusive-lease"
        and (failure.get("category") == "already-exists" or failure.get("code") == "EEXIST")
    )


def _read(access: int, folders: tuple[int, ...]) -> tuple[os.stat_result, bytes, dict]:
    """The lease in the ``.recording-access`` folder ``access``; ValueError when it is not exactly an engine lease or
    a folder holding it (``folders``) is not the user's own."""
    for folder in folders:
        info = os.fstat(folder)
        if not stat.S_ISDIR(info.st_mode) or info.st_uid != os.getuid():
            raise ValueError("unexpected lease directory")
    fd = os.open(NAME, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK | os.O_CLOEXEC, dir_fd=access)
    with os.fdopen(fd, "rb") as handle:
        st = os.fstat(fd)
        if (
            not stat.S_ISREG(st.st_mode)
            or st.st_nlink != 1
            or st.st_uid != os.getuid()
            or stat.S_IMODE(st.st_mode) != 0o600
            or st.st_size > 4096
        ):
            raise ValueError("not a plain owner-only lease file")
        raw = handle.read(4097)
    record = json.loads(raw.decode("utf-8"))
    if (
        not isinstance(record, dict)
        or sorted(record) != ["pid", "schemaVersion", "token"]
        or record["schemaVersion"] != 1
        or not isinstance(record["pid"], int)
        or record["pid"] <= 0
        or not isinstance(record["token"], str)
        or not _TOKEN.match(record["token"])
    ):
        raise ValueError("not an engine lease record")
    return st, raw, record


def process_start(pid: int) -> float | None:
    if platform.system() == "Linux":
        try:
            fields = Path(f"/proc/{pid}/stat").read_text().rsplit(")", 1)[1].split()
            ticks = int(fields[19])  # field 22 (starttime), counted after the ")" of the command name
            boot = next(
                int(line.split()[1])
                for line in Path("/proc/stat").read_text().splitlines()
                if line.startswith("btime ")
            )
            return boot + ticks / os.sysconf("SC_CLK_TCK")
        except (OSError, ValueError, IndexError, StopIteration):
            return None
    try:  # macOS and other POSIX: elapsed time as [[dd-]hh:]mm:ss
        out = subprocess.run(
            ["ps", "-o", "etime=", "-p", str(pid)], capture_output=True, text=True, timeout=5
        ).stdout.strip()
        days, _, rest = out.rpartition("-")
        parts = [int(p) for p in rest.split(":")]
        while len(parts) < 3:
            parts.insert(0, 0)
        elapsed = int(days or 0) * 86400 + parts[0] * 3600 + parts[1] * 60 + parts[2]
        return time.time() - elapsed
    except (OSError, ValueError, subprocess.SubprocessError):
        return None


def owner_state(pid: int, lease_mtime: float, own_groups: set[int]) -> str:
    """``ours`` (a live worker of this broker), ``dead``, ``reused`` (the pid now belongs to a process
    started after the lease was written) or ``live`` (a process that may still own it)."""
    try:
        os.kill(pid, 0)
    except ProcessLookupError:
        return "dead"
    except PermissionError:
        return "live"  # another user's process: never ours to judge
    try:
        if os.getpgid(pid) in own_groups:
            return "ours"
    except ProcessLookupError:
        return "dead"
    started = process_start(pid)
    if started is not None and started > lease_mtime + _SLACK:
        return "reused"
    return "live"


@contextmanager
def _access(project_root: str | os.PathLike):
    """``(artifacts/, artifacts/.recording-access/)`` of the project, opened without following links."""
    with ExitStack() as stack:
        top = stack.enter_context(capture_staging.open_path(Path(os.path.realpath(project_root))))
        artifacts = os.open("artifacts", READ, dir_fd=top)
        stack.callback(os.close, artifacts)
        access = os.open(".recording-access", READ, dir_fd=artifacts)
        stack.callback(os.close, access)
        yield artifacts, access


def reclaim_stale(project_root: str | os.PathLike, own_groups: set[int]) -> dict:
    """Never raises."""
    try:
        with _access(project_root) as (artifacts, access):
            return _reclaim(access, (artifacts, access), own_groups)
    except FileNotFoundError:
        return {"cleared": False, "reason": "no lease"}
    except OSError as error:
        return {"cleared": False, "reason": f"lease not recognised: {error}"}


def _reclaim(access: int, folders: tuple[int, ...], own_groups: set[int]) -> dict:
    try:
        st, raw, record = _read(access, folders)
    except FileNotFoundError:
        return {"cleared": False, "reason": "no lease"}
    except (OSError, ValueError, UnicodeDecodeError) as error:
        return {"cleared": False, "reason": f"lease not recognised: {error}"}
    state = owner_state(record["pid"], st.st_mtime, own_groups)
    info = {"pid": record["pid"], "owner": state, "written": int(st.st_mtime)}
    if state not in ("dead", "reused"):
        return {"cleared": False, "reason": f"owner is {state}", **info}
    try:
        if not _unchanged(access, st, raw):
            return {"cleared": False, "reason": "lease changed while it was checked", **info}
        os.unlink(NAME, dir_fd=access)
    except FileNotFoundError:
        return {"cleared": False, "reason": "lease was released meanwhile", **info}
    except OSError as error:
        return {"cleared": False, "reason": f"could not remove the lease: {error}", **info}
    return {"cleared": True, **info}


def _unchanged(access: int, st: os.stat_result, raw: bytes) -> bool:
    again = os.stat(NAME, dir_fd=access, follow_symlinks=False)
    if (again.st_ino, again.st_mtime_ns, again.st_size) != (st.st_ino, st.st_mtime_ns, st.st_size):
        return False
    fd = os.open(NAME, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK | os.O_CLOEXEC, dir_fd=access)
    with os.fdopen(fd, "rb") as handle:
        return handle.read(4097) == raw


def _create(access: int, raw: bytes) -> os.stat_result | None:
    """The lease written as the engine writes it, or None when one is there. A failed write leaves none."""
    try:
        fd = os.open(NAME, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW | os.O_CLOEXEC, 0o600, dir_fd=access)
    except FileExistsError:
        return None
    try:
        with os.fdopen(fd, "wb") as handle:
            os.fchmod(fd, 0o600)
            handle.write(raw)
        return os.stat(NAME, dir_fd=access, follow_symlinks=False)
    except BaseException:
        os.unlink(NAME, dir_fd=access)
        raise


@contextmanager
def exclusive(access: int, own_groups: set[int]):
    """Hold the engine's lease on the game whose ``.recording-access`` folder is ``access``, as an engine worker does,
    so no engine reads or writes a recording meanwhile: yields whether it was taken. A lease whose owner is provably
    gone is cleared first; any other one is left."""
    record = {"schemaVersion": 1, "pid": os.getpid(), "token": str(uuid.uuid4())}
    raw = (json.dumps(record, separators=(",", ":")) + "\n").encode()
    st = _create(access, raw)
    if st is None and _reclaim(access, (access,), own_groups).get("cleared"):
        st = _create(access, raw)
    try:
        yield st is not None
    finally:
        if st is not None:
            with suppress(OSError):
                if _unchanged(access, st, raw):
                    os.unlink(NAME, dir_fd=access)
