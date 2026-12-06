"""Which chats are a running batch's, and what such a chat may reach: its own run's ``game/`` and nothing of the
user's library; no other chat reaches a benchmark's game. Standard library only: the broker and the tool handlers
both ask here, from the batch's ``active.json`` (batches.py).
"""

from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

from ..system import paths
from . import batches, store

# The engine tools that reach a physical Chromatic, as the broker classes them (backend/broker/broker.py HARDWARE).
HARDWARE = frozenset({"device", "setup", "flash", "play", "device_capture"})
CREATORS = frozenset({"project_create", "project_create_blank"})


@dataclass(frozen=True)
class Session:
    """One benchmark chat: its batch, its run's folder and where its game is made."""

    batch: str
    folder: str

    @property
    def game(self) -> Path:
        return batches.game_path(self.batch, self.folder)

    def holds(self, target) -> bool:
        """Whether ``target`` is this run's game, the real folder: never what a link put in its place leads to."""
        return batches.unlinked(self.batch, self.folder) and _same(target, self.game)


def session_of(ids) -> Session | None:
    """The benchmark run one of these conversation or session ids belongs to, None for any other chat."""
    wanted = [value for value in ids if isinstance(value, str) and value]
    if not wanted:
        return None
    active = batches.active()
    if active is not None and isinstance(active.get("batch"), str):
        for value in wanted:
            folder = active["sessions"].get(value)
            if isinstance(folder, str) and batches.RUN_FOLDER.fullmatch(folder):
                return Session(active["batch"], folder)
    # A chat whose prompt was never confirmed gone when its batch ended stays its run's chat (batches.hold_session).
    kept = batches.held()
    for value in wanted:
        place = kept.get(value)
        if (
            isinstance(place, list)
            and len(place) == 2
            and all(isinstance(part, str) for part in place)
            and store.BATCH_ID.fullmatch(place[0])
            and batches.RUN_FOLDER.fullmatch(place[1])
        ):
            return Session(place[0], place[1])
    return None


def _same(one, other) -> bool:
    """Whether two paths are one folder; one that does not exist yet is compared by its parent and its name."""
    one, other = Path(os.path.realpath(one)), Path(os.path.realpath(other))
    try:
        return os.path.samefile(one, other)
    except (OSError, ValueError):
        pass
    try:
        return one.name == other.name and os.path.samefile(one.parent, other.parent)
    except (OSError, ValueError):
        return False


def selection_refusal(ids, target: str | None) -> tuple[str, str] | None:
    """Why this chat may not create or select the project at ``target`` (resolved as the engine resolves it), as
    ``(code, sentence)``: a benchmark chat works on its run's game only, and no other chat opens a benchmark's."""
    session = session_of(ids)
    if session is not None:
        if target and session.holds(target):
            return None
        return (
            "BENCHMARK_GAME_ONLY",
            f"This chat makes one game, in {session.game}: it opens and creates no other project. Nothing was changed.",
        )
    if target and paths.in_benchmark(target):
        return (
            "BENCHMARK_GAME",
            f"{target} belongs to a benchmark run and is not opened from a chat. Nothing was changed.",
        )
    return None


def project_refusal(ids, project: str | None) -> tuple[str | None, tuple[str, str] | None]:
    """For a plugin tool's ``project`` argument: ``(the project a benchmark chat acts on, a refusal)``. A benchmark
    chat acts on its own game whatever it left out; any other chat is refused a folder inside the benchmark's."""
    session = session_of(ids)
    if session is None:
        if project and paths.in_benchmark(project):
            return None, (
                "BENCHMARK_GAME",
                f"{project} belongs to a benchmark run and is not worked on from a chat. Nothing was changed.",
            )
        return None, None
    if not session.holds(project or session.game):
        return None, (
            "BENCHMARK_GAME_ONLY",
            f"This chat works on one game, in {session.game}. Leave out project. Nothing was changed.",
        )
    return (str(session.game) if session.game.is_dir() else None), None


EMULATOR_ONLY = (
    "BENCHMARK_EMULATOR_ONLY",
    "This chat's game is tested in the emulator only: no Chromatic and no publishing. Nothing was changed.",
)


def hardware_refusal(ids, tool: str) -> tuple[str, str] | None:
    """A benchmark's game is played in the emulator only: its chat's engine tools reach no Chromatic."""
    if tool in HARDWARE and session_of(ids) is not None:
        return EMULATOR_ONLY
    return None


def destination(ids) -> str | None:
    """Where a benchmark chat's new project goes (its run's ``game/``), None for any other chat."""
    session = session_of(ids)
    return str(session.game) if session is not None else None
