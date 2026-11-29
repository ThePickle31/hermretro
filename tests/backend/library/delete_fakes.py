"""What the Delete tests stand in for: Hermes's session store (its footprints and its delete) and the broker's hold."""

from __future__ import annotations

from pathlib import Path

from backend.hermes import api


class FakeHermes:
    """Each profile's sessions: ``rows[profile home][id] = the rows deleting it takes`` (Hermes's footprint), with
    ``busy`` ids and ``refuse`` ids its delete refuses; ``deleted`` what was deleted, in order. ``too_old``: a Hermes
    without the store's reader."""

    def __init__(self):
        self.rows: dict[Path, dict[str, list[str]]] = {}
        self.busy: set[str] = set()
        self.refuse: set[str] = set()
        self.unreadable = False
        self.too_old = False
        self.deleted: list[str] = []

    def add(self, home: Path, identifier: str, *also: str) -> None:
        rows = self.rows.setdefault(Path(home), {})
        footprint = [identifier, *also]
        for row in footprint:
            rows[row] = footprint

    def footprints(self, home, ids):
        if self.too_old:
            raise api.ChatReaderMissing("This Hermes cannot read its chats.")
        if self.unreadable:
            return None
        rows = self.rows.get(Path(home), {})
        found = {}
        for identifier in ids:
            if identifier not in rows:
                found[identifier] = {"absent": True}
            else:
                targets = rows[identifier]
                found[identifier] = {"targets": list(targets), "busy": bool(set(targets) & self.busy)}
        return found

    def delete(self, home, identifier):
        if identifier in self.refuse:
            raise api.ChatDeleteError("Session is busy.")
        rows = self.rows.get(Path(home), {})
        if identifier not in rows:
            raise AssertionError(f"Hermes was asked to delete {identifier}, which is not there (a prefix match)")
        for row in rows.pop(identifier):
            rows.pop(row, None)
            self.deleted.append(row)


class FakeWorkers:
    """The broker's hold: ``busy`` refuses it (a chat has the game open, or it is flashing)."""

    def __init__(self):
        self.busy = None
        self.held: list[Path] = []

    def hold(self, root):
        if self.busy is not None:
            raise self.busy
        self.held.append(Path(root))

    def release(self, root):
        self.held.remove(Path(root))
