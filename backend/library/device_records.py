"""What this computer knows of the games it put on a Chromatic, in ``<hermretro home>/device/`` (``paths.device_dir``).
Written by the broker, and emptied of a game by Delete (``forget``), each under the records' lock; the Games page reads
them. Standard library only.

    page-flash.json   {<identity>: the newest page flash of that game}      ``page_record``, ``write_page``
    flashes.json      {version, pending: {<requestId>: …}, games: {<identity>: …}}   the flash receipts

**A page flash's record** (``backend/broker/page_flash.py``): ``{requestId, operationId, profile, game, title, version,
commit, romSha256, sizeBytes, device, phase, outcome, t}``; ``phase`` ``dispatching``, ``admitted`` or ``settled``;
``outcome`` ``succeeded`` and ``failed`` only from the engine's terminal status, ``refused`` only from the dispatch's own
``operationStarted: false``, ``unknown`` for everything else. A broker that starts makes a record it did not settle
``unknown`` (``unsettled_unknown``): it did not start that flash and cannot supervise it.

**A flash receipt** says what was last flashed from this computer for a game (``last_flashed``, the Install dialog's
``Last flashed from this computer: <version>``):
- ``bind`` writes a pending entry after the engine's answer to a ``flash`` call, and only for a fresh admission:
  ``running``, the ``operationId`` the engine derives from this ``requestId`` (``operation_id``), command ``flash``,
  and created no earlier than this dispatch (an exact replay answers its original, older snapshot). The ROM's SHA-256
  and size are what this dispatch sent. A ``requestId`` already pending or receipted is never bound again.
- ``settle`` turns a pending entry into the game's receipt from a terminal ``succeeded`` that names its operation,
  SHA-256 and size (the engine's own result, never the request); a terminal ``failed`` only drops it. The newer
  ``finishedAt`` wins; an identity no longer in the library (``known``) gets none.
"""

from __future__ import annotations

import fcntl
import hashlib
import json
from contextlib import contextmanager
from datetime import datetime
from pathlib import Path

from ..system.paths import write_json_atomic
from . import shelf_reads

PAGE_FILE = "page-flash.json"
RECEIPTS_FILE = "flashes.json"
MAX_PENDING = 16
SETTLED = "settled"


def operation_id(request_id: str) -> str:
    """The operation id the engine gives the request ``request_id`` (``engine/src/device/chromatic.js``:
    ``fingerprint(["chromatic-request", requestId])``, the SHA-256 of that canonical JSON)."""
    return hashlib.sha256(
        json.dumps(["chromatic-request", request_id], separators=(",", ":"), ensure_ascii=False).encode()
    ).hexdigest()


def _read(path: Path) -> dict:
    try:
        data = json.loads(shelf_reads.read_text(Path(path)))
    except (OSError, ValueError):
        return {}
    return data if isinstance(data, dict) else {}


@contextmanager
def _locked(device: Path):
    device = Path(device)
    device.mkdir(mode=0o700, parents=True, exist_ok=True)
    with open(device / "flashes.lock", "a+") as handle:
        fcntl.flock(handle, fcntl.LOCK_EX)
        try:
            yield
        finally:
            fcntl.flock(handle, fcntl.LOCK_UN)


# -- page flash records ------------------------------------------------------------------------------


def page_records(device: Path) -> dict:
    return {key: value for key, value in _read(Path(device) / PAGE_FILE).items() if isinstance(value, dict)}


def page_record(device: Path, identity: str | None) -> dict | None:
    """The newest page flash of the game ``identity``, or None."""
    return page_records(device).get(identity) if identity else None


def write_page(device: Path, identity: str, record: dict, known=None, *, replacing: str | None = None) -> bool:
    """Keep ``record`` as the game's newest page flash; a game ``known(identity)`` says left the library loses its.
    With ``replacing`` (a request id), only while the game's record is still that request's: a Check that waited on a
    worker never brings back a record Delete removed, nor overwrites a newer flash. True when it was written."""
    with _locked(device):
        records = page_records(device)
        if replacing is not None and (records.get(identity) or {}).get("requestId") != replacing:
            return False
        records[identity] = record
        if known is not None:
            records = {key: value for key, value in records.items() if key == identity or known(key)}
        write_json_atomic(Path(device) / PAGE_FILE, records)
    return True


def forget(device: Path, identity: str) -> None:
    """Delete's: every record of the game ``identity``, its page flash, its receipt and its pending receipts, so a
    game installed again with the same id starts with none."""
    if not Path(device).is_dir():
        return
    with _locked(device):
        records = page_records(device)
        if records.pop(identity, None) is not None:
            write_json_atomic(Path(device) / PAGE_FILE, records)
        data = _receipts(device)
        pending = {
            key: value
            for key, value in data["pending"].items()
            if not (isinstance(value, dict) and value.get("identity") == identity)
        }
        if data["games"].pop(identity, None) is not None or len(pending) != len(data["pending"]):
            write_json_atomic(Path(device) / RECEIPTS_FILE, {**data, "pending": pending})


def unsettled_unknown(device: Path) -> None:
    """A starting broker's look at the records: a flash an earlier broker did not settle has an unknown outcome."""
    with _locked(device):
        records = page_records(device)
        changed = {key: value for key, value in records.items() if value.get("phase") != SETTLED}
        if not changed:
            return
        for key, value in changed.items():
            records[key] = {**value, "phase": SETTLED, "outcome": "unknown"}
        write_json_atomic(Path(device) / PAGE_FILE, records)


# -- flash receipts ----------------------------------------------------------------------------------


def _receipts(device: Path) -> dict:
    data = _read(Path(device) / RECEIPTS_FILE)
    pending = data.get("pending") if isinstance(data.get("pending"), dict) else {}
    games = data.get("games") if isinstance(data.get("games"), dict) else {}
    return {"version": 1, "pending": pending, "games": games}


def _when(stamp) -> float | None:
    try:
        return datetime.fromisoformat(str(stamp).replace("Z", "+00:00")).timestamp()
    except ValueError:
        return None


def fresh_admission(request_id: str, answer: dict, dispatched_at: float) -> bool:
    """Whether ``answer`` (a ``flash`` call's structured result) admitted this request just now."""
    created = _when(answer.get("createdAt"))
    return (
        answer.get("state") == "running"
        and answer.get("command") == "flash"
        and answer.get("operationId") == operation_id(request_id)
        and created is not None
        and created >= int(dispatched_at * 1000) / 1000
    )


def bind(device: Path, request_id: str, facts: dict, answer: dict, dispatched_at: float) -> bool:
    """Write the pending receipt of ``request_id`` (``facts``: ``identity, gameVersion, commit, title, via, romSha256,
    sizeBytes``, the dispatched ROM's) when ``answer`` is its fresh admission; True when it was bound."""
    if not fresh_admission(request_id, answer, dispatched_at):
        return False
    with _locked(device):
        data = _receipts(device)
        taken = set(data["pending"]) | {receipt.get("requestId") for receipt in data["games"].values()}
        if request_id in taken:
            return False
        data["pending"][request_id] = {**facts, "operationId": answer["operationId"], "boundAt": dispatched_at}
        newest = sorted(data["pending"].items(), key=lambda item: item[1].get("boundAt") or 0)[-MAX_PENDING:]
        data["pending"] = dict(newest)
        write_json_atomic(Path(device) / RECEIPTS_FILE, data)
    return True


def pending(device: Path) -> list[str]:
    """The request ids whose flash is pending."""
    return list(_receipts(device)["pending"])


def settle(device: Path, snapshot: dict, known) -> bool:
    """Settle the pending receipt ``snapshot`` (an ``operation_status`` or ``flash`` answer) names, when it is terminal:
    a ``succeeded`` that names the pending operation, SHA-256 and size becomes the game's receipt (when it is newer and
    the game ``known(identity)`` is still in the library). True when the game's receipt changed."""
    request_id, state = snapshot.get("requestId"), snapshot.get("state")
    if not isinstance(request_id, str) or state not in ("succeeded", "failed"):
        return False
    with _locked(device):
        data = _receipts(device)
        entry = data["pending"].get(request_id)
        if entry is None or snapshot.get("operationId") != entry.get("operationId"):
            return False
        del data["pending"][request_id]
        changed = False
        rom = ((snapshot.get("result") or {}).get("rom")) or {}
        identity = entry.get("identity")
        if (
            state == "succeeded"
            and rom.get("sha256") == entry.get("romSha256")
            and rom.get("sizeBytes") == entry.get("sizeBytes")
            and isinstance(identity, str)
            and known(identity)
        ):
            finished = _when(snapshot.get("finishedAt")) or 0
            held = data["games"].get(identity)
            if held is None or finished > (_when(held.get("finishedAt")) or 0):
                device_row = (snapshot.get("result") or {}).get("selectedDevice") or {}
                data["games"][identity] = {
                    "romSha256": rom["sha256"],
                    "sizeBytes": rom["sizeBytes"],
                    "gameVersion": entry.get("gameVersion"),
                    "commit": entry.get("commit"),
                    "title": entry.get("title"),
                    "device": {"player": device_row.get("player"), "location": device_row.get("location")},
                    "via": entry.get("via"),
                    "requestId": request_id,
                    "finishedAt": snapshot.get("finishedAt"),
                }
                changed = True
        data["games"] = {key: value for key, value in data["games"].items() if known(key)}
        write_json_atomic(Path(device) / RECEIPTS_FILE, data)
    return changed


def last_flashed(device: Path, identity: str | None) -> dict | None:
    """What this computer last flashed of the game ``identity``: ``{gameVersion, romSha256, device, finishedAt}``."""
    receipt = _receipts(device)["games"].get(identity) if identity else None
    if not isinstance(receipt, dict):
        return None
    return {key: receipt.get(key) for key in ("gameVersion", "romSha256", "device", "finishedAt")}
