"""A fake engine worker for the page flash tests: it plays back the engine's ``device`` and ``flash`` answers
(``engine/src/device/chromatic.js``) with no device, no vendor CLI and no USB."""

from __future__ import annotations

import threading
from datetime import datetime, UTC

from backend.library.device_records import operation_id

DEVICE = {"player": 1, "location": {"bus_id": "1", "port_chain": [2, 3]}}


def now_iso(offset: float = 0.0) -> str:
    moment = datetime.fromtimestamp(datetime.now(UTC).timestamp() + offset, UTC)
    return moment.isoformat(timespec="milliseconds").replace("+00:00", "Z")


class FakeDevice:
    """``devices``: the rows a scan finds. ``flash_states``: what ``operation_status`` of the flash answers, one per
    read (the last repeats). ``admission``: the ``flash`` call's own answer, built from the request by default."""

    def __init__(self, devices=(DEVICE,), flash_states=("running", "succeeded")):
        self.devices = [dict(device) for device in devices]
        self.flash_states = list(flash_states)
        self.admission = None
        self.calls: list[tuple[str, dict]] = []
        self.flash_request: dict | None = None
        self.unknown_requests: set[str] = set()
        self.living = True
        self.closed = False
        self.pid = 4242
        self.lock = threading.Lock()

    def alive(self) -> bool:
        return self.living

    def close(self, grace: float = 8.0):
        self.closed, self.living = True, False

    def call_tool(self, tool, arguments, timeout=None):
        with self.lock:
            self.calls.append((tool, dict(arguments)))
            if tool == "flash":
                self.flash_request = dict(arguments)
                answer = self.admission or {
                    "operationId": operation_id(arguments["requestId"]),
                    "requestId": arguments["requestId"],
                    "command": "flash",
                    "state": "running",
                    "stage": "preparing",
                    "createdAt": now_iso(),
                }
                return {"structuredContent": dict(answer), "isError": answer.get("state") != "running"}
            command = arguments.get("command")
            if command == "list_devices":
                return {
                    "structuredContent": {
                        "state": "running",
                        "requestId": arguments["requestId"],
                        "command": "list_devices",
                    }
                }
            request = arguments.get("requestId", "")
            if request.startswith("hermretro-page-scan-"):
                rows = [{**row, "deviceToken": f"token-{number}"} for number, row in enumerate(self.devices, 1)]
                result = {"devices": rows, "conflicts": [], "unmatched": [], "diagnostics": []}
                return {"structuredContent": {"state": "succeeded", "requestId": request, "result": result}}
            if (
                request in self.unknown_requests
                or self.flash_request is None
                or request != self.flash_request["requestId"]
            ):
                error = {"code": "CHROMATIC_OPERATION_UNKNOWN", "message": "No retained operation matches."}
                return {"structuredContent": {"error": error}, "isError": True}
            state = self.flash_states.pop(0) if len(self.flash_states) > 1 else self.flash_states[0]
            return {"structuredContent": self.snapshot(state)}

    def snapshot(self, state: str) -> dict:
        request = self.flash_request
        found = {
            "operationId": operation_id(request["requestId"]),
            "requestId": request["requestId"],
            "command": "flash",
            "state": state,
            "stage": "write" if state == "running" else "finished",
        }
        if state == "succeeded":
            found["finishedAt"] = now_iso()
            found["result"] = {
                "rom": {"sha256": request["expectedSha256"], "sizeBytes": request["expectedSizeBytes"], "valid": True},
                "selectedDevice": DEVICE,
            }
        if state == "failed":
            found["finishedAt"] = now_iso()
            found["error"] = {"code": "CHROMATIC_VENDOR_ERROR", "message": "device.program_failed"}
        return found
