"""Updating, going back and remixing a game written in C: the same flows as a GB Studio game's, and a game keeps its
kind (``KIND_DIFFERS`` before anything moves)."""

import json
import shutil
from pathlib import Path

from backend.catalog import descriptors, game_card, layout, ownership, project, release
from backend.catalog.install import install_previous
from backend.library.install import installs
from tests.backend.library.install.test_installs import Base
from tests.support import commit_all, make_game_repo


def folder_bytes(root: Path) -> dict:
    return {
        path.relative_to(root).as_posix(): path.read_bytes()
        for path in sorted(Path(root).rglob("*"))
        if path.is_file() and path.name != game_card.LOCK_FILE
    }


def reshape(folder: Path, kind: str, source: bool) -> None:
    """``folder``'s game as one of ``kind``: its card's kind and format, with that kind's source or none."""
    for path in [*folder.glob("*.gbsproj"), folder / "gbdk.json"]:
        path.unlink(missing_ok=True)
    for name in ("src", "project"):
        shutil.rmtree(folder / name, ignore_errors=True)
    card = {key: value for key, value in json.loads((folder / "game.json").read_text()).items() if key != "kind"}
    card.update({"kind": "gbdk", "format": 2} if kind == "gbdk" else {"format": 1})
    (folder / "game.json").write_text(json.dumps(card))
    if source and kind == "gbdk":
        (folder / "src").mkdir()
        (folder / "src" / "main.c").write_text("void main(void) {}\n")
        (folder / "gbdk.json").write_text("{}")
    elif source:
        (folder / "project").mkdir()
        (folder / "project" / "scene.gbsres").write_text("{}")
        (folder / "space-game.gbsproj").write_text(json.dumps({"name": "Space Game"}))


class Kept(Base):
    def assert_kept(self, root, step):
        before = folder_bytes(root)
        slot = install_previous.previous(root)
        error = self.refused("KIND_DIFFERS", step)
        self.assertIn("a game keeps its kind", error.message)
        self.assertEqual(folder_bytes(root), before)
        self.assertEqual(install_previous.previous(root), slot)
        self.assertEqual([name for name in self.games.iterdir() if name.name.startswith(".install-")], [])


class CUpdate(Kept):
    def c_game(self, **options):
        repo, link = make_game_repo(self.repos, name="dot-run", c=True, **options)
        root = Path(self.install(link)["root"])
        return repo, root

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

    def test_a_game_alone_keeps_the_kind_its_card_came_with(self):
        repo, root = self.c_game()
        card = self.card(repo)
        card.pop("kind")
        (repo / "game.json").write_text(json.dumps({**card, "format": 1}))
        self.new_version(repo)
        self.assert_kept(root, lambda: self.update(root))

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


class KindFirst(Kept):
    """Update and Go back compare the kinds before they need the incoming version's source or offer a choice: each
    direction, the incoming version with its source and with its ROM alone, the installed game edited or not."""

    CASES = [
        (kind, source, edited) for kind in ("gbdk", "gbstudio") for source in (True, False) for edited in (False, True)
    ]

    def installed(self, index, kind):
        name = f"kind-{index}"
        repo, link = make_game_repo(
            self.repos, name=name, source=True, c=kind == "gbdk", identifier=f"{index:02x}" * 16
        )
        return repo, Path(self.install(link)["root"])

    def edit(self, root):
        (root / "art").mkdir(exist_ok=True)
        (root / "art" / "mine.png").write_bytes(b"mine")
        self.assertIs(release.local_edits(root), True)

    def test_an_update_to_the_other_kind_is_refused_before_source_or_a_choice(self):
        for index, (kind, source, edited) in enumerate(self.CASES):
            with self.subTest(installed=kind, source=source, edited=edited):
                repo, root = self.installed(index + 1, kind)
                if edited:
                    self.edit(root)
                reshape(repo, "gbstudio" if kind == "gbdk" else "gbdk", source)
                self.new_version(repo)
                self.assert_kept(root, lambda root=root: self.update(root))

    def test_go_back_to_the_other_kind_is_refused_before_a_choice(self):
        for index, (kind, source, edited) in enumerate(self.CASES):
            with self.subTest(installed=kind, source=source, edited=edited):
                repo, root = self.installed(index + 1, kind)
                self.new_version(repo)
                self.assertTrue(self.update(root)["changed"])
                slot = Path(install_previous.previous(root)["folder"])
                other = "gbstudio" if kind == "gbdk" else "gbdk"
                reshape(slot, other, source)
                layout.write_state(slot, layout.INSTALL_FILE, {**release.installed(slot), "kind": other})
                self.assertIsNotNone(install_previous.previous(root))
                if edited:
                    self.edit(root)
                slot_before = folder_bytes(slot)
                self.assert_kept(
                    root, lambda root=root: installs.go_back(root, workers=self.workers, registry=self.registry)
                )
                self.assertEqual(folder_bytes(slot), slot_before)

    def test_the_install_record_decides_the_kind_of_a_game_the_user_added_source_to(self):
        repo, link = make_game_repo(self.repos, name="alone")
        root = Path(self.install(link)["root"])
        (root / "gbdk.json").write_text("{}")
        (root / "src").mkdir()
        (root / "src" / "main.c").write_text("void main(void) {}\n")
        self.assertEqual(project.game_kind(root), "gbdk")
        reshape(repo, "gbdk", False)
        self.new_version(repo)
        self.assert_kept(root, lambda: self.update(root))
        reshape(repo, "gbstudio", False)
        self.new_version(repo, version="0.3.0")
        self.assertTrue(self.update(root)["needsChoice"])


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
