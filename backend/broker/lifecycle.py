"""The broker's life: what it admits, and how it stops (a plain shutdown, or retiring for a client of newer code).

One state, decided under ``broker.lanes.lock``: serving; retiring (it admits nothing new and stops once nothing it must finish
runs); stopping. A request that runs work is counted in ``running`` until its answer has been written or its client is
gone, so a stop never cuts off a reply.
"""

from __future__ import annotations

import json
import threading
import time
from pathlib import Path

from ..system import paths
from .engine import EngineError
from .lane import Denied, Lane

# The requests that run work: a tool call, the page's install start, the doctor's throwaway worker.
WORK_OPS = frozenset({"call", "install_start", "first_run_install", "first_run_doctor", "doctor", "test_build"})

# What a conversation is told on its first call to the next broker when this one retired while its worker was idle.
UPDATE_NOTICE = (
    "hermretro was updated, so this conversation's game worker was restarted: any running emulator, browser preview "
    "and held buttons were reset, and the project may need selecting again. Start what you need again."
)

# A retiring broker looks again this often at what it waits for. Engine work whose outcome is unknown, a recording a
# call started and a preview a person still records or saves in are waited for at most RETIRE_PATIENCE: a hung worker
# must not hold every chat's tools back for ever.
RETIRE_RECHECK = 2.0
RETIRE_PATIENCE = 15 * 60.0
PREVIEW_CLOSE_TIMEOUT = 45.0  # the engine gives a closing preview up to 30 s to save its recording, input and states


def combine(*texts: str | None) -> str | None:
    """Notices joined, each once."""
    kept: list[str] = []
    for text in texts:
        if text and not any(text in other for other in kept):
            kept.append(text)
    return " ".join(kept) or None


class Notices:
    """What conversations are to be told on their next call ({lane key: notice}), kept in the run folder
    (``notices.json``) across broker generations until a call's answer has carried each one."""

    LIMIT = 256  # the newest: a conversation that never calls again does not keep its notice for ever

    def __init__(self, state_dir: Path):
        self.path = Path(state_dir) / "notices.json"
        self.lock = threading.Lock()
        self.kept = self._read()

    def _read(self) -> dict[str, str]:
        try:
            notices = json.loads(self.path.read_text())
        except (OSError, ValueError):
            return {}
        if not isinstance(notices, dict):
            return {}
        return {key: text for key, text in notices.items() if isinstance(text, str)}

    def get(self, key: str) -> str | None:
        with self.lock:
            return self.kept.get(key)

    def keep(self, notices: dict[str, str]) -> None:
        """Keep these whole notices, each replacing what its conversation had."""
        with self.lock:
            for key, text in notices.items():
                self.kept.pop(key, None)
                self.kept[key] = text
            for key in list(self.kept)[: -self.LIMIT]:
                del self.kept[key]
            self._write()

    def given(self, key: str, carried: str) -> None:
        """An answer carrying ``carried`` reached the conversation: what was kept for it has been told."""
        with self.lock:
            if key in self.kept and self.kept[key] in carried:
                del self.kept[key]
                self._write()

    def _write(self) -> None:
        if self.kept:
            paths.write_json_atomic(self.path, self.kept)
        else:
            self.path.unlink(missing_ok=True)


class BrokerLifecycle:
    """Manages admission, graceful retirement, shutdown, and restart notices for the Broker."""

    def __init__(self, broker):
        self.broker = broker
        self.retiring = False
        self.retire_started = 0.0
        self.running = 0  # admitted requests whose answers have not yet been delivered
        self.settled = threading.Condition(broker.lanes.lock)
        self.stopping = threading.Event()
        self.notices = Notices(broker.state_dir)
        self.connections = 0
        self.connections_lock = threading.Lock()
        self.last_activity = time.monotonic()

    def connected(self) -> None:
        with self.connections_lock:
            self.connections += 1

    def disconnected(self) -> None:
        with self.connections_lock:
            self.connections -= 1
        self.last_activity = time.monotonic()

    def admit(self, request: dict) -> bool:
        """A retiring broker admits none: a worker it started would run the engine now on disk against the tool
        contracts this broker loaded."""
        if request.get("op") not in WORK_OPS:
            return False
        broker = self.broker
        with broker.lanes.lock:
            if self.retiring:
                raise Denied("RESTARTING", self.restart_message() + " Nothing ran; call it again in a moment.")
            if self.stopping.is_set():
                raise Denied("BROKER_STOPPING", "The background process is stopping. Try again.")
            self.running += 1
        return True

    def answered(self, response: dict, delivered: bool) -> None:
        broker = self.broker
        notice, key = response.get("notice"), (response.get("lane") or {}).get("owner_key")
        if notice and key and delivered:
            try:
                self.notices.given(key, notice)
            except OSError as error:
                broker.trace(event="notices_not_written", error=f"{type(error).__name__}: {error}"[:200])
        with broker.lanes.lock:
            if notice and key and not delivered:  # told on the conversation's next call instead
                lane = next((lane for lane in broker.lanes.by_owner.values() if lane.key == key), None)
                if lane is not None:
                    lane.pending_notice = combine(notice, lane.pending_notice)
            self.running -= 1
            self.settled.notify_all()

    def shutdown(self, force: bool) -> dict:
        """Setup's Remove downloaded tools, or another copy of the plugin. Decided under the admission lock, so nothing is
        admitted once it agreed."""
        broker = self.broker
        with broker.lanes.lock:
            busy = self.running or any(
                l.inflight or (l.engine and l.engine.alive()) for l in broker.lanes.by_owner.values()
            )
            busy = busy or bool(broker.holds.live_holds())
            if not force and (busy or broker.installer.install_busy() or broker.device_flash.busy()):
                raise Denied("BUSY", "Conversations still have live Chromatic workers.")
            self.stopping.set()
        return {"ok": True}

    def retire(self) -> dict:
        """Make way for a client of newer code: an update, reload or Repair changed the plugin under this broker.

        Idle workers do not keep it: they close with it, and each of their conversations is told on its first call to
        the next broker (UPDATE_NOTICE). Until it stops it admits nothing new, and it waits for the work it must
        finish (``retirement_waits``) on a thread of its own; the client waits for the next broker meanwhile."""
        broker = self.broker
        with broker.lanes.lock:
            if self.stopping.is_set():
                return {"ok": True}
            if not self.retiring:
                self.retiring, self.retire_started = True, time.monotonic()
                if self.retirement_waits() == (None, []):
                    self._stop_retired()
                    return {"ok": True}
                broker.trace(event="broker_retiring", running=self.running)
                threading.Thread(target=self._retire, name="hermretro-retire", daemon=True).start()
        raise Denied("RETIRING", self.restart_message())

    def retirement_waits(self) -> tuple[str | None, list[Lane]]:
        """What a retiring broker waits for (under broker.lanes.lock): its running work, the page's install and a game held for
        a change of its files, then engine work whose outcome is unknown and recordings calls started, as (reason,
        []); else (None, the lanes whose browser preview closes itself first: the engine saves its recording, input and
        states, and refuses while a person records or saves in it)."""
        broker = self.broker
        if self.running:
            return "running", []
        if broker.installer.install_busy():
            return "install", []
        if broker.device_flash.busy():  # a cartridge being written: the next broker could not follow it
            return "page_flash", []
        if broker.holds.live_holds():  # a game's files are being changed: the next broker must find it held
            return "held", []
        now = time.monotonic()
        if now - self.retire_started >= RETIRE_PATIENCE:
            return None, []
        live = [lane for lane in broker.lanes.by_owner.values() if lane.engine is not None and lane.engine.alive()]
        if any(lane.engine.unconfirmed() for lane in live):
            return "unconfirmed", []
        if any(lane.recording_until > now for lane in live):
            return "recording", []
        return None, [lane for lane in live if lane.preview_url]

    def _retire(self) -> None:
        broker = self.broker
        refused: set[str] = set()
        while not self.stopping.is_set():
            with broker.lanes.lock:
                waiting, previews = self.retirement_waits()
                if waiting is not None:
                    self.settled.wait(RETIRE_RECHECK)
                    continue
                if not previews:
                    self._stop_retired()
                    return
            # Outside the lock: nothing is admitted while retiring, so no call uses these workers meanwhile.
            for lane in previews:
                error = self._close_preview(lane)
                if error is not None and lane.key not in refused:
                    refused.add(lane.key)
                    broker.trace(event="preview_in_use", owner_key=lane.key, error=error[:200])
            if any(lane.preview_url for lane in previews):
                self.stopping.wait(RETIRE_RECHECK)

    def _close_preview(self, lane: Lane) -> str | None:
        """As web_preview_close does; why not, or None."""
        with lane.start_lock:
            if not lane.preview_url or not (lane.engine and lane.engine.alive()):
                lane.preview_url = None
                return None
            try:
                result = lane.engine.call_tool("web_preview_close", {}, timeout=PREVIEW_CLOSE_TIMEOUT)
            except EngineError as error:
                return str(error)
            structured = result.get("structuredContent")
            structured = structured if isinstance(structured, dict) else {}
            if result.get("isError") or structured.get("closed") is False:
                return str(structured.get("error") or "The preview did not close.")
            lane.note_surface("web_preview_close", {})
            lane.preview_url = None
            return None

    def _stop_retired(self) -> None:
        """Stop now (under broker.lanes.lock, with nothing left to wait for), keeping each conversation's notice for the next
        broker: what it has not been told yet, and that its worker closes with this broker."""
        broker = self.broker
        notices, workers = {}, 0
        for lane in broker.lanes.by_owner.values():
            alive = lane.engine is not None and lane.engine.alive()
            workers += alive
            notice = combine(lane.pending_notice, UPDATE_NOTICE if alive else None)
            if notice:
                notices[lane.key] = notice
        if notices:
            try:
                self.notices.keep(notices)
            except OSError as error:
                broker.trace(event="notices_not_written", error=f"{type(error).__name__}: {error}"[:200])
        self.stopping.set()
        broker.trace(event="broker_retired", workers=workers)

    def restart_message(self) -> str:
        broker = self.broker
        with broker.lanes.lock:
            tools = sorted(
                {f"chromatic_{l.current_tool}" for l in broker.lanes.by_owner.values() if l.inflight and l.current_tool}
            )
        if tools:
            work = "the " + ", ".join(tools) + " call running now finishes"
        elif broker.installer.install_busy():
            work = "the toolchain install running now finishes"
        elif broker.device_flash.busy():
            work = "the install on your Chromatic running now finishes"
        else:
            work = "the work running now finishes"
        return f"hermretro was updated, and its game tools restart as soon as {work}."
