"""An installed GB Studio game whose project file is ``Space.GBSPROJ``: the one rule names it, so an edit to it is a
local edit like any other source file's, and an update or a Go back asks before it replaces it."""

import json
import os
from pathlib import Path

from backend.library import release
from backend.library.install import installs
from tests.backend.library.install.test_installs import Base
from tests.support import commit_all, make_game_repo

PROJECT = "Space.GBSPROJ"
MINE = json.dumps({"_resourceType": "project", "name": "Mine"})


class UpperCaseProject(Base):
    def installed(self):
        repo, link = make_game_repo(self.repos, source=True)
        (repo / "space-game.gbsproj").rename(repo / PROJECT)
        commit_all(repo, "an upper-case project file")
        if PROJECT not in os.listdir(repo):
            self.skipTest("this filesystem does not keep the case of the names")
        root = Path(self.install(link)["root"])
        self.assertEqual((release.installed(root)["mode"], PROJECT in os.listdir(root)), ("game+source", True))
        return repo, root

    def go_back(self, root, **options):
        return installs.go_back(root, workers=self.workers, registry=self.registry, **options)

    def test_an_edit_to_it_is_a_local_edit(self):
        _, root = self.installed()
        self.assertIs(release.local_edits(root), False)
        (root / PROJECT).write_text(MINE)
        self.assertIs(release.local_edits(root), True)

    def test_an_update_asks_before_it_replaces_it(self):
        repo, root = self.installed()
        (root / PROJECT).write_text(MINE)
        self.new_version(repo)
        asked = self.update(root)
        self.assertEqual((asked["ok"], asked["needsChoice"]), (False, True))
        self.assertEqual((root / PROJECT).read_text(), MINE)

    def test_go_back_asks_and_keep_both_carries_it(self):
        repo, root = self.installed()
        first = (root / PROJECT).read_text()
        self.new_version(repo)
        self.assertTrue(self.update(root)["changed"])
        (root / PROJECT).write_text(MINE)
        asked = self.go_back(root)
        self.assertEqual((asked["ok"], asked["needsChoice"]), (False, True))
        done = self.go_back(root, choice="keep_both", expect=asked["expect"])
        self.assertEqual((Path(done["remix"]) / PROJECT).read_text(), MINE)
        self.assertEqual((root / PROJECT).read_text(), first)
