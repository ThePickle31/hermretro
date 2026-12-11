"""Updating, going back and remixing a game written in C: the same flows as a GB Studio game's, and a game keeps its
kind (``KIND_DIFFERS`` before anything moves)."""

import json
import shutil
from pathlib import Path

from backend.library import descriptors, game_card, layout, ownership, project, release
from backend.library.install import install_previous, installs
from tests.backend.library.install.test_installs import Base
from tests.support import commit_all, make_game_repo


def folder_bytes(root: Path) -> dict:
    return {
        path.relative_to(root).as_posix(): path.read_bytes()
        for path in sorted(Path(root).rglob("*"))
        if path.is_file() and path.name != game_card.LOCK_FILE
    }


class CUpdate(Base):
    def c_game(self, **options):
        repo, link = make_game_repo(self.repos, name="dot-run", c=True, **options)
        root = Path(self.install(link)["root"])
        return repo, root

    def as_gb_studio(self, repo):
        """The next version in ``repo`` is a GB Studio game."""
        (repo / "gbdk.json").unlink(missing_ok=True)
        shutil.rmtree(repo / "src", ignore_errors=True)
        (repo / "project").mkdir(exist_ok=True)
        (repo / "project" / "scene.gbsres").write_text("{}")
        (repo / "space-game.gbsproj").write_text(json.dumps({"name": "Space Game"}))
        card = self.card(repo)
        card.pop("kind")
        card.pop("format")
        (repo / "game.json").write_text(json.dumps(card))

    def assert_kept(self, root, step):
        before = folder_bytes(root)
        slot = install_previous.previous(root)
        error = self.refused("KIND_DIFFERS", step)
        self.assertIn("a game keeps its kind", error.message)
        self.assertEqual(folder_bytes(root), before)
        self.assertEqual(install_previous.previous(root), slot)
        self.assertEqual([name for name in self.games.iterdir() if name.name.startswith(".install-")], [])

    def test_a_c_game_updates_to_its_next_version(self):
        repo, root = self.c_game(source=True)
        (root / "build" / "game.gbc.debug").mkdir()
        (root / "build" / "game.gbc.debug" / "game.noi").write_text("this computer's build")
        (repo / "src" / "main.c").write_text("void main(void) { int next; }\n")
        head = self.new_version(repo)
        updated = self.update(root)
        self.assertEqual((updated["changed"], updated["commit"]), (True, head))
        self.assertEqual(self.card(root)["gameVersion"], "0.2.0")
        self.assertEqual((root / "src" / "main.c").read_text(), "void main(void) { int next; }\n")
        self.assertEqual(project.game_kind(root), "gbdk")
        self.assertFalse((root / "build" / "game.gbc.debug").exists())
        slot = Path(install_previous.previous(root)["folder"])
        self.assertEqual((slot / "build" / "game.gbc.debug" / "game.noi").read_text(), "this computer's build")

    def test_an_update_to_a_gb_studio_version_is_refused_before_anything_moves(self):
        repo, root = self.c_game(source=True)
        self.as_gb_studio(repo)
        self.new_version(repo)
        self.assert_kept(root, lambda: self.update(root))

    def test_a_gb_studio_game_never_updates_to_a_c_version(self):
        repo, link = make_game_repo(self.repos, name="space-game", source=True)
        root = Path(self.install(link)["root"])
        (repo / "space-game.gbsproj").unlink()
        shutil.rmtree(repo / "project")
        (repo / "gbdk.json").write_text("{}")
        (repo / "src").mkdir()
        (repo / "src" / "main.c").write_text("void main(void) {}\n")
        self.write_card(repo, kind="gbdk", format=2)
        self.new_version(repo)
        self.assert_kept(root, lambda: self.update(root))

    def test_a_game_alone_keeps_the_kind_its_card_came_with(self):
        repo, root = self.c_game()
        card = self.card(repo)
        card.pop("kind")
        (repo / "game.json").write_text(json.dumps({**card, "format": 1}))
        self.new_version(repo)
        self.assert_kept(root, lambda: self.update(root))

    def test_go_back_to_a_version_of_the_other_kind_is_refused(self):
        repo, root = self.c_game(source=True)
        self.new_version(repo)
        self.update(root)
        slot = Path(install_previous.previous(root)["folder"])
        self.as_gb_studio(slot)
        layout.write_state(slot, layout.INSTALL_FILE, {**release.installed(slot), "kind": "gbstudio"})
        self.assertIsNotNone(install_previous.previous(root))
        slot_before = folder_bytes(slot)
        self.assert_kept(root, lambda: installs.go_back(root, workers=self.workers, registry=self.registry))
        self.assertEqual(folder_bytes(slot), slot_before)

    def test_go_back_of_a_c_game(self):
        repo, root = self.c_game(source=True)
        first = release.installed(root)["commit"]
        (repo / "src" / "main.c").write_text("void main(void) { int next; }\n")
        self.new_version(repo)
        self.update(root)
        back = installs.go_back(root, workers=self.workers, registry=self.registry)
        self.assertEqual((back["changed"], back["commit"]), (True, first))
        self.assertEqual((root / "src" / "main.c").read_text(), "void main(void) {}\n")
        self.assertEqual(self.card(root)["gameVersion"], "0.1.0")
        self.assertIsNone(install_previous.previous(root))

    def test_a_remix_of_a_c_game_is_a_c_game_of_the_users_own(self):
        repo, root = self.c_game(source=True)
        identity = layout.game_identity(root)
        (root / "src" / "main.c").write_text("void main(void) { int mine; }\n")
        self.new_version(repo)
        asked = self.update(root)
        self.assertTrue(asked["needsChoice"])
        done = self.update(root, choice="keep_both", expect=asked["expect"])
        remix = Path(done["remix"])
        self.assertEqual((remix / "src" / "main.c").read_text(), "void main(void) { int mine; }\n")
        self.assertEqual((project.game_kind(remix), self.card(remix)["kind"], self.card(remix)["format"]),
                         ("gbdk", "gbdk", 2))  # fmt: skip
        self.assertNotEqual(layout.game_identity(remix), identity)
        self.assertIsNone(release.installed(remix))
        self.assertIsNotNone(release.imported(remix))
        self.assertTrue(ownership.editable(remix))
        self.assertTrue(ownership.chat_allowed(remix))
        self.assertTrue(descriptors.is_project_file(remix / "gbdk.json"), "the broker selects it by its gbdk.json")
        self.assertEqual(self.registry.game_for_root(str(remix))["kind"], "gbdk")
        self.assertEqual(self.card(root)["gameVersion"], "0.2.0")
        self.assertEqual(project.game_kind(root), "gbdk")

    def test_a_kind_mismatch_is_refused_whatever_the_user_chooses(self):
        repo, root = self.c_game(source=True)
        (root / "src" / "main.c").write_text("void main(void) { int mine; }\n")
        self.as_gb_studio(repo)
        self.new_version(repo)
        asked = self.update(root)
        self.assert_kept(root, lambda: self.update(root, choice="keep_both", expect=asked["expect"]))


class LocalEdits(Base):
    """An installed C game with its source, edited here in each place its source lives: an update and a Go back ask
    before they replace it, and Keep both keeps the edit in the remix."""

    EDITS = {
        "gbdk.json": lambda root: (root / "gbdk.json").write_text(json.dumps({"name": "Mine", "saveKiB": 8})),
        "src/": lambda root: (root / "src" / "mine.c").write_text("int mine;\n"),
        "assets/": lambda root: (root / "assets" / "tiles.bin").write_bytes(b"mine"),
        "art/": lambda root: (root / "art" / "hero.png").write_bytes(b"mine"),
    }

    def installed(self, name):
        repo, link = make_game_repo(self.repos, name=name, source=True, c=True, identifier=f"{len(name):02x}" * 16)
        for name in ("assets/tiles.bin", "art/hero.png"):
            (repo / name).parent.mkdir()
            (repo / name).write_bytes(b"theirs")
        commit_all(repo, "assets and art")
        root = Path(self.install(link)["root"])
        self.assertIs(release.local_edits(root), False)
        return repo, root

    def test_an_update_asks_and_keep_both_keeps_the_edit(self):
        for index, (place, edit) in enumerate(self.EDITS.items()):
            with self.subTest(place):
                repo, root = self.installed("u" * (index + 1))
                edit(root)
                mine = folder_bytes(root)
                self.assertIs(release.local_edits(root), True)
                self.new_version(repo)
                asked = self.update(root)
                self.assertEqual((asked["ok"], asked["needsChoice"]), (False, True))
                self.assertEqual(folder_bytes(root), mine)
                remix = Path(self.update(root, choice="keep_both", expect=asked["expect"])["remix"])
                kept = folder_bytes(remix)
                for name, data in mine.items():
                    if name.startswith(place):
                        self.assertEqual(kept[name], data, name)

    def test_go_back_asks_and_keep_both_keeps_the_edit(self):
        for index, (place, edit) in enumerate(self.EDITS.items()):
            with self.subTest(place):
                repo, root = self.installed("g" * (index + 1))
                self.new_version(repo)
                self.assertTrue(self.update(root)["changed"])
                edit(root)
                mine = folder_bytes(root)
                asked = installs.go_back(root, workers=self.workers, registry=self.registry)
                self.assertEqual((asked["ok"], asked["needsChoice"]), (False, True))
                self.assertEqual(folder_bytes(root), mine)
                done = installs.go_back(
                    root, workers=self.workers, registry=self.registry, choice="keep_both", expect=asked["expect"]
                )
                kept = folder_bytes(Path(done["remix"]))
                for name, data in mine.items():
                    if name.startswith(place):
                        self.assertEqual(kept[name], data, name)
