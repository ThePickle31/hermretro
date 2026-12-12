import os
from pathlib import Path
from unittest import mock

from backend.catalog import game_card, layout, play, release
from backend.library.install import install_swap
from backend.library.install.install_swap import SwapError
from backend.system import paths
from tests.backend.library.install.swap_fixture import FakeRegistry, SwapCase, files_everywhere


class KeepBoth(SwapCase):
    def keep_both(self, registry=None, **options):
        options = {"staged": self.staged, **options} if "build" not in options else options
        return install_swap.keep_both(self.root, registry or FakeRegistry(), **options)

    def test_listener_preflight_preserves_both_the_staged_download_and_the_slot(self):
        slot = self.make_slot()
        registry = FakeRegistry()
        with mock.patch.object(install_swap, "listeners_ready", return_value=False):
            for options in ({}, {"build": lambda root: None}):
                with self.assertRaises(SwapError) as failed:
                    self.keep_both(registry, **options)
                self.assertEqual(failed.exception.code, "SWAP_FAILED")
                self.assertTrue(self.staged.is_dir())
                self.assertTrue(slot.is_dir())
                self.assertTrue(self.root.is_dir())
                self.assertEqual(registry.calls, [])

    def test_the_remix_moves_with_its_library_entry_and_tells_history(self):
        registry = FakeRegistry()
        with mock.patch.object(install_swap, "emit", return_value=0) as emitted:
            result = self.keep_both(registry)
        remix = Path(result["remix"])
        self.assertEqual(remix.name, "Space Game (edited)")
        self.assertEqual(self.card(remix)["title"], "Space Game (edited)")  # named apart from the other on the shelf
        self.assertEqual(self.card(self.root)["title"], "Space Game")
        self.assertEqual([call[0] for call in registry.calls], ["move", "upsert"])
        emitted.assert_called_once_with(
            "library.game_moved",
            old="old-id",
            new="new-id",
            old_root=str(self.root),
            new_root=str(remix),
            on_undo=mock.ANY,
            identity="ab" * 16,  # the game id it had, which its snapshots name
        )
        self.assertNotEqual(layout.game_identity(remix), "ab" * 16)
        self.assertEqual(layout.game_identity(self.root), "ab" * 16)
        self.assertEqual((remix / "docs" / "plan.md").read_text(), "plan")
        self.assertEqual(os.listdir(self.recovered), [])

    def test_history_that_could_not_follow_the_remix_moves_everything_back(self):
        registry = FakeRegistry()
        undone = []

        def emit(name, *, on_undo, **payload):
            on_undo(lambda: undone.append(("first", self.root.is_dir())))
            on_undo(lambda: undone.append(("second", self.root.is_dir())))
            return 1

        with mock.patch.object(install_swap, "emit", side_effect=emit) as emitted:
            with self.assertRaises(SwapError) as failed:
                self.keep_both(registry)
        self.assertEqual(failed.exception.code, "SWAP_FAILED")
        remix = self.games / "Space Game (edited)"
        self.assertEqual([call[0] for call in registry.calls], ["move", "move"])
        self.assertEqual(registry.calls[1][1:], (str(remix), str(self.root)))  # its library entry back with it
        emitted.assert_called_once()
        self.assertEqual(undone, [("second", True), ("first", True)])
        self.assertEqual((self.root / "docs" / "plan.md").read_text(), "plan")
        self.assertEqual(layout.game_identity(self.root), "ab" * 16)
        self.assertIsNotNone(release.installed(self.root))
        self.assertEqual(os.listdir(self.recovered), [])

    def test_history_that_cannot_go_back_either_keeps_the_other_version_out_of_the_old_place(self):
        def emit(name, *, on_undo, **payload):
            on_undo(mock.Mock(side_effect=OSError("cannot return history")))
            return 1

        with mock.patch.object(install_swap, "emit", side_effect=emit), self.assertRaises(SwapError) as failed:
            self.keep_both()
        self.assertEqual(failed.exception.code, "RECOVERY_NEEDED")
        self.assertIn(str(self.games / "Space Game (edited)"), failed.exception.message)
        self.assertEqual((self.root / "docs" / "plan.md").read_text(), "plan")  # the edited copy, not the update
        self.assertTrue((Path(failed.exception.details["kept"]) / "incoming" / "game.json").is_file())

    def test_the_remix_keeps_the_title_the_user_gave_it(self):
        game_card.set_fields(self.root, {"title": "My Space"})
        game_card.set_fields(self.staged, {"title": "Space Game Deluxe"})  # the publisher renamed theirs
        remix = Path(self.keep_both()["remix"])
        self.assertEqual((remix.name, self.card(remix)["title"]), ("My Space (edited)", "My Space (edited)"))
        self.assertEqual(self.card(self.root)["title"], "Space Game Deluxe")

    def test_a_title_edited_by_hand_into_something_else_names_the_remix_after_its_folder(self):
        game_card.set_fields(self.root, {"title": {"not": "text"}})
        remix = Path(self.keep_both()["remix"])
        self.assertEqual(remix.name, f"{self.root.name} (edited)")
        self.assertEqual(os.listdir(self.recovered), [])

    def test_a_long_title_keeps_its_edited_mark_within_the_cards_limit(self):
        long = "A" * 60
        self.assertEqual(install_swap.edited_title(long), "A" * 51 + " (edited)")
        self.assertEqual(len(install_swap.edited_title(long)), 60)

    def test_the_remix_keeps_the_install_record_it_was_edited_from(self):
        record = release.installed(self.root)
        remix = Path(self.keep_both()["remix"])
        self.assertIsNone(release.installed(remix))
        self.assertEqual(release.imported(remix), record)
        self.assertTrue(play.is_installed(remix))  # it plays in the shell, and gets no browser copy

    def test_a_game_alone_keeps_its_checked_rom_before_its_install_record_goes(self):
        os.remove(self.root / "space-game.gbsproj")
        layout.write_state(self.root, layout.INSTALL_FILE, {**release.installed(self.root), "mode": "game"})
        order = []
        real_keep, real_new = play.keep_rom, layout.new_identity
        with (
            mock.patch.object(install_swap.play, "keep_rom", side_effect=lambda *a: (order.append("kept-rom"), real_keep(*a))),
            mock.patch.object(install_swap.layout, "new_identity", side_effect=lambda *a, **k: (order.append("identity"), real_new(*a, **k))),
        ):  # fmt: skip
            remix = Path(self.keep_both()["remix"])
        self.assertEqual(order, ["kept-rom", "identity"])
        self.assertEqual(play.rom_only_record(remix)["path"], "build/game.gbc")
        self.assertTrue(layout.state(remix, layout.IMPORTED_FILE))

    def test_an_update_retires_the_previous_version(self):
        slot = self.make_slot()
        self.keep_both()
        self.assertFalse(slot.exists())

    def test_a_go_back_puts_the_slot_in_place_with_its_build_record(self):
        slot = self.make_slot()
        registry = FakeRegistry()
        built = {"t": 1, "ok": True, "sha256": "x"}
        remix = Path(self.keep_both(registry, build=lambda root: built)["remix"])
        self.assertFalse(slot.exists())
        self.assertEqual(self.card(self.root)["gameVersion"], "0.1.0")
        self.assertEqual((self.root / "project" / "scene.gbsres").read_text(), '{"v": 0}')
        self.assertEqual(registry.calls[-1][0], "upsert")
        self.assertFalse((self.root / ".hermretro" / layout.SLOT_FILE).exists())
        self.assertTrue((remix / "docs" / "plan.md").is_file())


class FailingSteps(SwapCase):
    def failing(self, *, fail_rename=None, registry=None, from_slot=False):
        real_rename = os.rename

        def rename(source, target):
            if fail_rename and fail_rename(Path(source), Path(target)):
                raise OSError("disk error")
            return real_rename(source, target)

        options = {"build": lambda root: None} if from_slot else {"staged": self.staged}
        with mock.patch.object(install_swap.os, "rename", side_effect=rename), self.assertRaises(SwapError) as failed:
            install_swap.keep_both(self.root, registry or FakeRegistry(), **options)
        return failed.exception

    def assert_old_game(self):
        self.assertEqual(layout.game_identity(self.root), "ab" * 16)
        self.assertIsNotNone(release.installed(self.root))
        self.assertFalse((self.root / ".hermretro" / layout.IMPORTED_FILE).exists())
        self.assertFalse((self.games / "Space Game (edited)").exists())

    def test_a_failure_making_the_remix_puts_its_records_back(self):
        template = (paths.ENGINE_ROOT / "examples" / "starter" / "LICENSE").read_bytes()
        (self.root / "LICENSE").write_bytes(template)  # the remix's ensure would write the card's licence over it
        game_card.set_fields(self.root, {"license": "MIT"})
        card = (self.root / "game.json").read_text()
        with mock.patch.object(install_swap.layout, "new_identity", side_effect=OSError("disk full")):
            failure = self.failing()
        self.assertEqual(failure.code, "SWAP_FAILED")
        self.assertEqual((self.root / "game.json").read_text(), card)
        self.assertEqual((self.root / "LICENSE").read_bytes(), template, "the author's LICENSE is put back too")
        self.assert_old_game()
        self.assertEqual(os.listdir(self.recovered), [])

    def test_a_record_that_cannot_go_back_keeps_its_copy_and_names_it(self):
        card = (self.root / "game.json").read_bytes()

        def failed_rename(source, target):
            if source == self.root:  # while the remix moves, its card's place is taken
                (self.root / "game.json").unlink()
                (self.root / "game.json").mkdir()
                return True
            return False

        failure = self.failing(fail_rename=failed_rename)
        self.assertEqual(failure.code, "RECOVERY_NEEDED")
        kept = Path(failure.details["kept"])
        self.assertEqual((kept / "records" / "game.json").read_bytes(), card)
        self.assertEqual(layout.game_identity(self.root), "ab" * 16, "the records that could go back went back")
        self.assertTrue((kept / "incoming" / "game.json").is_file())

    def test_a_failed_rename_of_the_remix_puts_it_back(self):
        failure = self.failing(fail_rename=lambda source, target: source == self.root)
        self.assertEqual(failure.code, "SWAP_FAILED")
        self.assert_old_game()

    def test_a_library_that_cannot_follow_the_remix_puts_it_back_where_the_library_names_it(self):
        slot = self.make_slot()
        failure = self.failing(registry=FakeRegistry(fail="move"), from_slot=True)
        self.assertEqual(failure.code, "SWAP_FAILED")
        self.assert_old_game()
        self.assertTrue(slot.is_dir(), "a go back's slot goes back to its place")
        self.assertEqual(os.listdir(self.recovered), [])

    def test_when_the_remix_cannot_go_back_either_both_places_are_named(self):
        remix = self.games / "Space Game (edited)"
        failure = self.failing(registry=FakeRegistry(fail="move"), fail_rename=lambda source, target: source == remix)
        self.assertEqual(failure.code, "RECOVERY_NEEDED")
        self.assertIn(str(remix), failure.message)
        self.assertIn(failure.details["kept"], failure.message)
        self.assertEqual(files_everywhere(self.games, "plan"), 1)

    def test_a_failure_after_the_remix_moved_leaves_it_the_users_game_and_names_the_rest(self):
        failure = self.failing(fail_rename=lambda source, target: source.name == "incoming" and target == self.root)
        self.assertEqual(failure.code, "RECOVERY_NEEDED")
        remix = self.games / "Space Game (edited)"
        self.assertIn(str(remix), failure.message)
        self.assertTrue((Path(failure.details["kept"]) / "incoming" / "game.json").is_file())
        self.assertEqual((remix / "docs" / "plan.md").read_text(), "plan")

    def test_a_failed_registration_of_the_other_version_leaves_both_games(self):
        failure = self.failing(registry=FakeRegistry(fail="upsert"))
        self.assertEqual(failure.code, "RECOVERY_NEEDED")
        self.assertTrue((self.root / "game.json").is_file())
        self.assertTrue((self.games / "Space Game (edited)" / "docs" / "plan.md").is_file())
