"""The Games page's Install on Chromatic, run by the broker with no chat: control op ``page_flash {action}``, modelled
on the page's toolchain install (``install.py``): a throwaway worker, a state the broker keeps, and a record a new
broker reads (``library.device_records``). Only the gateway's ``device_install`` RPC sends it, on the user-only socket.

    devices {profile, game, root, hardware_enabled}   a session: the device lock, a worker, one scan (60 s at most)
    confirm {session, choice, profile}                the game read again, and a single-use confirmation for it
    flash {session, confirm, profile, hardware_enabled}   the write, checked again; then followed to its end
    status {}                                         the session and every game's newest page flash
    cancel {session}                                  end a session that is not flashing (``FLASH_RUNNING`` after)
    check {identity}                                  ask the engine again how an ``unknown`` flash ended

**One device operation at a time**: a session keeps ``hardware_lock`` (a chat's hardware call is
``OPERATION_IN_PROGRESS`` meanwhile, and the other way round) from its scan to its end. **The confirmation** is
``secrets.token_urlsafe(32)``, used once, for 120 s, bound to the profile, the game as reviewed (library id, identity,
version, installed commit), its ROM's SHA-256 and size, the session and the device; ``flash`` consumes it, then reads
the game again under ``table_lock``: ``CONFIRM_STALE`` (another version or commit, a remix in its place) or
``ROM_CHANGED``, and ``GAME_BUSY`` while a change holds it. From then until the flash ends the game is flashing: a hold
of it (an update, go back, Keep both or delete) is ``GAME_BUSY``. The engine checks the bytes against the same SHA-256
and size before and after enumeration, and the vendor CLI once more.

**Its end**: the poller asks ``operation_status`` until it is terminal (``succeeded``, ``failed``) or ``unresolved``
(the engine finished its attempt but could not confirm its child closed: ``unknown``); a worker that exits first is
``unknown`` too. Then the flashing mark and the device lock are released (a reservation the engine kept still refuses
the next device write, in its own journal) and the worker is closed; one whose exit is unconfirmed is kept, and the
broker does not stop until it is gone (``page_flash_busy``). A session not flashing ends 120 s after its last step.
"""

from __future__ import annotations

import os
import secrets
import threading
import time
from pathlib import Path

from .. import library
from .engine import EngineError
from .flash_receipts import NO_DEVICE, TERMINAL, WORKER, FlashReceiptsMixin, device_error, location, structured_of
from .lane import Denied

CONFIRM_SECONDS = 120.0
SESSION_IDLE = 120.0
POLL_EVERY = 1.0
BUSY_STATES = ("scanning", "dispatching", "flashing")


class PageFlashMixin(FlashReceiptsMixin):
    """The Broker's Install on Chromatic for the Games page (its ``page_session``, ``page_engine``,
    ``flashing_roots``)."""

    def page_flash_init(self, device_dir: Path) -> None:
        self.device_dir = device_dir
        self.page_lock = threading.RLock()
        self.page_session: dict | None = None
        self.page_engine = None  # the session's worker, or one whose exit is not confirmed
        self.flashing_roots: set[str] = set()
        try:
            library.device_records.unsettled_unknown(device_dir)  # an earlier broker's flash: not ours to follow
        except OSError as error:
            self.trace(event="page_flash_records_unreadable", error=str(error)[:200])

    # -- what the rest of the broker asks ---------------------------------------------------------------

    def page_flash_busy(self) -> bool:
        """Scanning, dispatching or flashing, or a worker whose exit is not confirmed: the broker does not stop."""
        with self.page_lock:
            if self.page_session is not None and self.page_session["state"] in BUSY_STATES:
                return True
            engine = self.page_engine
        return engine is not None and self.page_session is None and _still_running(engine)

    def flashing(self, root: str) -> bool:
        """Whether the page flashes the game ``root`` now (a hold of it is ``GAME_BUSY``; under ``table_lock``)."""
        return root in self.flashing_roots

    def page_housekeeping(self) -> None:
        """End a session not flashing 120 s after its last step; let go of a left worker once it is gone."""
        with self.page_lock:
            session = self.page_session
            idle = session is not None and session["state"] not in BUSY_STATES
            expired = idle and time.monotonic() - session["last"] >= SESSION_IDLE
        if expired:
            self._end_session(session)
        elif session is None and self.page_engine is not None and not _still_running(self.page_engine):
            self.page_engine = None

    def close_page_worker(self) -> None:
        """The stopping broker's last try at the page's worker."""
        engine = self.page_engine
        if engine is not None:
            try:
                engine.close()
            except Exception as error:  # noqa: BLE001 - recorded; a stopping broker closes everything it can
                self.trace(event="page_worker_close_failed", error=f"{type(error).__name__}: {error}"[:200])

    # -- the control op ------------------------------------------------------------------------------

    def page_flash(self, request: dict) -> dict:
        action = request.get("action")
        if action == "status":
            return self._status()
        if action == "cancel":
            return self._cancel(request)
        if self.retiring or self.stopping.is_set():
            raise Denied("RESTARTING", "hermretro's game tools are restarting. Try again in a moment.")
        if action == "devices":
            return self._devices(request)
        if action == "confirm":
            return self._confirm(request)
        if action == "flash":
            return self._flash(request)
        if action == "check":
            return self._check(request)
        raise Denied("INVALID_ARGUMENTS", "page_flash takes devices, confirm, flash, status, cancel or check.")

    def _devices(self, request: dict) -> dict:
        if not request.get("hardware_enabled"):
            raise Denied("HARDWARE_DISABLED", "Chromatic hardware is turned off in hermretro's settings.")
        root, game, profile = request.get("root"), request.get("game"), request.get("profile")
        if not (isinstance(root, str) and os.path.isabs(root) and library.valid_id(game) and isinstance(profile, str)):
            raise Denied("INVALID_ARGUMENTS", "devices takes the game's library id, its folder and the profile.")
        with self.page_lock:
            old = self.page_session
            if old is not None and old["state"] in BUSY_STATES:
                raise Denied("OPERATION_IN_PROGRESS", "Another Install on Chromatic is running. Wait for it to end.")
        if old is not None:
            self._end_session(old)  # a dialog left open: this one takes its place
        with self.page_lock:
            if self.page_session is not None or not self.hardware_lock.acquire(blocking=False):
                raise Denied(
                    "OPERATION_IN_PROGRESS",
                    "Another hardware operation is running on this computer. Wait for it to end.",
                )
            session = self.page_session = {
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
            engine = self.new_engine(WORKER, workspace=session["root"])
            with self.page_lock:
                self.page_engine = engine
            scan = self._scan(engine)
        except Exception:
            self._end_session(session)
            raise
        with self.page_lock:
            if session["cancelled"] or self.page_session is not session:
                cancelled = True
            else:
                cancelled = False
                devices = [row for row in scan.get("devices") or [] if isinstance(row, dict) and row.get("deviceToken")]
                session["choices"] = {str(number): row for number, row in enumerate(devices, 1)}
                session["state"], session["last"] = "choosing", time.monotonic()
        if cancelled:
            self._end_session(session)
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
            self._end_session(session)
            return {
                "ok": False,
                "code": "NO_DEVICE",
                "error": NO_DEVICE,
                **{k: shown[k] for k in ("conflicts", "unmatched", "diagnostics")},
            }
        return {"ok": True, **shown}

    def _session(self, request: dict) -> dict:
        """The session ``request`` names, in its profile (under ``page_lock``)."""
        session = self.page_session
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
        entry = self.games.get(game)
        root = entry.get("projectRoot") if entry else None
        if not isinstance(root, str) or not os.path.isdir(root):
            raise Denied("NO_GAME", "This game is not in the library any more.")
        found = library.flash_rules.checked(Path(root), entry.get("lastBuild"))
        if not found["ok"]:
            raise Denied(found["code"], found["error"])
        return os.path.realpath(root), found

    def _confirm(self, request: dict) -> dict:
        with self.page_lock:
            session = self._session(request)
            if session["state"] != "choosing":
                raise Denied("CONFIRM_INVALID", "This install is no longer open. Start it again.")
            row = session["choices"].get(str(request.get("choice")))
            if row is None:
                raise Denied("INVALID_ARGUMENTS", "Choose one of the devices found.")
            engine = self.page_engine
        self._settle_pending(engine)  # a chat's flash nobody followed is settled before its receipt is read
        root, found = self._game_now(session["game"])
        if root != session["root"]:
            raise Denied("CONFIRM_STALE", "This game changed since you chose it. Start again.")
        entry = self.games.get(session["game"]) or {}
        with self.page_lock:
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
            "lastFlashed": library.device_records.last_flashed(self.device_dir, found["identity"]),
        }

    def _flash(self, request: dict) -> dict:
        if not request.get("hardware_enabled"):
            raise Denied("HARDWARE_DISABLED", "Chromatic hardware is turned off in hermretro's settings.")
        with self.page_lock:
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
            with self.table_lock:
                if session["root"] in self._live_holds():
                    raise Denied("GAME_BUSY", "This game is being changed. Try again when that has finished.")
                root, now = self._game_now(session["game"])
                if root != session["root"] or any(now[key] != bound[key] for key in ("identity", "version", "commit")):
                    raise Denied("CONFIRM_STALE", "This game changed since you confirmed. Start the install again.")
                if (now["sha256"], now["sizeBytes"]) != (bound["sha256"], bound["sizeBytes"]):
                    raise Denied("ROM_CHANGED", "This game's ROM changed since you confirmed. Start the install again.")
                self.flashing_roots.add(root)
        except Denied:
            self._end_session(session)
            raise
        return self._dispatch(session, bound)

    def _dispatch(self, session: dict, bound: dict) -> dict:
        request_id = f"hermretro-page-{secrets.token_hex(12)}"
        row = bound["row"]
        record = {
            "requestId": request_id,
            "operationId": None,
            "profile": session["profile"],
            "game": session["game"],
            "title": bound["title"],
            "version": bound["version"],
            "commit": bound["commit"],
            "romSha256": bound["sha256"],
            "sizeBytes": bound["sizeBytes"],
            "device": {"player": row.get("player"), "location": location(row.get("location"))},
            "phase": "dispatching",
            "outcome": None,
            "stage": None,
            "t": time.time(),
        }
        self._write_record(bound["identity"], record)
        dispatched = time.time()
        arguments = {
            "deviceToken": row["deviceToken"],
            "romPath": bound["relative"],
            "expectedSha256": bound["sha256"],
            "expectedSizeBytes": bound["sizeBytes"],
            "requestId": request_id,
            "confirm": True,
        }
        try:
            answer = structured_of(self.page_engine.call_tool("flash", arguments, timeout=60))
        except EngineError:
            answer = {}
        if answer.get("state") == "running":
            record.update(phase="admitted", operationId=answer.get("operationId"), stage=answer.get("stage"))
            self._write_record(bound["identity"], record)
            facts = {key: record[key] for key in ("title", "commit", "romSha256", "sizeBytes")}
            facts.update(identity=bound["identity"], gameVersion=bound["version"], via="page")
            try:
                library.device_records.bind(self.device_dir, request_id, facts, answer, dispatched)
            except OSError as error:  # the write goes on: only its receipt is missing
                self.trace(event="flash_receipt_failed", error=str(error)[:200])
            with self.page_lock:
                session["state"] = "flashing"
            threading.Thread(
                target=self._follow, args=(session, bound["identity"], record), name="hermretro-page-flash", daemon=True
            ).start()
            self.trace(event="page_flash_admitted")
            return {"ok": True, "record": record}
        outcome = "refused" if answer.get("operationStarted") is False else "unknown"
        self._settle(session, bound["identity"], record, outcome, answer)
        code, message = device_error(answer, "The install could not be started.")
        return {"ok": False, "code": code, "error": message, "record": record}

    def _follow(self, session: dict, identity: str, record: dict) -> None:
        """Poll the flash until it ends, then settle it and end the session, whatever happens meanwhile."""
        engine, snapshot, outcome = self.page_engine, {}, "unknown"
        try:
            while engine is not None and engine.alive():
                time.sleep(POLL_EVERY)
                try:
                    snapshot = structured_of(
                        engine.call_tool(
                            "device", {"command": "operation_status", "requestId": record["requestId"]}, timeout=30
                        )
                    )
                except EngineError:
                    continue
                state = snapshot.get("state")
                if state in TERMINAL or state == "unresolved":
                    outcome = state if state in TERMINAL else "unknown"
                    break
                if snapshot.get("stage") != record.get("stage"):
                    record["stage"] = snapshot.get("stage")
                    self._write_record(identity, record)
        except Exception as error:  # noqa: BLE001 - an unexpected answer leaves the outcome unknown, never a session open
            self.trace(event="page_flash_follow_failed", error=f"{type(error).__name__}: {error}"[:200])
            outcome = "unknown"
        finally:
            self._settle(session, identity, record, outcome, snapshot)

    def _settle(self, session: dict, identity: str, record: dict, outcome: str, snapshot: dict) -> None:
        record.update(phase=library.device_records.SETTLED, outcome=outcome, stage=None, t=time.time())
        if outcome == "failed":
            record["error"] = device_error(snapshot, "The install failed.")[1]
        self._write_record(identity, record)
        if snapshot:
            library.device_records.settle(self.device_dir, snapshot, self._known)
        self.trace(event="page_flash_settled", outcome=outcome)
        self._end_session(session)

    def _end_session(self, session: dict) -> None:
        """Release what the session holds: the game's flashing mark, the device lock, its worker."""
        with self.page_lock:
            if self.page_session is not session:
                return
            self.page_session = None
            engine = self.page_engine
        with self.table_lock:
            self.flashing_roots.discard(session["root"])
        self.hardware_lock.release()
        if engine is not None:
            try:
                engine.close()
            except Exception as error:  # noqa: BLE001 - recorded; the worker is kept below if it lives on
                self.trace(event="page_worker_close_failed", error=f"{type(error).__name__}: {error}"[:200])
            if not _still_running(engine):
                with self.page_lock:
                    if self.page_engine is engine:
                        self.page_engine = None
        self.last_activity = time.monotonic()

    def _cancel(self, request: dict) -> dict:
        with self.page_lock:
            session = self.page_session
            if session is None or request.get("session") != session["id"]:
                return {"ok": True, "cancelled": False}
            if session["state"] in ("dispatching", "flashing"):
                raise Denied("FLASH_RUNNING", "The install is writing the cartridge and cannot be stopped.")
            session["confirm"] = None
            if session["state"] == "scanning":  # the scan ends first; its answer ends the session
                session["cancelled"] = True
                return {"ok": True, "cancelled": True}
        self._end_session(session)
        return {"ok": True, "cancelled": True}


def _still_running(engine) -> bool:
    if engine.alive():
        return True
    group = getattr(engine, "_group_exists", None)
    try:
        return bool(group()) if callable(group) and getattr(engine, "_proc", None) is not None else False
    except OSError:
        return True
