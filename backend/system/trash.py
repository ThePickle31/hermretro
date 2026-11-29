"""The system trash: where Delete puts a game's files, so nothing it removes is gone for good. Standard library only.

    destination(path)   {ok: True, trash} where the path would go, or {ok: False, code: "NO_TRASH", error} why not;
                        it makes nothing: a trash folder not there yet only needs a folder it can be made in
    move(path)          move it there: the path it now has; ``TrashError`` (``NO_TRASH``, ``TRASH_FAILED``) if not

There is no put-back here: the system's own (Finder's Put Back, a file manager's Restore) reads what this leaves.

**Linux**, the freedesktop Trash specification (sections 5 and 6):
- the home trash ``$XDG_DATA_HOME/Trash`` (``~/.local/share/Trash``) for a path on its disk; otherwise, on the
  path's disk (its top directory ``$topdir``), ``$topdir/.Trash/$uid`` when ``$topdir/.Trash`` is a real directory with
  the sticky bit, else ``$topdir/.Trash-$uid``;
- every trash directory used, the home trash too, and its ``info/`` and ``files/``, is a directory the user owns that
  no one else may write to (made with mode 0700; a desktop's own home trash is often 0755), reached without following a
  link (one that is not falls back to ``.Trash-$uid``; a disk that cannot keep an owner and a mode, exFAT, has no
  usable trash);
- the name is reserved first: ``info/<name>.trashinfo`` is created exclusively (``Path=`` percent-encoded, relative to
  ``$topdir`` in a top directory's trash; ``DeletionDate=`` in local time), then the path is renamed onto a
  placeholder made for it at ``files/<name>`` (an empty folder, or an empty file), which is all a rename may replace.
  A clash on either name takes the next name; a failed rename removes both, and the error names what of them could not
  be removed (empty, safe to delete). Only a rename, never a copy.

**macOS**, ``NSFileManager``'s ``trashItemAtURL:resultingItemURL:error:`` through ``ctypes`` (libobjc and Foundation):
each volume's trash and Finder's Put Back are the system's. Each ``objc_msgSend`` is cast to its exact signature, the
same on arm64 and x86_64. A failure says what the system said and never counts the path as moved.
"""

from __future__ import annotations

import ctypes
import ctypes.util
import os
import stat
import sys
import time
import urllib.parse
from pathlib import Path

NAMES = 1000  # the names tried in one trash before a move gives up


class TrashError(Exception):
    """A path that was not moved to the trash: ``code`` (``NO_TRASH``, ``TRASH_FAILED``) and why."""

    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code
        self.message = message


def destination(path: Path) -> dict:
    """Where ``path`` would go: ``{ok: True, trash}``, or ``{ok: False, code: "NO_TRASH", error}``. Changes nothing:
    a trash folder not made yet is checked by the folder it would be made in."""
    try:
        return {"ok": True, "trash": str(_system().destination(Path(path)))}
    except TrashError as error:
        return {"ok": False, "code": error.code, "error": error.message}


def move(path: Path) -> Path:
    """Move ``path`` (a folder or a file, never followed through a link) to the trash; the path it now has."""
    return _system().move(Path(path))


def _system():
    return Mac if sys.platform == "darwin" else Freedesktop


# -- Linux: the freedesktop Trash specification --------------------------------------------------------


class Freedesktop:
    @staticmethod
    def home_trash() -> Path:
        data = os.environ.get("XDG_DATA_HOME") or str(Path.home() / ".local" / "share")
        return Path(data) / "Trash"

    @classmethod
    def destination(cls, path: Path) -> Path:
        return cls._trash_for(path, make=False)[0]

    @classmethod
    def move(cls, path: Path) -> Path:
        trash, topdir = cls._trash_for(path, make=True)
        try:
            info = os.lstat(path)
        except OSError as error:
            raise TrashError("TRASH_FAILED", f"{path} could not be read ({error.strerror}).") from error
        folder = stat.S_ISDIR(info.st_mode)
        record = _trash_info(path, topdir)
        info_fd, files_fd = _open_dir(trash / "info"), _open_dir(trash / "files")
        left = []  # what a failed reservation could not remove again, by its place in the trash
        try:
            for number in range(1, NAMES + 1):
                name = path.name if number == 1 else f"{path.name}.{number}"
                try:
                    taken = _take_name(info_fd, files_fd, name, record, folder, left)
                except OSError as error:  # a full disk, say: what it reserved is gone again, or named
                    raise _failed(path, error, trash, left) from error
                if left:
                    raise _failed(path, None, trash, left)
                if not taken:
                    continue
                try:
                    os.rename(path, name, dst_dir_fd=files_fd)
                except OSError as error:
                    _remove_placeholder(files_fd, name, folder, left)
                    _remove_info(info_fd, name, left)
                    raise _failed(path, error, trash, left) from error
                return trash / "files" / name
            raise TrashError("TRASH_FAILED", f"The trash at {trash} has no free name for {path.name}.")
        finally:
            os.close(info_fd)
            os.close(files_fd)

    @classmethod
    def _trash_for(cls, path: Path, *, make: bool) -> tuple[Path, Path | None]:
        """``(the trash directory, its top directory or None for the home trash)``, checked, and made when ``make``."""
        try:
            device = os.lstat(path).st_dev
        except OSError as error:
            raise TrashError("NO_TRASH", f"{path} could not be read ({error.strerror}).") from error
        home = cls.home_trash()
        if _device(_existing(home)) == device:
            _usable(home, make=make)
            return home, None
        topdir = mount_point(path)
        uid = os.getuid()
        shared = topdir / ".Trash"
        try:
            info = os.lstat(shared)
            sticky = stat.S_ISDIR(info.st_mode) and bool(info.st_mode & stat.S_ISVTX)
        except OSError:
            sticky = False
        if sticky:
            try:
                return _usable(shared / str(uid), make=make), topdir
            except TrashError:
                pass  # the specification's fallback
        return _usable(topdir / f".Trash-{uid}", make=make), topdir


def mount_point(path: Path) -> Path:
    """The top directory of the disk ``path`` is on: its highest folder on the same device."""
    current = Path(os.path.abspath(path))
    if os.path.islink(current) or not current.is_dir():
        current = current.parent
    device = os.lstat(current).st_dev
    while current.parent != current and os.lstat(current.parent).st_dev == device:
        current = current.parent
    return current


def _existing(path: Path) -> Path:
    """``path``, or its nearest folder that exists (the device a trash not made yet would be on)."""
    while not os.path.lexists(path) and path.parent != path:
        path = path.parent
    return path


def _device(path: Path) -> int | None:
    try:
        return os.stat(path).st_dev
    except OSError:
        return None


def _usable(trash: Path, *, make: bool) -> Path:
    """``trash`` with its ``info/`` and ``files/``, each a directory the user owns that no group or other user may
    write to, reached without a link; ``NO_TRASH`` naming the first that is not. One missing is made (mode 0700) when
    ``make``; else the folder it would be made in must be one the user may write in."""
    for folder in (trash, trash / "info", trash / "files"):
        if not os.path.lexists(folder) and not make:
            parent = _existing(folder)
            if not (os.path.isdir(parent) and os.access(parent, os.W_OK | os.X_OK)):
                raise TrashError("NO_TRASH", f"The trash {folder} could not be made in {parent}.")
            return trash
        if not os.path.lexists(folder):
            try:
                folder.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
                os.mkdir(folder, 0o700)
            except FileExistsError:
                pass
            except OSError as error:
                raise TrashError("NO_TRASH", f"The trash {folder} could not be made ({error.strerror}).") from error
        try:
            info = os.lstat(folder)
        except OSError as error:
            raise TrashError("NO_TRASH", f"The trash {folder} could not be read ({error.strerror}).") from error
        if not stat.S_ISDIR(info.st_mode) or info.st_uid != os.getuid() or info.st_mode & (stat.S_IWGRP | stat.S_IWOTH):
            raise TrashError("NO_TRASH", f"{folder} is not a trash folder only you can use.")
    return trash


def _open_dir(folder: Path) -> int:
    """A descriptor of ``folder``, opened without following a link."""
    try:
        return os.open(folder, os.O_RDONLY | os.O_DIRECTORY | getattr(os, "O_NOFOLLOW", 0))
    except OSError as error:
        raise TrashError("NO_TRASH", f"The trash {folder} could not be opened ({error.strerror}).") from error


def _trash_info(path: Path, topdir: Path | None) -> bytes:
    absolute = Path(os.path.abspath(path))
    shown = absolute.relative_to(topdir).as_posix() if topdir is not None else absolute.as_posix()
    when = time.strftime("%Y-%m-%dT%H:%M:%S", time.localtime())
    return f"[Trash Info]\nPath={urllib.parse.quote(shown, safe='/')}\nDeletionDate={when}\n".encode()


def _failed(path: Path, error: OSError | None, trash: Path, left: list) -> TrashError:
    """``TRASH_FAILED`` for ``path``: the system's reason, and what of the reservation stayed in the trash."""
    why = f" ({error.strerror})" if error is not None else ""
    stayed = f" Left empty in the trash: {', '.join(str(trash / entry) for entry in left)}." if left else ""
    return TrashError("TRASH_FAILED", f"{path} could not be moved to the trash{why}.{stayed}")


def _take_name(info_fd: int, files_fd: int, name: str, record: bytes, folder: bool, left: list) -> bool:
    """``name`` reserved in the trash: its ``.trashinfo``, then the placeholder the rename replaces. False when another
    has either; neither False nor an ``OSError`` leaves anything of this reservation but what could not be removed
    again, added to ``left``."""
    if not _reserve_info(info_fd, name, record, left):
        return False
    try:
        made = _placeholder(files_fd, name, folder)
    except OSError:
        _remove_info(info_fd, name, left)
        raise
    if not made:
        _remove_info(info_fd, name, left)
    return made


def _reserve_info(info_fd: int, name: str, record: bytes, left: list) -> bool:
    try:
        handle = os.open(
            f"{name}.trashinfo", os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600, dir_fd=info_fd
        )
    except FileExistsError:
        return False
    try:
        with os.fdopen(handle, "wb") as stream:
            stream.write(record)
    except OSError:
        _remove_info(info_fd, name, left)
        raise
    return True


def _remove_info(info_fd: int, name: str, left: list) -> None:
    try:
        os.unlink(f"{name}.trashinfo", dir_fd=info_fd)
    except FileNotFoundError:
        pass
    except OSError:
        left.append(f"info/{name}.trashinfo")


def _placeholder(files_fd: int, name: str, folder: bool) -> bool:
    """What the rename may replace, made by this process now: an empty folder, or an empty file."""
    try:
        if folder:
            os.mkdir(name, 0o700, dir_fd=files_fd)
        else:
            os.close(os.open(name, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600, dir_fd=files_fd))
    except FileExistsError:
        return False
    return True


def _remove_placeholder(files_fd: int, name: str, folder: bool, left: list) -> None:
    try:
        if folder:
            os.rmdir(name, dir_fd=files_fd)
        else:
            os.unlink(name, dir_fd=files_fd)
    except FileNotFoundError:
        pass
    except OSError:
        left.append(f"files/{name}")


# -- macOS: NSFileManager ---------------------------------------------------------------------------

NS_TRASH_DIRECTORY = 102
NS_USER_DOMAIN_MASK = 1


class Mac:
    foundation = None  # the Foundation calls (``_Foundation``), made on first use; a test puts its own here

    @classmethod
    def _calls(cls):
        if cls.foundation is None:
            cls.foundation = _Foundation()
        return cls.foundation

    @classmethod
    def destination(cls, path: Path) -> Path:
        found, error = cls._calls().trash_folder(str(path))  # the system's own trash for it, made by no one here
        if found is None:
            raise TrashError("NO_TRASH", f"There is no trash for {path} ({error}).")
        return Path(found)

    @classmethod
    def move(cls, path: Path) -> Path:
        moved, error = cls._calls().trash(str(path))
        if moved is None:
            raise TrashError("TRASH_FAILED", f"{path} could not be moved to the trash ({error}).")
        return Path(moved)


class _Foundation:
    """``NSFileManager`` through the Objective-C runtime, each message cast to its exact signature."""

    def __init__(self):
        self.objc = ctypes.CDLL(ctypes.util.find_library("objc"))
        ctypes.CDLL("/System/Library/Frameworks/Foundation.framework/Foundation")
        self.objc.objc_getClass.restype = ctypes.c_void_p
        self.objc.objc_getClass.argtypes = [ctypes.c_char_p]
        self.objc.sel_registerName.restype = ctypes.c_void_p
        self.objc.sel_registerName.argtypes = [ctypes.c_char_p]
        self.objc.objc_autoreleasePoolPush.restype = ctypes.c_void_p
        self.objc.objc_autoreleasePoolPop.argtypes = [ctypes.c_void_p]
        self.address = ctypes.cast(self.objc.objc_msgSend, ctypes.c_void_p).value

    def send(self, restype, receiver, selector: bytes, *arguments):
        """``[receiver selector...]`` with ``arguments`` as ``(ctype, value)`` pairs."""
        kinds = [ctypes.c_void_p, ctypes.c_void_p, *(kind for kind, _value in arguments)]
        function = ctypes.CFUNCTYPE(restype, *kinds)(self.address)
        return function(receiver, self.objc.sel_registerName(selector), *(value for _kind, value in arguments))

    def _url(self, path: str):
        text = self.send(
            ctypes.c_void_p,
            self.objc.objc_getClass(b"NSString"),
            b"stringWithUTF8String:",
            (ctypes.c_char_p, path.encode()),
        )
        return self.send(
            ctypes.c_void_p, self.objc.objc_getClass(b"NSURL"), b"fileURLWithPath:", (ctypes.c_void_p, text)
        )

    def _text(self, value) -> str | None:
        if not value:
            return None
        raw = self.send(ctypes.c_char_p, value, b"UTF8String")
        return raw.decode("utf-8", "replace") if raw else None

    def _error(self, error: ctypes.c_void_p) -> str:
        if not error.value:
            return "no reason given"
        return self._text(self.send(ctypes.c_void_p, error, b"localizedDescription")) or "no reason given"

    def _manager(self):
        return self.send(ctypes.c_void_p, self.objc.objc_getClass(b"NSFileManager"), b"defaultManager")

    def trash(self, path: str) -> tuple[str | None, str | None]:
        pool = self.objc.objc_autoreleasePoolPush()
        try:
            moved, error = ctypes.c_void_p(), ctypes.c_void_p()
            done = self.send(
                ctypes.c_bool,
                self._manager(),
                b"trashItemAtURL:resultingItemURL:error:",
                (ctypes.c_void_p, self._url(path)),
                (ctypes.POINTER(ctypes.c_void_p), ctypes.byref(moved)),
                (ctypes.POINTER(ctypes.c_void_p), ctypes.byref(error)),
            )
            if not done:
                return None, self._error(error)
            where = self._text(self.send(ctypes.c_void_p, moved, b"path")) if moved.value else None
            return where or path, None
        finally:
            self.objc.objc_autoreleasePoolPop(pool)

    def trash_folder(self, path: str) -> tuple[str | None, str | None]:
        pool = self.objc.objc_autoreleasePoolPush()
        try:
            error = ctypes.c_void_p()
            found = self.send(
                ctypes.c_void_p,
                self._manager(),
                b"URLForDirectory:inDomain:appropriateForURL:create:error:",
                (ctypes.c_ulong, NS_TRASH_DIRECTORY),
                (ctypes.c_ulong, NS_USER_DOMAIN_MASK),
                (ctypes.c_void_p, self._url(path)),
                (ctypes.c_bool, False),  # a probe: create:NO
                (ctypes.POINTER(ctypes.c_void_p), ctypes.byref(error)),
            )
            if not found:
                return None, self._error(error)
            return self._text(self.send(ctypes.c_void_p, found, b"path")), None
        finally:
            self.objc.objc_autoreleasePoolPop(pool)
