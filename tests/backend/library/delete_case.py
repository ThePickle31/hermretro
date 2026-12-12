"""An isolated home, the test's own home trash, and Hermes and the broker as fakes (delete_fakes.py)."""

import os
import unittest
from pathlib import Path
from unittest import mock

from backend.hermes import host as hermes_host
from backend.library import deletion, delete_chats
from backend.catalog import layout
from backend.catalog.install import install_previous
from backend.catalog.install.install_locks import SwapError
from backend.system import paths, trash
from tests.backend.library.delete_fakes import FakeHermes, FakeWorkers
from tests.support import isolated_home


class DeleteCase(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.registry = hermes_host.registry()
        self.profile = hermes_host.profile_identity()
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
