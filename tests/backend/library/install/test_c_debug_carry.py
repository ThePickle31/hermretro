from pathlib import Path

from backend.library.install import install_swap
from tests.backend.library.install.swap_fixture import FakeRegistry, SwapCase, tree


class DebugFolders(SwapCase):
    """A C build's symbols (``build/<rom>.debug/``) belong to the ROM beside them: a change never carries them."""

    def setUp(self):
        super().setUp()
        for rom in ("game.gbc", "game.gb"):
            (self.root / "build" / f"{rom}.debug").mkdir()
            (self.root / "build" / f"{rom}.debug" / "game.noi").write_text("old symbols")
        (self.root / "build" / "notes.txt").write_text("mine")

    def assert_fresh(self, files: dict, own: str | None = None):
        debug = {name: text for name, text in files.items() if ".debug/" in name}
        self.assertEqual(debug, {"build/game.gbc.debug/game.noi": own} if own else {})
        self.assertEqual(files["build/notes.txt"], "mine")

    def test_an_update_brings_the_new_versions_symbols_and_never_the_old_ones(self):
        install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
        self.assert_fresh(tree(self.root))

    def test_an_update_keeps_the_symbols_its_new_version_came_with(self):
        (self.staged / "build" / "game.gbc.debug").mkdir()
        (self.staged / "build" / "game.gbc.debug" / "game.noi").write_text("new symbols")
        result = install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
        self.assert_fresh(tree(self.root), own="new symbols")
        self.assertEqual(result["kept"], [])

    def test_go_back_never_carries_the_later_versions_symbols(self):
        self.make_slot()
        install_swap.restore(self.root, FakeRegistry(), build=lambda root: None)
        self.assert_fresh(tree(self.root))

    def test_a_remix_keeps_its_own_symbols_and_the_other_version_gets_none(self):
        result = install_swap.keep_both(self.root, FakeRegistry(), staged=self.staged)
        self.assertFalse(any(".debug/" in name for name in tree(self.root)))
        remix = tree(Path(result["remix"]))
        self.assertEqual(remix["build/game.gbc.debug/game.noi"], "old symbols")
