"""A gateway that stops in the middle of a change (backend/library/install_swap.py): a child process runs an update's
replace or a Keep both and is killed right after one of its steps; every file the user had is still on disk, once,
and the game is the old version or the new one (or, only in the instant between the swap's two renames, in the
change's folder). The tables are in backend/library/README.md, "Changing an installed game".

Run alone: python -m unittest tests.backend.library.test_install_swap_stops
"""

import json
import os
import subprocess
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import layout, release  # noqa: E402 - the repository root goes on sys.path first
from tests.backend.library.swap_fixture import SwapCase, files_everywhere  # noqa: E402

ROOT = Path(__file__).resolve().parents[3]
# The child: patch the step after which it dies (os._exit: no cleanup, as a killed gateway), then run the change.
CHILD = r"""
import json, os, sys
sys.path.insert(0, sys.argv[1])
from pathlib import Path
from unittest import mock
from backend.library import install_swap, layout
root, staged, stop, kind = Path(sys.argv[2]), Path(sys.argv[3]), sys.argv[4], sys.argv[5]
slot = json.loads(sys.argv[6])

def die(*_args, **_kwargs):
    os._exit(0)

class Registry:
    def __getattr__(self, name):
        def record(*args, **kwargs):
            if name == stop:
                die()
            return ("old-id", "new-id") if name == "move" else None
        return record

real_carry, real_rename, real_replace, carries = install_swap.carry, os.rename, os.replace, []

def carry(old, new, moved, kept):
    carries.append(old)
    if stop == "carry" and len(carries) == 1:
        die()
    if stop == "late_carry" and len(carries) == 2:
        die()
    real_carry(old, new, moved, kept)
    if stop == "after_carry" and len(carries) == 1:
        die()

def replace(source, target):
    if stop == "between_renames" and Path(source).name == "folder.lock":
        die()
    return real_replace(source, target)

def rename(source, target):
    if stop == "incoming" and Path(source).name == "incoming" and Path(target) == root:
        die()
    return real_rename(source, target)

patches = [
    mock.patch.object(install_swap, "carry", side_effect=carry),
    mock.patch.object(install_swap.os, "replace", side_effect=replace),
    mock.patch.object(install_swap.os, "rename", side_effect=rename),
    mock.patch.object(install_swap, "emit", return_value=0),  # the listeners: test_install_keep_both_transfers
]
named = {"keep_previous": (install_swap, "_keep_previous"), "drop": (install_swap.Change, "drop"),
         "new_identity": (install_swap.layout, "new_identity"), "unique_folder": (install_swap, "unique_folder")}
if stop in named:
    patches.append(mock.patch.object(*named[stop], side_effect=die))
for patch in patches:
    patch.start()
if kind == "replace":
    install_swap.replace(root, staged, Registry(), slot=slot)
else:
    install_swap.keep_both(root, Registry(), staged=staged)
print("finished")
"""


class Stops(SwapCase):
    def stop_after(self, stop: str, kind: str = "replace") -> Path | None:
        script = self.home.base / "child.py"
        script.write_text(CHILD)
        done = subprocess.run(
            [sys.executable, str(script), str(ROOT), str(self.root), str(self.staged), stop, kind, json.dumps(self.slot)],
            capture_output=True, text=True, timeout=120, env=dict(os.environ),
        )  # fmt: skip
        self.assertEqual((done.returncode, done.stdout.strip()), (0, ""), done.stderr)  # it died where it was told
        self.assertEqual(files_everywhere(self.games, "plan"), 1, "the user's file is on disk, once")
        changes = list((self.games / ".hermretro-installs" / "recovered").iterdir())
        return changes[0] if changes else None

    def scene(self, folder: Path):
        return json.loads((folder / "project" / "scene.gbsres").read_text())

    def test_before_and_during_the_first_carry_the_game_is_the_old_version(self):
        for stop in ("carry", "after_carry"):
            with self.subTest(stop):
                self.setUp()
                change = self.stop_after(stop)
                self.assertEqual(self.scene(self.root), {})
                self.assertEqual(self.scene(change / "incoming"), {"v": 2})
                self.assertTrue(
                    (self.root / ".hermretro" / layout.SLOT_FILE).is_file()
                )  # read by nothing in a live game

    def test_between_the_two_renames_both_copies_are_in_the_changes_folder(self):
        change = self.stop_after("between_renames")
        self.assertFalse(self.root.exists())
        self.assertEqual((self.scene(change / "previous"), self.scene(change / "incoming")), ({}, {"v": 2}))
        self.assertEqual((change / "incoming" / "docs" / "plan.md").read_text(), "plan")

    def test_after_the_swap_the_game_is_the_new_version(self):
        for stop in ("late_carry", "forget_builds", "keep_previous"):
            with self.subTest(stop):
                self.setUp()
                change = self.stop_after(stop)
                self.assertEqual(self.scene(self.root), {"v": 2})
                self.assertEqual(self.scene(change / "previous"), {})  # the old copy, until the slot takes it
                self.assertEqual((self.root / "docs" / "plan.md").read_text(), "plan")

    def test_after_the_slot_step_the_old_version_is_the_previous_one(self):
        self.stop_after("drop")
        slot = self.games / ".hermretro-installs" / "previous" / ("ab" * 16)
        self.assertEqual((self.scene(self.root), self.scene(slot)), ({"v": 2}, {}))

    def test_keep_both_before_the_remix_has_its_own_identity_leaves_the_old_game(self):
        self.stop_after("new_identity", "keep_both")
        self.assertEqual(layout.game_identity(self.root), "ab" * 16)
        self.assertIsNotNone(release.installed(self.root))  # imported.json is ignored while install.json exists
        self.assertTrue(layout.state(self.root, layout.IMPORTED_FILE))

    def test_keep_both_after_each_later_step(self):
        cases = {  # where the edited copy is, and where the other version is (None: not placed yet)
            "unique_folder": lambda change, remix: (self.root, None),
            "move": lambda change, remix: (remix, None),
            "incoming": lambda change, remix: (remix, change / "incoming"),
            "upsert": lambda change, remix: (remix, self.root),
        }
        for stop, where in cases.items():
            with self.subTest(stop):
                self.setUp()
                change = self.stop_after(stop, "keep_both")
                edited, other = where(change, self.games / "Space Game (edited)")
                self.assertNotEqual(layout.game_identity(edited), "ab" * 16)  # the user's own game, a remix
                self.assertIsNone(release.installed(edited))
                self.assertEqual((edited / "docs" / "plan.md").read_text(), "plan")
                if other is not None:
                    self.assertEqual(self.scene(other), {"v": 2})


if __name__ == "__main__":
    unittest.main()
