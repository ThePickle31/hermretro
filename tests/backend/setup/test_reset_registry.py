"""Deleting Games deletes the library's registry, or shrinks it to the kinds kept for the studio's chats: its bytes are
in the plan and the Deleted total, a failure there is said as the stages' are, and a chat saving its kind meanwhile
waits for it on the registry's lock."""

import errno
import fcntl
import unittest
from unittest import mock

from backend.hermes import host
from backend.catalog import games
from backend.setup.profile import studio_profile
from backend.setup.reset import parts as reset
from backend.system import safe_io as trees
from backend.system import paths
from tests.support import isolated_home, make_library_game


class GamesRegistry(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.enterContext(mock.patch.object(studio_profile, "studio_dir", lambda: self.home.base / "studio"))
        self.registry = host.registry()
        make_library_game(self.home, "Bee Run")

    def held(self) -> int:
        return trees.folder_bytes(paths.games_dir()) + trees.folder_bytes(paths.library_dir())

    def keep_a_kind(self, chat: str = "plain") -> None:
        self.registry.chat_kind(host.profile_identity(), chat, lambda: "gbdk")

    def planned(self) -> int:
        return reset.plan(self.home.data)["parts"]["games"]["bytes"]

    def test_the_plan_and_the_deleted_total_count_what_goes_of_the_registry_deleted_or_shrunk(self):
        for kept in (False, True):
            with self.subTest(kept=kept):
                make_library_game(self.home, f"Game {kept}")
                if kept:
                    self.keep_a_kind()
                before, planned = self.held(), self.planned()
                answer = reset.clear("games", self.home.data, [])
                self.assertEqual(answer, {"ok": True, "removed_bytes": before - self.held()})
                self.assertEqual(planned, answer["removed_bytes"])
                self.assertEqual(self.registry.path.exists(), kept)
                self.assertEqual(self.planned(), 0)

    def test_a_kind_a_chat_saves_before_the_registry_shrinks_leaves_the_deleted_total_what_went(self):
        self.keep_a_kind("earlier")
        reset.clear("games", self.home.data, [])
        forget, held = games.Registry.forget_games, []

        def forget_games(registry):
            self.keep_a_kind("later")
            held.append(self.held())
            return forget(registry)

        with mock.patch.object(games.Registry, "forget_games", forget_games):
            answer = reset.clear("games", self.home.data, [])
        self.assertEqual(answer, {"ok": True, "removed_bytes": held[0] - self.held()})

    def test_a_registry_that_could_not_be_deleted_is_said_with_what_went(self):
        registry_bytes = self.registry.path.stat().st_size
        before = self.held()
        refused = PermissionError(errno.EACCES, "read-only library")
        with mock.patch.object(games.Registry, "forget_games", side_effect=refused):
            answer = reset.clear("games", self.home.data, [])
        self.assertEqual(
            (answer["ok"], answer["code"], answer["partly"], answer["removed_bytes"]),
            (False, "PARTLY_REMOVED", True, before - registry_bytes),
        )
        self.assertIn("games.json", answer["error"])
        self.assertEqual(list(paths.games_dir().iterdir()), [])

    def test_a_kind_a_chat_saves_while_games_are_deleted_is_kept(self):
        turn = self.enterContext(open(self.registry.directory / "games.lock", "a+"))  # the chat's, opened first
        forget, read, waiting = games.Registry.forget_games, games.Registry.load, []

        def forget_games(registry):
            waiting.append("plain")
            return forget(registry)

        def load(registry):
            data = read(registry)
            if waiting:
                try:
                    fcntl.flock(turn, fcntl.LOCK_EX | fcntl.LOCK_NB)
                except BlockingIOError:
                    return data
                fcntl.flock(turn, fcntl.LOCK_UN)
                self.keep_a_kind(waiting.pop())
            return data

        with (
            mock.patch.object(games.Registry, "forget_games", forget_games),
            mock.patch.object(games.Registry, "load", load),
        ):
            self.assertTrue(reset.clear("games", self.home.data, [])["ok"])
        for chat in waiting:
            self.keep_a_kind(chat)
        self.assertEqual(self.registry.kept_kind(host.profile_identity(), ["plain"]), "gbdk")


if __name__ == "__main__":
    unittest.main()
