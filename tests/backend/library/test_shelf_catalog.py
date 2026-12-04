"""The Games catalog reads build payloads for only the first native cards."""

import unittest
from unittest.mock import Mock, patch

from backend.library import games, rpcs, shelf
from tests.support import direct_receipt, isolated_home, make_installed_game, make_library_game, record_build


class ShelfCatalog(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        ctx = Mock()
        ctx.get_config.return_value = False
        self.read = rpcs.rpc_games(ctx)

    def test_catalog_preserves_membership_and_checks_a_sorted_prefix(self):
        def direct(title):
            identifier, root = make_library_game(self.home, title, web=False)
            record_build(root, directPlayer=direct_receipt(root))
            return identifier, root

        deferred, root = direct("Oldest")
        downloaded, _ = make_installed_game(self.home)
        direct("Newer")
        direct("Newest")
        with (
            patch.object(games, "FIRST_CARDS_PER_SECTION", 2),
            patch.object(shelf, "artifacts_for", wraps=shelf.artifacts_for) as artifacts,
        ):
            catalog = self.read({"summary": True, "catalog": True})
            self.assertTrue(catalog["ok"], catalog)
            self.assertEqual(artifacts.call_count, 3)
            self.assertEqual(catalog["unavailable"], [])

            full = self.read({"summary": True})
            self.assertEqual([game["id"] for game in full["games"]], [game["id"] for game in catalog["games"]])
            self.assertEqual(catalog["games"][:-1], full["games"][:-1])
            self.assertIn(downloaded, {game["id"] for game in catalog["games"]})
            tail = catalog["games"][-1]
            self.assertEqual((tail["id"], tail["state"], tail["rom"], tail["web"]), (deferred, "unchecked", None, None))
            self.assertIn("buildId", full["games"][-1]["web"])

            (root / "build/game.gbc").unlink()
            after = self.read({"summary": True, "catalog": True})
            self.assertEqual(after["games"][-1]["state"], "unbuilt")

    def test_small_catalog_and_legacy_reads_keep_the_complete_shape(self):
        make_library_game(self.home)
        catalog = self.read({"summary": True, "catalog": True})
        self.assertTrue(catalog["ok"], catalog)
        self.assertEqual(catalog, self.read({"summary": True}))
        legacy = self.read({"catalog": True})
        self.assertEqual(legacy, self.read({}))
        self.assertIn("thumb", legacy["games"][0])
