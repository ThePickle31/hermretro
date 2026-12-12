"""The page flash's write, followed to its end. The session ends whatever a write of its record or receipt does: a full
or read-only records folder is traced, never a session left holding the device and the game."""

from __future__ import annotations

import secrets
import threading
import time

from .. import library
from .engine import EngineError
from .flash_receipts import TERMINAL, FlashReceipts, device_error, location, structured_of

POLL_EVERY = 1.0


class FlashFollower:
    """Dispatches a confirmed page flash and follows its engine operation to a terminal outcome."""

    def __init__(self, broker, receipts: FlashReceipts):
        self.broker = broker
        self.receipts = receipts

    def dispatch(self, session: dict, bound: dict) -> dict:
        broker = self.broker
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
        self.receipts.write_record(bound["identity"], record)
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
            answer = structured_of(broker.page_engine.call_tool("flash", arguments, timeout=60))
        except EngineError:
            answer = {}
        if answer.get("state") == "running":
            record.update(phase="admitted", operationId=answer.get("operationId"), stage=answer.get("stage"))
            self.receipts.write_record(bound["identity"], record)
            facts = {key: record[key] for key in ("title", "commit", "romSha256", "sizeBytes")}
            facts.update(identity=bound["identity"], gameVersion=bound["version"], via="page")
            try:
                library.device_records.bind(broker.device_dir, request_id, facts, answer, dispatched)
            except OSError as error:  # the write goes on: only its receipt is missing
                broker.trace(event="flash_receipt_failed", error=str(error)[:200])
            with broker.page_lock:
                session["state"] = "flashing"
            admitted = dict(record)
            threading.Thread(
                target=self._follow, args=(session, bound["identity"], record), name="hermretro-page-flash", daemon=True
            ).start()
            broker.trace(event="page_flash_admitted")
            return {"ok": True, "record": admitted}
        outcome = "refused" if answer.get("operationStarted") is False else "unknown"
        self._settle(session, bound["identity"], record, outcome, answer)
        code, message = device_error(answer, "The install could not be started.")
        return {"ok": False, "code": code, "error": message, "record": record}

    def _follow(self, session: dict, identity: str, record: dict) -> None:
        broker = self.broker
        engine, snapshot, outcome = broker.page_engine, {}, "unknown"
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
                    self.receipts.write_record(identity, record)
        except Exception as error:  # an unexpected answer leaves the outcome unknown, never a session open
            broker.trace(event="page_flash_follow_failed", error=f"{type(error).__name__}: {error}"[:200])
            outcome = "unknown"
        finally:
            self._settle(session, identity, record, outcome, snapshot)

    def _settle(self, session: dict, identity: str, record: dict, outcome: str, snapshot: dict) -> None:
        broker = self.broker
        try:
            record.update(phase=library.device_records.SETTLED, outcome=outcome, stage=None, t=time.time())
            if outcome == "failed":
                record["error"] = device_error(snapshot, "The install failed.")[1]
            self.receipts.write_record(identity, record)
            if snapshot:
                library.device_records.settle(broker.device_dir, snapshot, self.receipts.known)
        except OSError as error:  # the receipt is missing; the outcome is the engine's, as recorded
            broker.trace(event="flash_receipt_failed", error=str(error)[:200])
        finally:
            broker.trace(event="page_flash_settled", outcome=outcome)
            broker._end_session(session)
