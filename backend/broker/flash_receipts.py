"""The page flash's device reads, the flash receipts and Check.

A chat's ``flash`` is bound to a game only when its ``romPath`` is the ROM of the game the chat has open. A terminal
``device operation_status`` answer settles the pending receipt it names. Check settles an ``unknown`` page flash only
on a terminal answer, and only while the game's record is still that request's: a status read never proves a refusal.
"""

from __future__ import annotations

import os
import secrets
import time
from pathlib import Path

from .. import catalog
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


class FlashReceipts:
    """Device scanning, flash receipt bookkeeping, and unknown-outcome verification for the Broker."""

    def __init__(self, page):
        self.page = page
        self.broker = page.broker

    def device(self, engine, arguments: dict) -> dict:
        try:
            result = engine.call_tool("device", arguments, timeout=30)
        except EngineError as error:
            raise Denied("DEVICE_ERROR", f"The game tools did not answer ({error}).") from error
        structured = structured_of(result)
        if result.get("isError") and structured.get("state") is None:
            raise Denied(*device_error(structured, "The Chromatic could not be read."))
        return structured

    def scan(self, engine) -> dict:
        request_id = f"hermretro-page-scan-{secrets.token_hex(8)}"
        snapshot = self.device(engine, {"command": "list_devices", "requestId": request_id})
        deadline = time.monotonic() + SCAN_SECONDS
        while snapshot.get("state") == "running" and time.monotonic() < deadline:
            time.sleep(0.25)
            snapshot = self.device(engine, {"command": "operation_status", "requestId": request_id})
        if snapshot.get("state") != "succeeded":
            code, message = device_error(snapshot, NO_DEVICE)
            raise Denied("NO_DEVICE" if snapshot.get("state") == "running" else code, message)
        result = snapshot.get("result")
        return result if isinstance(result, dict) else {}

    def status(self) -> dict:
        with self.page.lock:
            session = self.page.session
            shown = {"game": session["game"], "state": session["state"]} if session else None
        return {
            "ok": True,
            "session": shown,
            "records": catalog.device_records.page_records(self.page.device_dir),
        }

    def check(self, request: dict) -> dict:
        broker = self.broker
        identity = request.get("identity")
        record = catalog.device_records.page_record(
            self.page.device_dir, identity if isinstance(identity, str) else None
        )
        if record is None or record.get("outcome") != "unknown":
            return {"ok": True, "record": record}
        try:
            engine = broker.lanes.new_engine(WORKER)
        except (Denied, EngineError):  # no worker: the outcome stays unknown, and Check stays offered
            return {"ok": True, "record": record}
        try:
            snapshot = self.device(engine, {"command": "operation_status", "requestId": record["requestId"]})
        except Denied:
            snapshot = {}
        finally:
            engine.close()
        if snapshot.get("state") in TERMINAL and snapshot.get("operationId") == catalog.device_records.operation_id(
            record["requestId"]
        ):
            ended = {**record, "outcome": snapshot["state"], "t": time.time()}
            if not self.write_record(identity, ended, replacing=record["requestId"]):  # deleted or replaced meanwhile
                return {
                    "ok": True,
                    "record": catalog.device_records.page_record(self.page.device_dir, identity),
                }
            record = ended
            catalog.device_records.settle(self.page.device_dir, snapshot, self.known)
        return {"ok": True, "record": record}

    def known(self, identity: str) -> bool:
        for entry in self.broker.games.load()["games"].values():
            if not isinstance(entry, dict):
                continue
            recorded = entry.get("identity")
            root = entry.get("projectRoot")
            if recorded == identity or (
                recorded is None and isinstance(root, str) and catalog.layout.game_identity(Path(root)) == identity
            ):
                return True
        return False

    def write_record(self, identity: str, record: dict, *, replacing: str | None = None) -> bool:
        try:
            return catalog.device_records.write_page(
                self.page.device_dir, identity, dict(record), self.known, replacing=replacing
            )
        except OSError as error:
            self.broker.trace(event="page_flash_record_failed", error=str(error)[:200])
            return False

    def settle_pending(self, engine) -> None:
        """A chat's flash nobody followed."""
        for request_id in catalog.device_records.pending(self.page.device_dir):
            try:
                snapshot = self.device(engine, {"command": "operation_status", "requestId": request_id})
            except Denied:
                continue
            catalog.device_records.settle(self.page.device_dir, snapshot, self.known)

    def note_device_call(self, lane, tool: str, arguments: dict, result: dict, dispatched: float) -> None:
        broker = self.broker
        structured = structured_of(result)
        try:
            if tool == "device" and arguments.get("command") == "operation_status":
                catalog.device_records.settle(self.page.device_dir, structured, self.known)
            elif tool == "flash" and structured.get("state") == "running":
                facts = self._chat_flash_facts(lane, arguments)
                if facts is not None:
                    catalog.device_records.bind(
                        self.page.device_dir, arguments.get("requestId"), facts, structured, dispatched
                    )
        except OSError as error:
            broker.trace(event="flash_receipt_failed", error=str(error)[:200])

    def _chat_flash_facts(self, lane, arguments: dict) -> dict | None:
        root = lane.selected_root or lane.rom_workspace
        rom = arguments.get("romPath")
        if not isinstance(root, str) or not isinstance(rom, str) or not isinstance(arguments.get("requestId"), str):
            return None
        if os.path.realpath(Path(root, rom)) not in {
            os.path.realpath(Path(root, name)) for name in catalog.layout.GAME_ROMS
        }:
            return None
        identity = catalog.layout.game_identity(Path(root))
        if identity is None:
            return None
        record = catalog.release.installed(Path(root)) or {}
        return {
            "identity": identity,
            "gameVersion": catalog.layout.game_version(Path(root)),
            "commit": record.get("commit"),
            "title": Path(root).name,
            "via": "chat",
            "romSha256": arguments.get("expectedSha256"),
            "sizeBytes": arguments.get("expectedSizeBytes"),
        }
