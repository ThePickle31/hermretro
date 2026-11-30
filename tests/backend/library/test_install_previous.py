"""Going back to the previous version of a downloaded game (backend/library/install_update.py ``go_back``,
install_previous.py): what it restores, the choices for an edited copy, NO_PREVIOUS, and that a failed go back never
leaves the user's files in a slot a later update deletes.

Run alone: python -m unittest tests.backend.library.test_install_previous
"""

import hashlib
import os
import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import install_previous, install_swap, install_updates, installs, layout, release, shelf  # noqa: E402
from backend.library.freshness import source_digest  # noqa: E402 - the repository root goes on sys.path first
from backend.system import capture_lock  # noqa: E402
from tests.backend.library.swap_fixture import files_everywhere  # noqa: E402
from tests.backend.library.test_installs import Base  # noqa: E402
from tests.support import make_game_repo  # noqa: E402


class GoingBack(Base):
    def updated(self, *, source=True, build=None):
        """A game installed at 0.1.0 (with ``build`` as its library build record), then updated to 0.2.0."""
        repo, link = make_game_repo(self.repos, source=source)
        root = Path(self.install(link)["root"])
        (root / "docs").mkdir()
        (root / "docs" / "plan.md").write_text("plan")
        self.first = dict(release.installed(root))
        if build is not None:
            self.registry.upsert(str(root), build=build(root))
        self.new_version(repo)
        self.second = self.update(root)["commit"]
        return repo, root

    def go_back(self, root, **options):
        return installs.go_back(root, workers=self.workers, registry=self.registry, **options)

    def entry(self, root):
        return self.registry.game_for_root(str(root))

    def test_go_back_restores_the_previous_version_and_keeps_the_users_files(self):
        _, root = self.updated(
            build=lambda root: {"t": 1, "ok": True, "sha256": self.rom_sha(root), "sources": source_digest(root)}
        )
        built = self.entry(root).get("lastBuild")
        self.assertIsNone(built)  # the update made the library forget the old build
        done = self.go_back(root)
        self.assertTrue(done["changed"])
        record = release.installed(root)
        self.assertEqual((record["commit"], record["fingerprint"]), (self.first["commit"], self.first["fingerprint"]))
        self.assertEqual(self.card(root)["gameVersion"], "0.1.0")
        self.assertEqual((root / "docs" / "plan.md").read_text(), "plan")
        self.assertEqual(self.entry(root)["lastBuild"]["sha256"], self.rom_sha(root))  # its build record is back
        self.assertFalse((root / ".hermretro" / layout.SLOT_FILE).exists())
        self.assertIsNone(shelf.installed_from(root)["previous"])  # going back runs one way
        self.assertFalse(install_previous.slot_folder(self.games, "ab" * 16).exists())

    def test_a_build_record_of_other_sources_is_not_given_back(self):
        _, root = self.updated(
            build=lambda root: {"t": 1, "ok": True, "sha256": self.rom_sha(root), "sources": "other"}
        )
        self.go_back(root)
        self.assertNotIn("lastBuild", self.entry(root))

    def test_after_going_back_the_update_shows_at_once(self):
        _, root = self.updated(source=False)
        self.go_back(root)
        self.assertEqual(
            install_updates.update_info(root), {"available": True, "version": "0.1.0", "remoteVersion": "0.2.0"}
        )

    def test_a_game_never_updated_has_no_previous_version(self):
        _, link = make_game_repo(self.repos)
        root = Path(self.install(link)["root"])
        self.refused("NO_PREVIOUS", lambda: self.go_back(root))

    def test_a_previous_version_of_another_mode_or_without_its_rom_is_none(self):
        _, root = self.updated()
        record = release.installed(root)
        layout.write_state(root, layout.INSTALL_FILE, {**record, "mode": "game"})  # its source deleted since
        self.refused("NO_PREVIOUS", lambda: self.go_back(root))
        layout.write_state(root, layout.INSTALL_FILE, record)
        slot = install_previous.slot_folder(self.games, "ab" * 16)
        (slot / "build" / "game.gbc").unlink()  # a previous version the shell cannot play
        self.refused("NO_PREVIOUS", lambda: self.go_back(root))

    def test_an_edited_copy_asks_and_each_choice_does_what_it_says(self):
        _, root = self.updated()
        (root / "project" / "scene.gbsres").write_text('{"mine": true}')
        asked = self.go_back(root)
        self.assertEqual((asked["needsChoice"], asked["expect"]["previous"]), (True, self.first["commit"]))
        self.assertFalse(self.go_back(root, choice="keep_mine")["changed"])
        self.assertEqual((root / "project" / "scene.gbsres").read_text(), '{"mine": true}')
        done = self.go_back(root, choice="keep_both", expect=asked["expect"])
        remix = Path(done["remix"])
        self.assertEqual((remix / "project" / "scene.gbsres").read_text(), '{"mine": true}')
        self.assertEqual(release.imported(remix)["commit"], self.second)  # the version it was edited from
        self.assertEqual(release.installed(root)["commit"], self.first["commit"])
        self.assertFalse(install_previous.slot_folder(self.games, "ab" * 16).exists())

    def test_take_theirs_goes_back_and_drops_the_edits(self):
        _, root = self.updated()
        (root / "project" / "scene.gbsres").write_text('{"mine": true}')
        asked = self.go_back(root)
        self.go_back(root, choice="take_theirs", expect=asked["expect"])
        self.assertIs(release.local_edits(root), False)
        self.assertEqual(release.installed(root)["commit"], self.first["commit"])

    def test_a_choice_for_another_previous_version_is_refused(self):
        _, root = self.updated()
        (root / "project" / "scene.gbsres").write_text('{"mine": true}')
        asked = self.go_back(root)
        expect = {**asked["expect"], "previous": "f" * 40}
        self.refused("CHANGED", lambda: self.go_back(root, choice="take_theirs", expect=expect))

    def test_a_failed_go_back_keeps_the_users_files_out_of_the_slot(self):
        _, root = self.updated()
        real_rename = os.rename

        def rename(source, target):  # the swap fails, and so does putting the game back
            if Path(target) == root and Path(source).name in ("incoming", "previous"):
                raise OSError("disk error")
            return real_rename(source, target)

        with mock.patch.object(install_swap.os, "rename", side_effect=rename):
            failed = self.refused("RECOVERY_NEEDED", lambda: self.go_back(root))
        kept = Path(failed.details["kept"])
        self.assertEqual((kept / "incoming" / "docs" / "plan.md").read_text(), "plan")  # in the change's folder
        self.assertFalse(install_previous.slot_folder(self.games, "ab" * 16).exists())
        self.assertEqual(files_everywhere(self.games, "plan"), 1)

    def test_unavailable_capture_lock_leaves_the_previous_version_for_retry(self):
        _, root = self.updated()
        with mock.patch.object(capture_lock, "_lock_file", side_effect=OSError("disk full")):
            with self.assertRaisesRegex(OSError, "disk full"):
                install_swap.restore(root, self.registry, build=lambda _root: None)
        self.assertEqual(release.installed(root)["commit"], self.second)
        self.assertEqual(install_previous.previous(root)["commit"], self.first["commit"])
        self.assertTrue(self.go_back(root)["changed"])

    def rom_sha(self, root):
        return hashlib.sha256((Path(root) / "build" / "game.gbc").read_bytes()).hexdigest()


if __name__ == "__main__":
    unittest.main()
