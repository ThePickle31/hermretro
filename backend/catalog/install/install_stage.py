"""Short-lived raw payloads from inspected links and from updates that asked first. Only this gateway's memory can
authorize a cache read.

The disk holds uncompressed archives, each bounded by the checkout limits and named independently of its source.
An ownership marker and directory lock protect publication, copying and eviction across gateways. A copy is checked in the install's
private workspace before it is opened, and nothing here invokes git or reads a cached checkout as a repository.
"""

from __future__ import annotations

import errno
import fcntl
import hashlib
import os
import re
import shutil
import stat
import tempfile
import threading
import time
import uuid
import zipfile
from contextlib import ExitStack, contextmanager
from dataclasses import dataclass
from pathlib import Path

from ...system import paths
from . import install_check, install_git
from .. import layout
from .install_locks import SwapError, changes_open
from .install_source import Source
from ..descriptors import of_winning_kind, project_entries
from ..project import GAME_FILES

TTL = 10 * 60
MAX_ENTRIES = 8
MAX_BYTES = 128 * 1024 * 1024
MAX_ARCHIVE_BYTES = 64 * 1024 * 1024
_CHUNK = 128 * 1024
_DIRECTORY = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
_READ_FILE = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK
_NAME = re.compile(r"[0-9a-f]{32}-[0-9a-f]{32}\.zip")
_MARKER = ".hermretro-review-cache"
_MARKER_PART = _MARKER + ".part"
_MAX_PENDING_BYTES = 64 * 1024
_CLEANUP_RETRY = 60
# Seconds an update's question and choice wait for a cache another inspection or update is writing or reading.
WAIT = 10


@dataclass(frozen=True)
class Entry:
    name: str
    stamp: tuple[int, ...]
    digest: bytes
    expires: float
    owner: int
    at: float


_entries: dict[tuple[Path, Source, str], Entry] = {}
_inventory = threading.Lock()
_expiry = threading.Condition()
_deadlines: dict[Path, float] = {}
_reaper: threading.Thread | None = None


class _UnownedCache(OSError):
    """This path is not a private cache made by hermretro."""


class _ArchiveOutput:
    """Hash the ZIP bytes as they are written. ZIP uses data descriptors for a stream without a seek method."""

    def __init__(self, stream):
        self.stream = stream
        self.digest = hashlib.sha256()
        self.size = 0

    def tell(self):
        return self.size

    def write(self, data):
        if self.size + len(data) > min(MAX_BYTES, MAX_ARCHIVE_BYTES):
            raise ValueError("review archive too large")
        written = self.stream.write(data)
        self.digest.update(data)
        self.size += written
        return written

    def flush(self):
        self.stream.flush()


def remember(source: Source, commit: str, folder: Path, card: dict, at: float, *, wait: float = 0) -> None:
    """Keep the raw files that either install mode may see, with ``at``, when the fetch saw that commit at the tip. A
    failure, or a cache still busy after ``wait`` seconds, only leaves the original fetch path."""
    root = paths.install_review_dir()
    name = f"{_identity(card['id'])}-{uuid.uuid4().hex}.zip"
    partial = name + ".part"
    try:
        if os.path.realpath(root) in (os.path.realpath(paths.games_dir()), os.path.realpath(paths.library_dir())):
            return
        with changes_open(), _locked(root, create=True, wait=wait) as (directory, pending):
            if not _prune(root, directory, pending=pending, reserve=min(MAX_BYTES, MAX_ARCHIVE_BYTES)):
                return
            fd = os.open(partial, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600, dir_fd=directory)
            try:
                with os.fdopen(fd, "wb") as archive:
                    output = _ArchiveOutput(archive)
                    _pack(output, folder, card.get("rom"))
                    os.rename(partial, name, src_dir_fd=directory, dst_dir_fd=directory)
                    info = os.fstat(archive.fileno())
                    stamp = _stamp(info)
                key = (root, source, commit)
                with _inventory:
                    before = _entries.pop(key, None)
                    _entries[key] = Entry(name, stamp, output.digest.digest(), time.monotonic() + TTL, os.getpid(), at)
                if before is not None:
                    _unlink(directory, before.name)
                _schedule(root, info.st_mtime + TTL)
            except (OSError, ValueError, RecursionError):
                _unlink(directory, partial)
                _unlink(directory, name)
    except (OSError, SwapError):
        pass


def restore(source: Source, commit: str, workspace: Path, *, wait: float = 0) -> tuple[Path, float] | None:
    """Copy a claimed archive, verify that copy, and unpack the raw files into the install's staging folder: that
    folder and the ``at`` it was kept with. None for a miss, and for a cache still busy after ``wait`` seconds."""
    root = paths.install_review_dir()
    key = (root, source, commit)
    target = workspace / "review"
    try:
        with ExitStack() as files:
            with _locked(root, wait=wait) as (directory, pending):
                _prune(root, directory, pending=pending)
                with _inventory:
                    entry = _entries.get(key)
                if entry is None:
                    return None
                copy = files.enter_context(tempfile.TemporaryFile(dir=workspace))
                try:
                    _copy_verified(directory, entry, copy)
                except (OSError, ValueError):
                    _unlink(directory, entry.name)
                    with _inventory:
                        _entries.pop(key, None)
                    return None
            _unpack(copy, target)
    except (OSError, ValueError, zipfile.BadZipFile):
        shutil.rmtree(target, ignore_errors=True)
        return None
    return target, entry.at


@contextmanager
def forget_after_move(identity: str | None):
    """Fence a game's reviews while its files move to the trash, then unlink them. Yield the names left behind."""
    left: set[str] = set()
    if identity is None:
        yield left
        return
    root = paths.install_review_dir()
    prefix = _identity(identity) + "-"
    with ExitStack() as lock:
        cache = None
        try:
            cache = lock.enter_context(_locked(root, wait=None))
        except (FileNotFoundError, NotADirectoryError, _UnownedCache):
            pass
        except OSError as error:
            if error.errno != errno.ELOOP:
                raise
        if cache is None:
            yield left
            return

        directory, pending = cache
        names = {name for name, _ in _archive_entries(directory, prefix=prefix)}
        marked = pending | names
        if marked != pending:
            _write_pending(directory, marked)
        try:
            yield left
        except BaseException:
            if marked != pending:
                try:
                    _write_pending(directory, pending)
                except OSError:
                    left.update(marked - pending)
                    _schedule(root, time.time() + _CLEANUP_RETRY)
            raise

        for name in names:
            try:
                _unlink(directory, name, strict=True)
            except OSError:
                left.add(name)
        remaining = (pending - names) | left
        if remaining != marked:
            try:
                _write_pending(directory, remaining)
            except OSError:
                remaining = marked
        if remaining:
            _schedule(root, time.time() + _CLEANUP_RETRY)


def start_cleanup() -> None:
    """Sweep an existing cache on studio startup, off the registration path."""
    root = paths.install_review_dir()
    try:
        if (root / _MARKER).is_file():
            _schedule(root, time.time())
    except OSError:
        pass


def cache_bytes() -> int:
    """Size of the private archive files that a Games reset would clear."""
    try:
        with _locked(paths.install_review_dir()) as (directory, _pending):
            sizes = (info.st_size for _, info in _archive_entries(directory) if _private_file(info))
            return sum(sizes)
    except OSError:
        return 0


def clear_cache() -> tuple[int, list[Path]]:
    """Unlink owned archive entries during a Games reset and report what could not be cleared."""
    root = paths.install_review_dir()
    removed, left = 0, []
    try:
        with _locked(root, wait=None) as (directory, pending):
            for name, info in _archive_entries(directory):
                try:
                    if _unlink(directory, name, strict=True) and _private_file(info):
                        removed += info.st_size
                except OSError:
                    left.append(root / name)
            if left:
                _schedule(root, time.time() + _CLEANUP_RETRY)
            else:
                _prune(root, directory, pending=pending)
    except (FileNotFoundError, NotADirectoryError, _UnownedCache):
        pass
    except OSError as error:
        if error.errno != errno.ELOOP:
            left.append(root)
    return removed, left


def _archive_entries(directory: int, *, prefix: str = ""):
    for name in os.listdir(directory):
        if not name.startswith(prefix) or not _NAME.fullmatch(name.removesuffix(".part")):
            continue
        try:
            info = os.stat(name, dir_fd=directory, follow_symlinks=False)
        except FileNotFoundError:
            continue
        if not stat.S_ISDIR(info.st_mode):
            yield name, info


def _schedule(root: Path, expiry: float | None) -> None:
    """Track one deadline per cache and run only one expiry thread in this gateway."""
    global _reaper
    with _expiry:
        if expiry is None:
            _deadlines.pop(root, None)
        else:
            deadline = time.monotonic() + max(0, expiry - time.time())
            _deadlines[root] = min(deadline, _deadlines.get(root, deadline))
            if _reaper is None:
                _reaper = threading.Thread(target=_reap, name="hermretro-review-expiry", daemon=True)
                _reaper.start()
        _expiry.notify()


def _reap() -> None:
    global _reaper
    while True:
        with _expiry:
            if not _deadlines:
                _reaper = None
                return
            root = min(_deadlines, key=_deadlines.__getitem__)
            delay = _deadlines[root] - time.monotonic()
            if delay > 0:
                _expiry.wait(delay)
                continue
            del _deadlines[root]
        try:
            with _locked(root, wait=None) as (directory, pending):
                _prune(root, directory, pending=pending)
        except (FileNotFoundError, NotADirectoryError, _UnownedCache):
            pass
        except OSError as error:
            if error.errno != errno.ELOOP:
                _schedule(root, time.time() + _CLEANUP_RETRY)


def _identity(identity: str) -> str:
    return hashlib.sha256(identity.encode()).hexdigest()[:32]


@contextmanager
def _locked(root: Path, *, create: bool = False, wait: float | None = 0):
    """Open the cache without following links and pin that directory for this operation. ``wait``: seconds to wait for
    another operation (None: as long as it takes); ``BlockingIOError`` after."""
    if create:
        root.parent.mkdir(parents=True, exist_ok=True)
    home = os.open(root.parent, _DIRECTORY)
    try:
        made = False
        if create:
            try:
                os.mkdir(root.name, mode=0o700, dir_fd=home)
                made = True
            except FileExistsError:
                pass
        directory = os.open(root.name, _DIRECTORY, dir_fd=home)
        try:
            info = os.fstat(directory)
            if info.st_uid != os.getuid() or info.st_mode & 0o077:
                raise _UnownedCache("review cache is not private")
            _lock(directory, None if made else wait)
            pending = set()
            try:
                marker = os.stat(_MARKER, dir_fd=directory, follow_symlinks=False)
            except FileNotFoundError:
                # An interrupted initialization can leave an empty directory. Never claim an unmarked one with data.
                if not create or os.listdir(directory):
                    raise _UnownedCache("review cache has no ownership marker") from None
                fd = os.open(_MARKER, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600, dir_fd=directory)
                os.close(fd)
            else:
                if not _private_file(marker):
                    raise _UnownedCache("review cache has no valid ownership marker")
                if marker.st_size:
                    pending = _read_pending(directory)
            yield directory, pending
        finally:
            os.close(directory)
    finally:
        os.close(home)


def _lock(directory: int, wait: float | None) -> None:
    deadline = None if wait is None else time.monotonic() + wait
    while True:
        try:
            fcntl.flock(directory, fcntl.LOCK_EX | (0 if deadline is None else fcntl.LOCK_NB))
            return
        except BlockingIOError:
            if time.monotonic() >= deadline:
                raise
            time.sleep(0.1)


def _read_pending(directory: int) -> set[str]:
    with os.fdopen(os.open(_MARKER, _READ_FILE, dir_fd=directory), "rb") as marker:
        if not _private_file(os.fstat(marker.fileno())):
            raise _UnownedCache("review cache has no valid ownership marker")
        data = marker.read(_MAX_PENDING_BYTES + 1)
    if len(data) <= _MAX_PENDING_BYTES and data.isascii():
        names = set(data.decode("ascii").splitlines())
        if all(_NAME.fullmatch(name.removesuffix(".part")) for name in names):
            return names
    raise _UnownedCache("review cache has no valid ownership marker")


def _write_pending(directory: int, names: set[str]) -> None:
    """An empty marker is understood by older gateways. A nonempty one fences their cache reads."""
    data = "".join(f"{name}\n" for name in sorted(names)).encode("ascii")
    if len(data) > _MAX_PENDING_BYTES:
        raise OSError("Too many cached install reviews to record their removal.")
    _unlink(directory, _MARKER_PART, strict=True)
    fd = os.open(_MARKER_PART, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600, dir_fd=directory)
    try:
        with os.fdopen(fd, "wb") as marker:
            marker.write(data)
        os.replace(_MARKER_PART, _MARKER, src_dir_fd=directory, dst_dir_fd=directory)
    except BaseException:
        _unlink(directory, _MARKER_PART)
        raise


def _unlink(directory: int, name: str, *, strict: bool = False) -> bool:
    try:
        os.unlink(name, dir_fd=directory)
    except FileNotFoundError:
        return False
    except OSError:
        if strict:
            raise
        return False
    return True


def _prune(root: Path, directory: int, *, pending: set[str], reserve: int = 0) -> bool:
    """Clean expired archives and interrupted writes. Return whether there is room for the requested write."""
    oldest = time.time() - TTL
    now, owner = time.monotonic(), os.getpid()
    with _inventory:
        expired = {
            entry.name
            for key, entry in _entries.items()
            if key[0] == root and entry.owner == owner and entry.expires <= now
        }
    retry = False

    def remove(name: str) -> bool:
        nonlocal retry
        try:
            _unlink(directory, name, strict=True)
        except OSError:
            retry = True
            return False
        return True

    files = []
    remaining = set()
    total = count = 0
    for name, info in _archive_entries(directory):
        if (
            name in pending
            or name.endswith(".part")
            or not _private_file(info)
            or name in expired
            or info.st_mtime <= oldest
            or info.st_size > MAX_ARCHIVE_BYTES
        ):
            if remove(name):
                continue
            if name in pending:
                remaining.add(name)
        else:
            files.append((info.st_mtime, name, info.st_size))
        count += 1
        if stat.S_ISREG(info.st_mode):
            total += info.st_size

    if remaining != pending:
        try:
            _write_pending(directory, remaining)
        except OSError:
            retry = True
    files.sort()
    retained = {name: mtime for mtime, name, _ in files}
    for _, name, size in files:
        if total + reserve <= MAX_BYTES and count + bool(reserve) <= MAX_ENTRIES:
            break
        if remove(name):
            del retained[name]
            count -= 1
            total -= size
    with _inventory:
        for key, entry in list(_entries.items()):
            if entry.owner != owner or entry.expires <= now or (key[0] == root and entry.name not in retained):
                del _entries[key]
    expiry = min(retained.values(), default=None)
    deadline = expiry + TTL if expiry is not None else None
    if retry:
        retry_at = time.time() + _CLEANUP_RETRY
        deadline = retry_at if deadline is None else min(deadline, retry_at)
    _schedule(root, deadline)
    return total + reserve <= MAX_BYTES and count + bool(reserve) <= MAX_ENTRIES


def _private_file(info: os.stat_result) -> bool:
    return stat.S_ISREG(info.st_mode) and info.st_uid == os.getuid() and info.st_nlink == 1 and not info.st_mode & 0o077


def _stamp(info: os.stat_result) -> tuple[int, ...]:
    return info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns


def _copy_verified(directory: int, entry: Entry, copy) -> None:
    with os.fdopen(os.open(entry.name, _READ_FILE, dir_fd=directory), "rb") as cached:
        info = os.fstat(cached.fileno())
        if not _private_file(info) or _stamp(info) != entry.stamp:
            raise ValueError("review archive replaced")
        remaining = info.st_size
        while remaining:
            data = cached.read(min(_CHUNK, remaining))
            if not data:
                raise ValueError("review archive truncated")
            copy.write(data)
            remaining -= len(data)
        if cached.read(1) or _stamp(os.fstat(cached.fileno())) != entry.stamp:
            raise ValueError("review archive changed")
    copy.seek(0)
    if hashlib.file_digest(copy, "sha256").digest() != entry.digest:
        raise ValueError("review copy changed")
    copy.seek(0)


def _pack(stream, folder: Path, rom) -> None:
    """Archive the install modes' inputs, preserving project/source names even if their shapes are invalid."""
    total = count = 0
    with zipfile.ZipFile(stream, "w") as archive:
        for number, path in enumerate(_paths(folder, rom), 1):
            if number > 2 * install_check.MAX_FILES:
                raise ValueError("too many review paths")
            name = path.relative_to(folder).as_posix()
            info = path.lstat()
            if stat.S_ISDIR(info.st_mode):
                archive.mkdir(name)
                continue
            with os.fdopen(os.open(path, _READ_FILE), "rb") as source:
                info = os.fstat(source.fileno())
                limit = min(install_git.MAX_FILE_BYTES, install_check.MAX_TOTAL_BYTES - total)
                if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1 or info.st_size > limit:
                    raise ValueError("unsafe review file")
                data = source.read(info.st_size + 1)
            count += 1
            total += len(data)
            if count > install_check.MAX_FILES or len(data) != info.st_size:
                raise ValueError("review payload too large")
            member = zipfile.ZipInfo(name)
            member.external_attr = stat.S_IMODE(info.st_mode) << 16
            archive.writestr(member, data)


def _paths(folder: Path, rom):
    for name in GAME_FILES:
        path = folder / name
        if install_check._regular(path):
            yield path
    if rom in layout.GAME_ROMS and install_check._regular(folder / rom):
        yield folder / rom
    named = of_winning_kind(project_entries(folder)[0])
    sources = layout.source_folders(folder)
    for path in folder.iterdir():
        if path.name in named:
            yield path
        elif path.name in sources:
            yield path
            if path.is_dir():
                for directory, folders, names in os.walk(path):
                    yield from (Path(directory, name) for name in (*folders, *names))


def _unpack(copy, target: Path) -> None:
    """Only called on a verified copy of an archive this gateway wrote."""
    target.mkdir()
    created = {target}
    with zipfile.ZipFile(copy) as archive:
        for member in archive.infolist():
            relative = Path(member.filename)
            if relative.is_absolute() or ".." in relative.parts:
                raise ValueError("review file is outside staging")
            path = target / relative
            directory = path if member.is_dir() else path.parent
            if directory not in created:
                directory.mkdir(parents=True, exist_ok=True)
                created.add(directory)
            if not member.is_dir():
                with path.open("xb") as output:
                    output.write(archive.read(member))
                    mode = member.external_attr >> 16
                    if mode & 0o111:
                        os.fchmod(output.fileno(), mode)
