"""Delete (backend/library/deletion.py): what each choice moves to the trash and removes, the checks that change
nothing when they refuse, and the order (moves, then records, then chats). The trash is the test's own home trash;
Hermes and the broker are fakes (delete_fakes.py)."""

import json
import os
import sys
import threading
import unittest
from contextlib import contextmanager
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.hermes import host as hermes_host  # noqa: E402 - the repository root goes on sys.path first
from backend.library import deletion, delete_chats, install_previous, install_updates, layout, play  # noqa: E402
from backend.library.install_locks import SwapError, id_lock  # noqa: E402
from backend.system import paths, trash  # noqa: E402
from tests.backend.library.delete_fakes import FakeHermes, FakeWorkers  # noqa: E402
from tests.support import bind_before, isolated_home, make_installed_game, make_library_game  # noqa: E402


class DeleteCase(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.registry = hermes_host._registry()
        self.profile = hermes_host._profile_identity()
        self.profile_home = Path(self.profile).parents[1]
        self.hermes = FakeHermes()
        self.workers = FakeWorkers()
        self.steps = []
        for patch in (
            mock.patch.object(delete_chats.api, "chat_footprints", self.hermes.footprints),
            mock.patch.object(delete_chats.api, "delete_chat", self.hermes.delete),
            mock.patch.object(trash, "_system", lambda: trash.Freedesktop),  # the test's home trash on macOS too
        ):
            patch.start()
            self.addCleanup(patch.stop)
        self.trash = Path(os.environ["XDG_DATA_HOME"]) / "Trash" / "files"

    def home_of(self, profile):
        return Path(profile).parents[1] if profile else self.profile_home

    def plan(self, game, root):
        return deletion.plan(game, root, self.registry.load(), games=paths.games_dir(), home_of=self.home_of)

    def delete(self, game, root, part, revision=None):
        revision = revision or self.plan(game, root)["revision"]
        return deletion.delete(
            game, root, part, revision, registry=self.registry, workers=self.workers, games=paths.games_dir(),
            home_of=self.home_of, step=self.steps.append,
        )  # fmt: skip

    def refused(self, code, game, root, part, revision=None):
        with self.assertRaises((deletion.DeleteError, SwapError)) as refused:
            self.delete(game, root, part, revision)
        self.assertEqual(refused.exception.code, code, refused.exception)
        return refused.exception

    def trashed(self) -> set[str]:
        return set(os.listdir(self.trash)) if self.trash.is_dir() else set()

    def slot(self, root) -> Path:
        slot = install_previous.slot_folder(root.parent, layout.game_identity(root))
        (slot / "build").mkdir(parents=True)
        (slot / "build" / "game.gbc").write_bytes(b"older")
        return slot


class Everything(DeleteCase):
    def test_my_game_goes_to_the_trash_with_its_records_and_chats(self):
        game, root = make_library_game(self.home, chat="chat-1")
        self.hermes.add(self.profile_home, "chat-1", "chat-1-delegate")
        self.registry.present(str(root))
        snapshots = hermes_host._data_dir() / "snapshots" / game
        snapshots.mkdir(parents=True)
        done = self.delete(game, root, "everything")
        self.assertEqual(done["part"], "everything")
        self.assertEqual(done["trashed"], [str(root)])
        self.assertEqual(done["deleted"], ["chat-1", "chat-1-delegate"])
        self.assertFalse(root.exists())
        self.assertIn(root.name, self.trashed())
        self.assertIsNone(self.registry.get(game))
        self.assertEqual(self.registry.presentations(), [])
        self.assertFalse(snapshots.exists())  # history's listener
        fence = json.loads((hermes_host._data_dir() / "asset-versions" / "deleted.json").read_text())
        self.assertIn(str(root), fence)  # assets' listener
        self.assertEqual(self.workers.held, [])  # the reservation is released
        self.assertEqual(self.steps, ["checking", "deleting"])

    def test_a_downloaded_game_goes_with_its_previous_version_and_update_entry(self):
        game, root = make_installed_game(self.home)
        identity = layout.game_identity(root)
        slot = self.slot(root)
        with install_updates._changing() as data:
            data[identity] = {"attemptAt": 1, "seen": None}
        self.assertEqual([choice["part"] for choice in self.plan(game, root)["choices"]], ["everything"])
        done = self.delete(game, root, "everything")
        self.assertEqual(done["trashed"], [str(root), str(slot)])
        self.assertFalse(slot.exists())
        self.assertNotIn(identity, install_updates.read())

    def test_the_folder_name_is_not_free_until_the_records_are_gone(self):
        game, root = make_library_game(self.home)
        held = []
        real_lock, real_remove = deletion.games_lock, self.registry.remove

        @contextmanager
        def lock(games):
            held.append("lock")
            with real_lock(games):
                yield
            held.append("unlock")

        def remove(identifier):
            held.append("remove")
            return real_remove(identifier)

        with mock.patch.object(deletion, "games_lock", lock), mock.patch.object(self.registry, "remove", remove):
            self.delete(game, root, "everything")
        self.assertEqual(held, ["lock", "remove", "unlock"])

    def test_the_chats_it_let_go_of_go_too_but_never_another_games(self):
        game, root = make_library_game(self.home, chat="first")
        self.registry.unbind(game, "first", self.profile)  # Stop editing
        self.registry.bind(game, "second", self.profile)
        other, _ = make_library_game(self.home, "Other", chat="theirs")
        data = self.registry.load()  # a chat this game had and the other has now
        data["games"][game]["formerSessions"].append({"storedId": "theirs", "profile": self.profile, "aliases": []})
        self.registry._save(data)
        self.registry.build_start("pending", self.profile)
        data = self.registry.load()
        data["games"][game]["formerSessions"].append({"storedId": "pending", "profile": self.profile, "aliases": []})
        self.registry._save(data)
        for chat in ("first", "second", "theirs", "pending"):
            self.hermes.add(self.profile_home, chat)
        done = self.delete(game, root, "everything")
        self.assertEqual(done["deleted"], ["first", "second"])
        self.assertIn("theirs", self.hermes.rows[self.profile_home])
        self.assertIn("pending", self.hermes.rows[self.profile_home])
        self.assertEqual(self.registry.get(other)["session"]["storedId"], "theirs")

    def test_a_conversation_reaching_another_games_chat_is_kept_whole(self):
        game, root = make_library_game(self.home, chat="mine")
        make_library_game(self.home, "Other", chat="theirs")
        self.hermes.add(self.profile_home, "mine", "theirs")  # one compression chain
        plan = self.plan(game, root)
        self.assertEqual(plan["chats"], [])
        self.assertEqual(plan["kept"][0]["ids"], ["mine"])
        done = self.delete(game, root, "everything")
        self.assertEqual(done["deleted"], [])
        self.assertEqual(done["kept"], [["mine"]])
        self.assertIn("mine", self.hermes.rows[self.profile_home])

    def test_the_chat_link_is_only_cleared(self):
        game, root = make_library_game(self.home)
        self.registry.upsert(str(root), chat={"sessionId": "general", "conversationId": "general"})
        self.hermes.add(self.profile_home, "general")
        self.delete(game, root, "everything")
        self.assertEqual(self.hermes.deleted, [])

    def test_an_id_already_gone_counts_as_deleted_and_never_reaches_hermes(self):
        game, root = make_library_game(self.home, chat="gone")
        done = self.delete(game, root, "everything")  # FakeHermes fails on an id it does not have
        self.assertEqual(done["deleted"], [])


class GameAndSource(DeleteCase):
    def setUp(self):
        super().setUp()
        self.game, self.root = make_installed_game(self.home, source=True, chat="their-chat")
        self.hermes.add(self.profile_home, "their-chat")

    def test_three_choices(self):
        self.assertEqual(
            self.plan(self.game, self.root)["choices"],
            [{"part": "game", "ok": True}, {"part": "source", "ok": True}, {"part": "everything", "ok": True}],
        )

    def test_game_moves_both_rom_names_and_the_web_copy_and_nothing_else(self):
        build = self.root / "build"
        (build / "game.gb").write_bytes(b"gb")
        (build / "web").mkdir()
        (build / "notes.txt").write_text("mine")
        slot = self.slot(self.root)
        record = layout.state(self.root, layout.INSTALL_FILE)
        layout.write_state(self.root, layout.INSTALL_FILE, {**record, "testBuild": {"commit": record["commit"]}})
        done = self.delete(self.game, self.root, "game")
        self.assertEqual(
            done["trashed"], [str(build / "game.gbc"), str(build / "game.gb"), str(build / "web"), str(slot)]
        )
        self.assertEqual(done["deleted"], [])
        self.assertTrue((build / "notes.txt").is_file())
        self.assertTrue((self.root / "space-game.gbsproj").is_file())
        self.assertNotIn("testBuild", layout.state(self.root, layout.INSTALL_FILE))
        self.assertIn("their-chat", self.hermes.rows[self.profile_home])
        [shown] = self.registry.library()
        self.assertEqual(shown["state"], "unbuilt")
        self.assertIsNone(shown["rom"])
        self.assertTrue(shown["install"]["repair"])  # 3a's Reinstall

    def test_source_leaves_a_game_installed_alone_and_deletes_its_chats(self):
        slot = self.slot(self.root)
        done = self.delete(self.game, self.root, "source")
        self.assertEqual(
            done["trashed"], [*(str(self.root / name) for name in ("space-game.gbsproj", "project")), str(slot)]
        )
        self.assertEqual(done["deleted"], ["their-chat"])
        record = layout.state(self.root, layout.INSTALL_FILE)
        self.assertEqual(record["mode"], "game")
        for key in ("buildConsent", "testBuild", "sourceDigest"):
            self.assertNotIn(key, record)
        self.assertIsNotNone(play.rom_only_record(self.root))
        from backend.library import release

        self.assertIs(release.local_edits(self.root), False)  # an untouched copy stays untouched
        entry = self.registry.get(self.game)
        for key in ("session", "chat", "formerSessions"):
            self.assertNotIn(key, entry)
        [shown] = self.registry.library()
        self.assertIs(shown["source"], False)
        self.assertEqual(shown["state"], "ready")

    def test_an_edited_copy_keeps_asking_on_its_next_update(self):
        (self.root / "project" / "scene.gbsres").write_text('{"edited": true}')
        self.delete(self.game, self.root, "source")
        self.assertIsNone(layout.state(self.root, layout.INSTALL_FILE)["fingerprint"])

    def test_source_needs_its_authors_checksum(self):
        record = layout.state(self.root, layout.INSTALL_FILE)
        layout.write_state(self.root, layout.INSTALL_FILE, {**record, "rom": {**record["rom"], "published": False}})
        self.assertEqual(
            self.plan(self.game, self.root)["choices"][1], {"part": "source", "ok": False, "code": "NO_ROM_SHA"}
        )
        self.refused("NO_ROM_SHA", self.game, self.root, "source")

    def test_a_source_choice_made_before_delete_game_finds_no_checked_rom_and_changes_nothing(self):
        revision = self.plan(self.game, self.root)["revision"]  # the Source dialog, still open
        self.delete(self.game, self.root, "game")  # another dialog
        self.refused("NO_CHECKED_ROM", self.game, self.root, "source", revision)
        self.assertTrue((self.root / "space-game.gbsproj").is_file())
        self.assertIn("their-chat", self.hermes.rows[self.profile_home])
        self.assertEqual(self.registry.get(self.game)["session"]["storedId"], "their-chat")

    def test_a_local_build_that_replaced_the_checked_rom_finds_no_checked_rom(self):
        (self.root / "build" / "game.gbc").write_bytes(b"built here")
        self.refused("NO_CHECKED_ROM", self.game, self.root, "source")


class Refusals(DeleteCase):
    def test_busy_changes_nothing(self):
        game, root = make_library_game(self.home, chat="chat-1")
        self.hermes.add(self.profile_home, "chat-1")
        taken, done = threading.Event(), threading.Event()

        def another_change():
            with id_lock(root.parent, layout.game_identity(root) or "unknown"):
                taken.set()
                done.wait(10)

        holder = threading.Thread(target=another_change)
        holder.start()
        taken.wait(10)
        try:
            self.refused("GAME_BUSY", game, root, "everything")
        finally:
            done.set()
            holder.join()
        self.workers.busy = SwapError("GAME_BUSY", "open in a chat")  # a chat has it open, or it is flashing
        self.refused("GAME_BUSY", game, root, "everything")
        self.workers.busy = None
        self.hermes.busy = {"chat-1"}  # its chat is still working
        self.assertTrue(self.plan(game, root)["busy"])
        self.refused("GAME_BUSY", game, root, "everything")
        self.assertTrue(root.is_dir())
        self.assertEqual(self.trashed(), set())
        self.assertIn("chat-1", self.hermes.rows[self.profile_home])

    def test_a_delegate_still_working_blocks_delete_game(self):
        game, root = make_installed_game(self.home, source=True, chat="chat-1")
        self.hermes.add(self.profile_home, "chat-1", "delegate")
        self.hermes.busy = {"delegate"}
        self.refused("GAME_BUSY", game, root, "game")
        self.assertTrue((root / "build" / "game.gbc").is_file())

    def test_an_unreadable_store_is_busy(self):
        game, root = make_library_game(self.home, chat="chat-1")
        self.hermes.unreadable = True
        self.refused("GAME_BUSY", game, root, "everything")

    def test_a_plan_that_is_not_the_game_now_is_changed(self):
        game, root = make_library_game(self.home, chat="chat-1")
        revision = self.plan(game, root)["revision"]
        self.registry.unbind(game, "chat-1", self.profile)
        self.registry.bind(game, "chat-2", self.profile)
        self.hermes.add(self.profile_home, "chat-2")
        self.refused("CHANGED", game, root, "everything", revision)
        self.assertTrue(root.is_dir())

    def test_a_game_outside_the_games_folder(self):
        elsewhere = self.home.base / "mine" / "Game"
        elsewhere.mkdir(parents=True)
        (elsewhere / "game.gbsproj").write_text("{}")
        entry = self.registry.upsert(str(elsewhere))
        plan = self.plan(entry["id"], elsewhere)
        self.assertEqual(plan["choices"], [{"part": "everything", "ok": False, "code": "OUTSIDE_GAMES"}])
        self.refused("OUTSIDE_GAMES", entry["id"], elsewhere, "everything")
        self.assertTrue(elsewhere.is_dir())

    def test_a_game_holding_another(self):
        game, root = make_library_game(self.home)
        inner = root / "inner"
        inner.mkdir()
        (inner / "inner.gbsproj").write_text("{}")
        self.registry.upsert(str(inner))
        self.refused("NESTED_GAME", game, root, "everything")

    def test_a_link_on_the_way_is_refused(self):
        game, root = make_installed_game(self.home, source=True)
        (root / "project").rename(self.home.base / "outside")
        (root / "project").symlink_to(self.home.base / "outside")
        (root / "build").rename(self.home.base / "outside-build")
        (root / "build").symlink_to(self.home.base / "outside-build")
        self.refused("OUTSIDE_GAMES", game, root, "game")
        self.assertTrue((self.home.base / "outside-build" / "game.gbc").is_file())

    def test_no_trash_is_refused_before_anything_moves(self):
        game, root = make_library_game(self.home)
        with mock.patch.object(trash, "destination", return_value={"ok": False, "code": "NO_TRASH", "error": "none"}):
            self.assertEqual(self.plan(game, root)["trash"], {"ok": False, "code": "NO_TRASH", "error": "none"})
            self.refused("NO_TRASH", game, root, "everything")
        self.assertTrue(root.is_dir())


class Failures(DeleteCase):
    def test_a_failed_move_changes_no_record_and_no_chat(self):
        game, root = make_installed_game(self.home, source=True, chat="chat-1")
        self.hermes.add(self.profile_home, "chat-1")
        real = trash.move

        def move(path):
            if path.name == "project":
                raise trash.TrashError("TRASH_FAILED", "project could not be moved.")
            return real(path)

        with mock.patch.object(trash, "move", move):
            failed = self.refused("TRASH_FAILED", game, root, "source")
        self.assertEqual(failed.details["trashed"], [str(root / "space-game.gbsproj")])
        self.assertIn("space-game.gbsproj", failed.message)
        self.assertEqual(layout.state(root, layout.INSTALL_FILE)["mode"], "game+source")
        self.assertIn("chat-1", self.hermes.rows[self.profile_home])
        self.assertEqual(self.registry.get(game)["session"]["storedId"], "chat-1")

    def test_a_failed_listener_is_unfinished_after_the_chats(self):
        game, root = make_library_game(self.home, chat="chat-1")
        self.hermes.add(self.profile_home, "chat-1")
        with mock.patch.object(deletion, "emit", return_value=1):
            failed = self.refused("DELETE_UNFINISHED", game, root, "everything")
        self.assertEqual(failed.details["deleted"], ["chat-1"])
        self.assertFalse(root.exists())

    def test_a_refused_chat_is_left_with_the_game_already_in_the_trash(self):
        game, root = make_library_game(self.home, chat="chat-1")
        self.registry.unbind(game, "chat-1", self.profile)
        self.registry.bind(game, "chat-2", self.profile)
        self.hermes.add(self.profile_home, "chat-1")
        self.hermes.add(self.profile_home, "chat-2")
        self.hermes.refuse = {"chat-1"}
        failed = self.refused("CHATS_LEFT", game, root, "everything")
        self.assertEqual(failed.details["left"], ["chat-1"])
        self.assertEqual(failed.details["deleted"], ["chat-2"])
        self.assertFalse(root.exists())
        self.assertIsNone(self.registry.get(game))


class GameOnly(DeleteCase):
    def test_a_game_without_its_source_with_an_old_binding(self):
        game, root = make_installed_game(self.home)
        bind_before(self.registry, game, "old-chat")
        self.hermes.add(self.profile_home, "old-chat")
        done = self.delete(game, root, "everything")
        self.assertEqual(done["deleted"], ["old-chat"])


if __name__ == "__main__":
    unittest.main()
