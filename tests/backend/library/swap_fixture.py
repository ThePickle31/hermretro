"""What the install swap tests share (test_install_swap.py, test_install_keep_both.py, test_install_swap_stops.py): an
installed game with the user's own files, a staged newer version of it, a fake library and ways to look at the disk.
"""

import hashlib
import json
import threading
import unittest
from pathlib import Path

from backend.library import install_locks, install_previous, layout, release
from backend.system import paths
from tests.support import isolated_home, make_game_folder, make_rom


class FakeRegistry:
    """The library's writes a change makes, recorded; ``fail`` names the one that raises."""

    def __init__(self, fail=None):
        self.calls, self.fail = [], fail

    def __getattr__(self, name):
        def record(*args, **kwargs):
            self.calls.append((name, *args))
            if name == self.fail:
                raise OSError(f"{name} failed")
            return ("old-id", "new-id") if name == "move" else None

        return record


def tree(root: Path) -> dict:
    """Every file under ``root`` but its records, by path, as text."""
    return {
        path.relative_to(root).as_posix(): path.read_bytes().decode("latin-1")
        for path in sorted(root.rglob("*"))
        if path.is_file() and ".hermretro" not in path.parts
    }


def files_everywhere(games: Path, content: str) -> int:
    """How many files anywhere under the games folder (recovered copies and slots too) hold exactly ``content``."""
    return sum(1 for path in games.rglob("*") if path.is_file() and path.read_bytes() == content.encode())


def install_record(root: Path, *, commit: str = "a" * 40, mode: str = "game+source") -> None:
    rom = (root / "build" / "game.gbc").read_bytes()
    source = {"canonical": "https://github.com/someone/space-game", "url": "https://github.com/someone/space-game"}
    release.record_install(
        root, source={**source, "ref": "main", "subdir": None}, commit=commit, mode=mode,
        rom={"path": "build/game.gbc", "sha256": hashlib.sha256(rom).hexdigest()},
    )  # fmt: skip


class SwapCase(unittest.TestCase):
    """``root``: an installed game with its source (``docs/plan.md`` holds "plan", ``captures/`` the user's
    screenshots); ``staged``: its newer version, checked and recorded, in a staging folder; ``slot``: the record an
    update keeps with the old version."""

    def setUp(self):
        self.home = isolated_home(self)
        self.games = paths.games_dir(create=True)
        self.root = make_game_folder(self.games / "Space Game", source=True)
        layout.ensure(self.root)
        install_record(self.root)
        (self.root / "docs").mkdir()
        (self.root / "docs" / "plan.md").write_text("plan")
        (self.root / "captures").mkdir()
        self.staged = make_game_folder(self.games / ".install-x" / "game", source=True, rom=make_rom(fill=1))
        layout.ensure(self.staged)
        (self.staged / "project" / "scene.gbsres").write_text('{"v": 2}')
        install_record(self.staged, commit="b" * 40)
        self.slot = {
            "identity": "ab" * 16,
            "canonical": "https://github.com/someone/space-game",
            "mode": "game+source",
            "version": "0.1.0",
            "commit": "a" * 40,
            "lastBuild": None,
        }
        self.recovered = self.games / install_locks.STATE / "recovered"

    def in_thread(self, step):
        """Run ``step`` on another thread (locks taken again by one thread are already held) and raise what it
        raised here."""
        raised = []

        def run():
            try:
                step()
            except BaseException as error:  # noqa: BLE001 - raised again below, on the test's thread
                raised.append(error)

        thread = threading.Thread(target=run)
        thread.start()
        thread.join()
        if raised:
            raise raised[0]

    def card(self, root: Path) -> dict:
        return json.loads((Path(root) / "game.json").read_text())

    def make_slot(self, version: str = "0.0.9") -> Path:
        """A previous version kept for Go back: the game's own files at an older commit."""
        slot = install_previous.slot_folder(self.games, "ab" * 16)
        make_game_folder(slot, source=True, rom=make_rom(fill=2))
        layout.ensure(slot)
        (slot / "project" / "scene.gbsres").write_text('{"v": 0}')
        install_record(slot, commit="c" * 40)
        layout.write_state(slot, layout.SLOT_FILE, {**self.slot, "version": version, "commit": "c" * 40})
        return slot
