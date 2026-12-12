"""The Games page's Install on Chromatic, run by the broker with no chat. Only the gateway's ``device_install`` RPC
sends it, on the user-only socket.

A session keeps ``hardware_lock`` from its scan to its end, so a chat's hardware call is ``OPERATION_IN_PROGRESS``
meanwhile, and the other way round. The confirmation is single-use, for 120 s, bound to the profile, the game as
reviewed (library id, identity, version, installed commit), its ROM's SHA-256 and size, the session and the device;
``flash`` consumes it, then reads the game again under ``table_lock``. From then until the flash ends a hold of the
game is ``GAME_BUSY``. At the end the flashing mark and the device lock are released whatever a record write does (a
reservation the engine kept still refuses the next device write, in its own journal); a worker whose exit is
unconfirmed is kept, and the broker does not stop until it is gone. A stop or retirement agreed before ``flash``
reaches the lifecycle lock refuses it.
"""

from __future__ import annotations

import os
import secrets
import threading
import time
from pathlib import Path

from .. import library
from .flash_follow import FlashFollower
from .flash_receipts import NO_DEVICE, WORKER, FlashReceipts, location
from .lane import Denied

CONFIRM_SECONDS = 120.0
SESSION_IDLE = 120.0
BUSY_STATES = ("scanning", "dispatching", "flashing")


class PageFlashCoordinator:
    """Coordinates Install on Chromatic sessions for the Games page."""

    def __init__(self, broker):
        self.broker = broker
        self.receipts = FlashReceipts(broker)
        self.follower = FlashFollower(broker, self.receipts)

    def init(self, device_dir: Path) -> None:
        broker = self.broker
        broker.device_dir = device_dir
        broker.page_lock = threading.RLock()
        broker.page_session = None
        broker.page_engine = None  # the session's worker, or one whose exit is not confirmed
        broker.flashing_roots = set()
        try:
            library.device_records.unsettled_unknown(device_dir)  # an earlier broker's flash: not ours to follow
        except OSError as error:
            broker.trace(event="page_flash_records_unreadable", error=str(error)[:200])

    def busy(self) -> bool:
        """Scanning, dispatching or flashing, or a worker whose exit is not confirmed: the broker does not stop."""
        broker = self.broker
        with broker.page_lock:
            if broker.page_session is not None and broker.page_session["state"] in BUSY_STATES:
                return True
            engine = broker.page_engine
        return engine is not None and broker.page_session is None and _still_running(engine)

    def flashing(self, root: str) -> bool:
        """Whether the page flashes the game ``root`` now (a hold of it is ``GAME_BUSY``; under ``table_lock``)."""
        return root in self.broker.flashing_roots

    def housekeeping(self) -> None:
        broker = self.broker
        with broker.page_lock:
            session = broker.page_session
            idle = session is not None and session["state"] not in BUSY_STATES
            expired = idle and time.monotonic() - session["last"] >= SESSION_IDLE
        if expired:
            broker._end_session(session)
        elif session is None and broker.page_engine is not None and not _still_running(broker.page_engine):
            broker.page_engine = None

    def close_worker(self) -> None:
        broker = self.broker
        engine = broker.page_engine
        if engine is not None:
            try:
                engine.close()
            except Exception as error:  # recorded; a stopping broker closes everything it can
                broker.trace(event="page_worker_close_failed", error=f"{type(error).__name__}: {error}"[:200])

    def handle(self, request: dict) -> dict:
        broker = self.broker
        action = request.get("action")
        if action == "status":
            return self.receipts.status()
        if action == "cancel":
            return self._cancel(request)
        if broker.retiring or broker.stopping.is_set():
            raise Denied("RESTARTING", "hermretro's game tools are restarting. Try again in a moment.")
        if action == "devices":
            return self._devices(request)
        if action == "confirm":
            return self._confirm(request)
        if action == "flash":
            return self.flash(request)
        if action == "check":
            return self.receipts.check(request)
        raise Denied("INVALID_ARGUMENTS", "page_flash takes devices, confirm, flash, status, cancel or check.")

    def _devices(self, request: dict) -> dict:
        broker = self.broker
        if not request.get("hardware_enabled"):
            raise Denied("HARDWARE_DISABLED", "Chromatic hardware is turned off in hermretro's settings.")
        root, game, profile = request.get("root"), request.get("game"), request.get("profile")
        if not (isinstance(root, str) and os.path.isabs(root) and library.valid_id(game) and isinstance(profile, str)):
            raise Denied("INVALID_ARGUMENTS", "devices takes the game's library id, its folder and the profile.")
        with broker.page_lock:
            old = broker.page_session
            if old is not None and old["state"] in BUSY_STATES:
                raise Denied("OPERATION_IN_PROGRESS", "Another Install on Chromatic is running. Wait for it to end.")
        if old is not None:
            broker._end_session(old)  # a dialog left open: this one takes its place
        with broker.page_lock:
            if broker.page_session is not None or not broker.hardware_lock.acquire(blocking=False):
                raise Denied(
                    "OPERATION_IN_PROGRESS",
                    "Another hardware operation is running on this computer. Wait for it to end.",
                )
            session = broker.page_session = {
                "id": secrets.token_urlsafe(16),
                "profile": profile,
                "game": game,
                "root": os.path.realpath(root),
                "state": "scanning",
                "cancelled": False,
                "choices": {},
                "confirm": None,
                "last": time.monotonic(),
            }
        try:
            engine = broker.new_engine(WORKER, workspace=session["root"])
            with broker.page_lock:
                broker.page_engine = engine
            scan = self.receipts.scan(engine)
        except Exception:
            broker._end_session(session)
            raise
        with broker.page_lock:
            if session["cancelled"] or broker.page_session is not session:
                cancelled = True
            else:
                cancelled = False
                devices = [row for row in scan.get("devices") or [] if isinstance(row, dict) and row.get("deviceToken")]
                session["choices"] = {str(number): row for number, row in enumerate(devices, 1)}
                session["state"], session["last"] = "choosing", time.monotonic()
        if cancelled:
            broker._end_session(session)
            raise Denied("CANCELLED", "The install was cancelled.")
        shown = {
            "session": session["id"],
            "devices": [
                {"choice": choice, "player": row.get("player"), "location": location(row.get("location"))}
                for choice, row in session["choices"].items()
            ],
            "conflicts": scan.get("conflicts") or [],
            "unmatched": scan.get("unmatched") or [],
            "diagnostics": scan.get("diagnostics") or [],
        }
        if not shown["devices"]:
            broker._end_session(session)
            return {
                "ok": False,
                "code": "NO_DEVICE",
                "error": NO_DEVICE,
                **{k: shown[k] for k in ("conflicts", "unmatched", "diagnostics")},
            }
        return {"ok": True, **shown}

    def _session(self, request: dict) -> dict:
        """Under ``page_lock``."""
        session = self.broker.page_session
        if (
            session is None
            or not isinstance(request.get("session"), str)
            or not secrets.compare_digest(request["session"], session["id"])
            or request.get("profile") != session["profile"]
        ):
            raise Denied("CONFIRM_INVALID", "This install is no longer open. Start it again.")
        return session

    def _game_now(self, game: str) -> tuple[str, dict]:
        """The library game ``game``'s folder and its ROM as Install on Chromatic would flash it now."""
        entry = self.broker.games.get(game)
        root = entry.get("projectRoot") if entry else None
        if not isinstance(root, str) or not os.path.isdir(root):
            raise Denied("NO_GAME", "This game is not in the library any more.")
        found = library.flash_rules.checked(Path(root), entry.get("lastBuild"))
        if not found["ok"]:
            raise Denied(found["code"], found["error"])
        return os.path.realpath(root), found

    def _confirm(self, request: dict) -> dict:
        broker = self.broker
        with broker.page_lock:
            session = self._session(request)
            if session["state"] != "choosing":
                raise Denied("CONFIRM_INVALID", "This install is no longer open. Start it again.")
            row = session["choices"].get(str(request.get("choice")))
            if row is None:
                raise Denied("INVALID_ARGUMENTS", "Choose one of the devices found.")
            engine = broker.page_engine
        self.receipts.settle_pending(engine)  # a chat's flash nobody followed is settled before its receipt is read
        root, found = self._game_now(session["game"])
        if root != session["root"]:
            raise Denied("CONFIRM_STALE", "This game changed since you chose it. Start again.")
        entry = broker.games.get(session["game"]) or {}
        with broker.page_lock:
            token = secrets.token_urlsafe(32)
            session["confirm"] = {
                "token": token,
                "expires": time.monotonic() + CONFIRM_SECONDS,
                "row": row,
                "title": entry.get("title"),
                **found,
            }
            session["last"] = time.monotonic()
        device = {"player": row.get("player"), "location": location(row.get("location"))}
        return {
            "ok": True,
            "confirm": token,
            "title": entry.get("title"),
            "version": found["version"],
            "device": device,
            "sizeBytes": found["sizeBytes"],
            "sha256": found["sha256"],
            "lastFlashed": library.device_records.last_flashed(broker.device_dir, found["identity"]),
        }

    def flash(self, request: dict) -> dict:
        broker = self.broker
        if not request.get("hardware_enabled"):
            raise Denied("HARDWARE_DISABLED", "Chromatic hardware is turned off in hermretro's settings.")
        with broker.page_lock:
            session = self._session(request)
            bound, token = session.get("confirm"), request.get("confirm")
            if (
                session["state"] != "choosing"
                or bound is None
                or not isinstance(token, str)
                or not secrets.compare_digest(token, bound["token"])
                or bound["expires"] <= time.monotonic()
            ):
                raise Denied("CONFIRM_INVALID", "This confirmation is no longer valid. Start the install again.")
            session["confirm"], session["state"] = None, "dispatching"  # used once; from here cancel is refused
        try:
            with broker.table_lock:  # the broker's life is decided under it: a stop agreed before this one sees it
                if broker.retiring or broker.stopping.is_set():
                    raise Denied("RESTARTING", "hermretro's game tools are restarting. Try again in a moment.")
                if session["root"] in broker._live_holds():
                    raise Denied("GAME_BUSY", "This game is being changed. Try again when that has finished.")
                root, now = self._game_now(session["game"])
                if root != session["root"] or any(now[key] != bound[key] for key in ("identity", "version", "commit")):
                    raise Denied("CONFIRM_STALE", "This game changed since you confirmed. Start the install again.")
                if (now["sha256"], now["sizeBytes"]) != (bound["sha256"], bound["sizeBytes"]):
                    raise Denied("ROM_CHANGED", "This game's ROM changed since you confirmed. Start the install again.")
                broker.flashing_roots.add(root)
        except Exception:  # a refusal, or the library or the ROM unreadable: nothing was written
            broker._end_session(session)
            raise
        return self.follower.dispatch(session, bound)

    def end_session(self, session: dict) -> None:
        """Release what the session holds: the game's flashing mark, the device lock, its worker."""
        broker = self.broker
        with broker.page_lock:
            if broker.page_session is not session:
                return
            broker.page_session = None
            engine = broker.page_engine
        with broker.table_lock:
            broker.flashing_roots.discard(session["root"])
        broker.hardware_lock.release()
        if engine is not None:
            try:
                engine.close()
            except Exception as error:  # recorded; the worker is kept below if it lives on
                broker.trace(event="page_worker_close_failed", error=f"{type(error).__name__}: {error}"[:200])
            if not _still_running(engine):
                with broker.page_lock:
                    if broker.page_engine is engine:
                        broker.page_engine = None
        broker.last_activity = time.monotonic()

    def _cancel(self, request: dict) -> dict:
        broker = self.broker
        with broker.page_lock:
            session = broker.page_session
            if session is None or request.get("session") != session["id"]:
                return {"ok": True, "cancelled": False}
            if session["state"] in ("dispatching", "flashing"):
                raise Denied("FLASH_RUNNING", "The install is writing the cartridge and cannot be stopped.")
            session["confirm"] = None
            if session["state"] == "scanning":  # the scan ends first; its answer ends the session
                session["cancelled"] = True
                return {"ok": True, "cancelled": True}
        broker._end_session(session)
        return {"ok": True, "cancelled": True}


def _still_running(engine) -> bool:
    if engine.alive():
        return True
    group = getattr(engine, "_group_exists", None)
    try:
        return bool(group()) if callable(group) and getattr(engine, "_proc", None) is not None else False
    except OSError:
        return True
