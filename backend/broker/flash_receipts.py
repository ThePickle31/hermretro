"""The device reads of the Games page's Install on Chromatic (a scan, an operation's status), the flash receipts
(what this computer last put on a Chromatic for each game) and Check, for the Broker: the records
``library.device_records`` keeps, written from here (Delete only empties them of a deleted game). Stdlib only and no
Hermes imports.

- A chat's ``flash`` of the game it has open (its ``romPath`` is that game's ROM) is bound to that game, by the same
  fresh-admission rule as the page's own (``device_records.bind``); any other chat flash is not attributed.
- Every ``device operation_status`` answer, the page's poller's, a chat's, Check's or the Install dialog's own read of
  each pending receipt, settles the receipt it names.
- **Check** asks a fresh worker ``operation_status`` of an ``unknown`` page flash by its request id: only a terminal
  answer settles it, and only while the game's record is still that request's. A status read never proves a refusal.
"""

from __future__ import annotations

import os
import secrets
import time
from pathlib import Path

from .. import library
from .engine import EngineError
from .lane import Denied

NO_DEVICE = "No Chromatic was found. Connect it, turn it on, and try again."
SCAN_SECONDS = 60.0  # one scan for devices, at most
WORKER = "chromatic-page-device"  # the page flash's throwaway worker, and Check's
TERMINAL = ("succeeded", "failed")


def structured_of(result: dict) -> dict:
    found = result.get("structuredContent") if isinstance(result, dict) else None
    return found if isinstance(found, dict) else {}


def device_error(structured: dict, fallback: str) -> tuple[str, str]:
    error = structured.get("error") if isinstance(structured.get("error"), dict) else {}
    return str(error.get("code") or "DEVICE_ERROR"), str(error.get("message") or fallback)


def location(place) -> str | None:
    """Where a device is plugged in (``bus-port.port``), as the page shows it."""
    if not isinstance(place, dict):
        return None
    chain = ".".join(str(port) for port in place.get("port_chain") or [])
    return f"{place.get('bus_id')}-{chain}" if chain else str(place.get("bus_id") or "") or None


class FlashReceiptsMixin:
    """The Broker's device reads and flash receipts for the page flash (``page_flash.py``)."""

    def _device(self, engine, arguments: dict) -> dict:
        try:
            result = engine.call_tool("device", arguments, timeout=30)
        except EngineError as error:
            raise Denied("DEVICE_ERROR", f"The game tools did not answer ({error}).") from error
        structured = structured_of(result)
        if result.get("isError") and structured.get("state") is None:
            raise Denied(*device_error(structured, "The Chromatic could not be read."))
        return structured

    def _scan(self, engine) -> dict:
        request_id = f"hermretro-page-scan-{secrets.token_hex(8)}"
        snapshot = self._device(engine, {"command": "list_devices", "requestId": request_id})
        deadline = time.monotonic() + SCAN_SECONDS
        while snapshot.get("state") == "running" and time.monotonic() < deadline:
            time.sleep(0.25)
            snapshot = self._device(engine, {"command": "operation_status", "requestId": request_id})
        if snapshot.get("state") != "succeeded":
            code, message = device_error(snapshot, NO_DEVICE)
            raise Denied("NO_DEVICE" if snapshot.get("state") == "running" else code, message)
        result = snapshot.get("result")
        return result if isinstance(result, dict) else {}

    def _status(self) -> dict:
        with self.page_lock:
            session = self.page_session
            shown = {"game": session["game"], "state": session["state"]} if session else None
        return {"ok": True, "session": shown, "records": library.device_records.page_records(self.device_dir)}

    def _check(self, request: dict) -> dict:
        """Ask a fresh worker how the ``unknown`` flash of the game ``identity`` ended; only a terminal answer
        settles it."""
        identity = request.get("identity")
        record = library.device_records.page_record(self.device_dir, identity if isinstance(identity, str) else None)
        if record is None or record.get("outcome") != "unknown":
            return {"ok": True, "record": record}
        try:
            engine = self.new_engine(WORKER)
        except (Denied, EngineError):  # no worker: the outcome stays unknown, and Check stays offered
            return {"ok": True, "record": record}
        try:
            snapshot = self._device(engine, {"command": "operation_status", "requestId": record["requestId"]})
        except Denied:
            snapshot = {}
        finally:
            engine.close()
        if snapshot.get("state") in TERMINAL and snapshot.get("operationId") == library.device_records.operation_id(
            record["requestId"]
        ):
            ended = {**record, "outcome": snapshot["state"], "t": time.time()}
            if not self._write_record(identity, ended, replacing=record["requestId"]):  # deleted or replaced meanwhile
                return {"ok": True, "record": library.device_records.page_record(self.device_dir, identity)}
            record = ended
            library.device_records.settle(self.device_dir, snapshot, self._known)
        return {"ok": True, "record": record}

    def _known(self, identity: str) -> bool:
        """Whether a game of the library has the identity ``identity``."""
        for entry in self.games.load()["games"].values():
            if not isinstance(entry, dict):
                continue
            recorded = entry.get("identity")
            root = entry.get("projectRoot")
            if recorded == identity or (
                recorded is None and isinstance(root, str) and library.game_identity(Path(root)) == identity
            ):
                return True
        return False

    def _write_record(self, identity: str, record: dict, *, replacing: str | None = None) -> bool:
        """Keep ``record`` as the game's page flash (``device_records.write_page``); False when it was not written."""
        try:
            return library.device_records.write_page(
                self.device_dir, identity, dict(record), self._known, replacing=replacing
            )
        except OSError as error:
            self.trace(event="page_flash_record_failed", error=str(error)[:200])
            return False

    def _settle_pending(self, engine) -> None:
        """Ask the status of every pending flash receipt (a chat's flash nobody followed)."""
        for request_id in library.device_records.pending(self.device_dir):
            try:
                snapshot = self._device(engine, {"command": "operation_status", "requestId": request_id})
            except Denied:
                continue
            library.device_records.settle(self.device_dir, snapshot, self._known)

    def note_device_call(self, lane, tool: str, arguments: dict, result: dict, dispatched: float) -> None:
        """A chat's own ``flash`` and ``device operation_status`` keep the receipts: a flash of the game the chat has
        open is bound to that game, and any terminal status settles its pending receipt."""
        structured = structured_of(result)
        try:
            if tool == "device" and arguments.get("command") == "operation_status":
                library.device_records.settle(self.device_dir, structured, self._known)
            elif tool == "flash" and structured.get("state") == "running":
                facts = self._chat_flash_facts(lane, arguments)
                if facts is not None:
                    library.device_records.bind(
                        self.device_dir, arguments.get("requestId"), facts, structured, dispatched
                    )
        except OSError as error:
            self.trace(event="flash_receipt_failed", error=str(error)[:200])

    def _chat_flash_facts(self, lane, arguments: dict) -> dict | None:
        """The game a chat's flash writes, when its ``romPath`` is the ROM of the game it has open; else None."""
        root = lane.selected_root or lane.rom_workspace
        rom = arguments.get("romPath")
        if not isinstance(root, str) or not isinstance(rom, str) or not isinstance(arguments.get("requestId"), str):
            return None
        if os.path.realpath(Path(root, rom)) not in {os.path.realpath(Path(root, name)) for name in library.GAME_ROMS}:
            return None
        identity = library.game_identity(Path(root))
        if identity is None:
            return None
        record = library.install_record(Path(root)) or {}
        return {
            "identity": identity,
            "gameVersion": library.game_version(Path(root)),
            "commit": record.get("commit"),
            "title": Path(root).name,
            "via": "chat",
            "romSha256": arguments.get("expectedSha256"),
            "sizeBytes": arguments.get("expectedSizeBytes"),
        }
