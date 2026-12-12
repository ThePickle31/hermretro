"""A game held while an update replaces its files. A hold is refused while a conversation's worker that has the game is
alive (open and idle too: its engine still holds the old files); it lasts at most ``HOLD_SECONDS``, so a gateway that
stopped mid-update does not keep the game shut. Releasing it closes the worker of any conversation that opened the
game meanwhile, so the next call opens the new files.

A saved selection can coexist with an unselected diagnostic worker. Once its calls settle, a hold can proceed,
keeping the saved root visible until release so no project call reopens it during the update.
"""

from __future__ import annotations

import os
import time

from .lane import Denied, Lane

HOLD_SECONDS = 600
BUSY = (
    "This game is being updated to a newer version. Wait for the update to finish, then try again. Nothing was changed."
)


FLASHING = "This game is being installed on your Chromatic. Wait for it to finish, then try again. Nothing was changed."


def _parked_selection(lane: Lane, root: str) -> bool:
    return lane.selection_pending and lane.selected_root == root and lane.engine_workspace != root


class GameHolds:
    """Manages exclusive per-game holds on behalf of the Broker."""

    def __init__(self, broker):
        self.broker = broker
        self.held_roots: dict[str, float] = {}

    def game_hold(self, request: dict) -> dict:
        root = request.get("root")
        if not isinstance(root, str) or not os.path.isabs(root):
            raise Denied("INVALID_ARGUMENTS", "hold_game and release_game take the game's absolute folder.")
        root = os.path.realpath(root)
        if request.get("op") == "release_game":
            self.release_hold(root)
        else:
            self.take_hold(root)
        return {"ok": True}

    def take_hold(self, root: str, *, seconds: float = HOLD_SECONDS) -> None:
        """Holds are exclusive. The worker of a conversation that no longer owns a game it had as its workspace (Stop
        editing) is closed first, once its work has settled, so it does not keep the game busy."""
        broker = self.broker
        self._close_detached(root)
        with broker.lanes.lock:
            if broker.lifecycle.retiring:  # it waits for the holds it has; a new one waits for the next broker
                raise Denied(
                    "RESTARTING", broker.lifecycle.restart_message() + " Nothing was changed; try again in a moment."
                )
            held = self.live_holds()
            if root in held:
                raise Denied("GAME_BUSY", BUSY)
            if broker.device_flash.flashing(root):  # the Games page writes it to a cartridge (page_flash.py)
                raise Denied("GAME_BUSY", FLASHING)
            for lane in broker.lanes.by_owner.values():
                if root not in (lane.selected_root, lane.engine_workspace):
                    continue
                parked = _parked_selection(lane, root)
                live = lane.engine is not None and lane.engine.alive()
                if lane.inflight or (live and (not parked or lane.engine.unconfirmed())):
                    raise Denied(
                        "GAME_BUSY",
                        "This game is open in a conversation. Stop editing it (or wait until that chat is idle and "
                        "its worker has closed), then update it.",
                    )
                if not parked:
                    broker.lanes.forget_selection(lane)
                # A parked root must remain visible to refuse_held until the swap is finished.
            held[root] = time.monotonic() + seconds
        broker.trace(event="game_held", root_name=os.path.basename(root))

    def _close_detached(self, root: str) -> None:
        broker = self.broker
        with broker.lanes.lock:
            detached = [
                lane
                for lane in broker.lanes.by_owner.values()
                if lane.engine_workspace == root and not lane.inflight and broker.installed.rom_only_root(lane) != root
            ]
        for lane in detached:  # outside the table lock: closing takes the lane's start lock first
            with lane.start_lock:
                with broker.lanes.lock:
                    if (
                        broker.lanes.by_owner.get(lane.owner) is not lane
                        or lane.inflight
                        or lane.engine_workspace != root
                        or broker.installed.rom_only_root(lane) == root
                    ):
                        continue
                broker.lanes.close_lane_engine(lane, "game no longer this conversation's")
                lane.engine_workspace = lane.rom_workspace = None

    def release_hold(self, root: str) -> None:
        broker = self.broker
        with broker.lanes.lock:
            until = self.live_holds().get(root)
            stale = [
                lane
                for lane in broker.lanes.by_owner.values()
                if root in (lane.selected_root, lane.engine_workspace)
                and not _parked_selection(lane, root)
                and not lane.inflight
            ]
        for lane in stale:  # a worker that opened the game while it was held has the old files loaded
            with lane.start_lock:
                with broker.lanes.lock:
                    if (
                        broker.lanes.by_owner.get(lane.owner) is not lane
                        or lane.inflight
                        or _parked_selection(lane, root)
                        or root not in (lane.selected_root, lane.engine_workspace)
                    ):
                        continue
                    broker.lanes.forget_selection(lane)
                broker.lanes.close_lane_engine(lane, "game updated")
        with broker.lanes.lock:
            held = self.live_holds()
            if held.get(root) == until:
                # These workers never opened the game. Invalidate the old descriptor before reopening admission,
                # including a lane with a call still reserved from when the game was held.
                for lane in broker.lanes.by_owner.values():
                    if _parked_selection(lane, root):
                        broker.lanes.forget_selection(lane)
                held.pop(root, None)
        broker.trace(event="game_released", root_name=os.path.basename(root))

    def refuse_held(self, lane, target: str | None) -> None:
        """Refuse a tool call that would reach a held game: the one this conversation has open, or the one it opens."""
        with self.broker.lanes.lock:
            held = self.live_holds()
            roots = {lane.selected_root, lane.rom_workspace, os.path.realpath(target) if target else None} - {None}
            if any(root in held for root in roots):
                raise Denied("GAME_BUSY", BUSY)

    def live_holds(self) -> dict:
        held = self.held_roots
        now = time.monotonic()
        for root in [root for root, until in held.items() if until <= now]:
            del held[root]
        return held
