"""Keep both with the real listeners of ``library.game_moved`` (backend/library/install_swap.py ``_undo_transfer``):
when the remix's build history or image versions cannot move with it, everything goes back and the old place is not
taken, so the downloaded copy that comes later never holds the remix's history.

Run alone: python -m unittest tests.backend.library.test_install_keep_both_transfers
"""

import os
import sys
import time
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.assets import fence, versions  # noqa: E402 - the repository root goes first
from backend.hermes import host  # noqa: E402
from backend.history import rpcs, snapshots  # noqa: E402
from backend.library import install_swap, layout  # noqa: E402
from backend.library.install_swap import SwapError  # noqa: E402
from backend.system.events import emit  # noqa: E402
from tests.backend.library.swap_fixture import SwapCase, install_record  # noqa: E402
from tests.support import make_game_folder, make_rom  # noqa: E402

IMAGES = ("hero.png", "foe.png")


class Transfers(SwapCase):
    def setUp(self):
        super().setUp()
        self.registry = host._registry()
        self.old_id = self.registry.upsert(str(self.root))["id"]
        for now_ms in (1000, 2000, 3000):
            (self.root / "notes.txt").write_text(str(now_ms))  # a new version each time
            snapshots.take(rpcs._snapshots_dir(), self.old_id, self.root, identity="ab" * 16, now_ms=now_ms)
        (self.root / "assets" / "sprites").mkdir(parents=True)
        for name in IMAGES:
            (self.root / "assets" / "sprites" / name).write_bytes(b"png")
            self.versions(self.root, name).mkdir(parents=True)
            (self.versions(self.root, name) / "1.png").write_bytes(b"v1")

    def versions(self, root, name):
        real = Path(os.path.realpath(root))
        return host._data_dir() / "asset-versions" / versions._digest(f"{real}\0{real / 'assets' / 'sprites' / name}")

    def builds(self, game):
        answer = rpcs.rpc_builds(None)({"game": game})
        self.assertTrue(answer["ok"], answer)
        return [build["id"] for build in answer["builds"]]

    def failed_keep_both(self, patch):
        with patch, self.assertRaises(SwapError) as failed:
            install_swap.keep_both(self.root, self.registry, staged=self.staged)
        return failed.exception

    def assert_put_back_then_kept_whole(self, failure):
        self.assertEqual(failure.code, "SWAP_FAILED", failure.message)
        self.assertEqual(layout.game_identity(self.root), "ab" * 16)
        self.assertFalse((self.games / "Space Game (edited)").exists())
        self.assertEqual([game["id"] for game in self.registry.library()], [self.old_id])
        entry = self.registry.load()["games"][self.old_id]
        self.assertEqual(entry["identity"], "ab" * 16)  # so the next build keeps its entry, its chats and builds
        self.assertEqual(self.registry.upsert(str(self.root))["addedAt"], entry["addedAt"])
        self.assertEqual(self.builds(self.old_id), ["3000", "2000", "1000"])
        self.assertEqual(list(rpcs._snapshots_dir().rglob("snapshot.json.moved*")), [])
        self.assertEqual([self.versions(self.root, name).is_dir() for name in IMAGES], [True, True])
        self.assertEqual(os.listdir(self.recovered), [])
        # Keep both again, now that the disk lets it: the remix takes its history, the downloaded copy none of it
        self.staged = make_game_folder(self.games / ".install-y" / "game", source=True, rom=make_rom(fill=1))
        layout.ensure(self.staged)
        install_record(self.staged, commit="b" * 40)
        remix = Path(install_swap.keep_both(self.root, self.registry, staged=self.staged)["remix"])
        remix_id = {game["projectRoot"]: game["id"] for game in self.registry.library()}[str(remix)]
        self.assertEqual((self.builds(remix_id), self.builds(self.old_id)), (["3000", "2000", "1000"], []))
        self.assertEqual([self.versions(remix, name).is_dir() for name in IMAGES], [True, True])
        emit("library.game_deleted", id=self.old_id, root=str(self.root), part="everything")  # Delete the download
        self.assertEqual(self.builds(remix_id), ["3000", "2000", "1000"])

    def test_a_label_that_cannot_be_written(self):
        real, written = snapshots._write_json, []

        def write(path, value):
            written.append(path)
            if len(written) == 2:
                raise OSError(28, "No space left on device")
            real(path, value)

        failure = self.failed_keep_both(mock.patch.object(snapshots, "_write_json", side_effect=write))
        self.assert_put_back_then_kept_whole(failure)

    def test_a_label_that_cannot_take_its_metadatas_place(self):
        real, labels = os.replace, []

        def replace(source, target):
            if ".moved" in Path(source).name and not str(source).endswith(".part"):
                labels.append(source)
                if len(labels) == 2:  # the folder moved, and one label is in place
                    raise OSError(5, "Input/output error")
            return real(source, target)

        failure = self.failed_keep_both(mock.patch.object(os, "replace", side_effect=replace))
        self.assertGreater(len(labels), 2, "the reversal puts the labels left in place before it moves them back")
        self.assert_put_back_then_kept_whole(failure)

    def test_an_image_version_that_cannot_move(self):
        real, base, moves = os.rename, host._data_dir() / "asset-versions", []

        def rename(source, target):
            if Path(source).parent == base:
                moves.append(source)
                if len(moves) == 2:
                    raise OSError(5, "Input/output error")
            return real(source, target)

        failure = self.failed_keep_both(mock.patch.object(os, "rename", side_effect=rename))
        self.assert_put_back_then_kept_whole(failure)

    def test_versions_moved_into_a_fenced_place_go_back(self):
        remix = os.path.realpath(self.games) + "/Space Game (edited)"
        for name in IMAGES:  # kept before another game was deleted from the folder the remix gets
            os.utime(self.versions(self.root, name) / "1.png", (time.time() - 60,) * 2)
        fence.fence(remix, time.time() - 30)
        real, written = snapshots._write_json, []

        def write(path, value):
            written.append(path)
            if len(written) == 2:
                raise OSError(28, "No space left on device")
            real(path, value)

        failure = self.failed_keep_both(mock.patch.object(snapshots, "_write_json", side_effect=write))
        self.assert_put_back_then_kept_whole(failure)  # back with the old game, then to the remix Keep both made
        for name in IMAGES:
            self.assertFalse(fence.stale(self.versions(remix, name), Path(remix)), "never hidden by that fence")
            self.assertEqual(len(versions._kept_versions(self.versions(remix, name))), 1)

    def test_a_reversal_that_fails_too_names_each_part_and_leaves_the_old_place_to_the_copy(self):
        real_write, real_rename, base, moves = snapshots._write_json, os.rename, host._data_dir() / "asset-versions", []

        def write(path, value):
            if ".moved" in Path(path).name:
                raise OSError(28, "No space left on device")
            real_write(path, value)

        def rename(source, target):
            if Path(source).parent == base:
                moves.append(source)
                if len(moves) > 1:  # one image's versions moved, and nothing moves after it, back either
                    raise OSError(5, "Input/output error")
            return real_rename(source, target)

        with mock.patch.object(os, "rename", side_effect=rename):
            failure = self.failed_keep_both(mock.patch.object(snapshots, "_write_json", side_effect=write))
        self.assertEqual(failure.code, "RECOVERY_NEEDED")
        remix = self.games / "Space Game (edited)"
        self.assertIn(str(self.root), failure.message)
        self.assertIn(str(remix), failure.message)
        self.assertIn(failure.details["kept"], failure.message)
        self.assertTrue((Path(failure.details["kept"]) / "incoming" / "game.json").is_file())  # the other version
        self.assertEqual(layout.game_identity(self.root), "ab" * 16)  # the old place is the edited copy's
        self.assertEqual(self.builds(self.old_id), ["3000", "2000", "1000"])


if __name__ == "__main__":
    unittest.main()
