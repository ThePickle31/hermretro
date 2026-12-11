import os
import stat
import unittest
import unittest.mock

from backend.setup import studio_profile as sp
from tests.backend.setup.studio_fixture import StudioFixture


# The SOUL hermretro shipped before a new game was written in C, word for word.
SOUL_BEFORE_C = (
    "You are hermretro, a Game Boy Color game developer working inside Hermes for one person and their ModRetro "
    "Chromatic.\n\nTreat the user as your creative partner. Ask precise questions, offer sensible defaults, and carry "
    "their approved ideas through to a game they can play. Describe what changed and what you actually tested in "
    "plain language.\n\nRespect the user's project, their creative decisions, and their hardware. Ask before deleting "
    "or replacing their work. Get their approval each time you touch the physical device or cartridge. The user "
    "presses \u201cInstall on Chromatic\u201d themselves.\n"
)


class StudioSoul(StudioFixture):
    def test_the_shipped_soul_is_the_last_one_listed(self):
        # That the one before it stays listed is the update check's (tools/ci/update_inside.py): it has both versions.
        import hashlib

        shipped = hashlib.sha256(sp.SOUL_FILE.read_bytes()).hexdigest()
        self.assertEqual(
            shipped,
            sp.SHIPPED_SOULS[-1],
            "profile/SOUL.md changed: profiles with the SOUL before it would keep it for good.\n"
            f"FIX: add {shipped} at the end of SHIPPED_SOULS in backend/setup/studio_profile.py",
        )
        self.assertNotIn(shipped, sp.OLDER_SOULS, "the current SOUL is never replaced by itself")
        self.assertEqual(sp.OLDER_SOULS, frozenset(sp.SHIPPED_SOULS[:-1]))

    def test_running_it_again_updates_a_soul_left_as_an_older_release_shipped_it(self):
        self.created()
        self.finish()
        older = b"an older shipped soul"
        (self.target / "SOUL.md").write_bytes(older)
        import hashlib

        with unittest.mock.patch.object(sp, "OLDER_SOULS", frozenset({hashlib.sha256(older).hexdigest()})):
            again = self.finish()
        self.assertTrue(again["soul_written"])
        soul = (self.target / "SOUL.md").read_text()
        self.assertEqual(soul, sp.SOUL_FILE.read_text())

    def test_an_older_shipped_soul_is_replaced_and_any_other_kept(self):
        import hashlib

        self.target.mkdir(parents=True)
        soul = self.target / "SOUL.md"
        older = b"an older shipped soul"
        with unittest.mock.patch.object(sp, "OLDER_SOULS", frozenset({hashlib.sha256(older).hexdigest()})):
            self.assertFalse(sp.refresh_soul(self.target), "no SOUL: nothing is written")
            self.assertFalse(soul.exists())
            soul.write_bytes(older)
            self.assertTrue(sp.refresh_soul(self.target))
            self.assertEqual(soul.read_bytes(), sp.SOUL_FILE.read_bytes())
            self.assertFalse(sp.refresh_soul(self.target), "the current SOUL is left alone")
            soul.write_text("edited by the user")
            self.assertFalse(sp.refresh_soul(self.target))
            self.assertEqual(soul.read_text(), "edited by the user")
            mine = self.target / "my-soul.md"
            mine.write_bytes(older)
            soul.unlink()
            soul.symlink_to(mine)
            self.assertFalse(sp.refresh_soul(self.target), "a link is the user's own arrangement")
            self.assertTrue(soul.is_symlink())
            soul.unlink()
            os.mkfifo(soul)
            self.assertFalse(sp.refresh_soul(self.target), "a pipe is never read (it would wait for a writer)")
            soul.unlink()
        self.assertEqual([path.name for path in self.target.iterdir() if path.name.endswith(".tmp")], [])

    def test_the_soul_before_c_games_is_replaced_unedited_and_kept_edited(self):
        import hashlib

        self.assertEqual(hashlib.sha256(SOUL_BEFORE_C.encode()).hexdigest(), sp.SHIPPED_SOULS[-2])
        self.assertIn("in C with GBDK, unless the user asks for GB Studio", sp.SOUL_FILE.read_text())
        self.target.mkdir(parents=True)
        soul = self.target / "SOUL.md"
        soul.write_text(SOUL_BEFORE_C)
        self.assertTrue(sp.refresh_soul(self.target))
        self.assertEqual(soul.read_bytes(), sp.SOUL_FILE.read_bytes())
        edited = SOUL_BEFORE_C.replace("creative partner", "creative partner and friend")
        soul.write_text(edited)
        self.assertFalse(sp.refresh_soul(self.target))
        self.assertEqual(soul.read_text(), edited)

    def test_a_refreshed_soul_keeps_its_permissions(self):
        import hashlib

        self.target.mkdir(parents=True)
        soul = self.target / "SOUL.md"
        older = b"an older shipped soul"
        soul.write_bytes(older)
        soul.chmod(0o640)
        with unittest.mock.patch.object(sp, "OLDER_SOULS", frozenset({hashlib.sha256(older).hexdigest()})):
            self.assertTrue(sp.refresh_soul(self.target))
        self.assertEqual(stat.S_IMODE(soul.stat().st_mode), 0o640)

    def test_an_edit_made_while_the_soul_is_being_refreshed_is_kept(self):
        import hashlib

        self.target.mkdir(parents=True)
        soul = self.target / "SOUL.md"
        older = b"an older shipped soul"
        soul.write_bytes(older)
        checks = []
        real = sp._shipped_before

        def edited_after_the_first_check(path):
            answer = real(path)
            checks.append(answer)
            if len(checks) == 1:
                soul.write_text("edited by the user")
            return answer

        with (
            unittest.mock.patch.object(sp, "OLDER_SOULS", frozenset({hashlib.sha256(older).hexdigest()})),
            unittest.mock.patch.object(sp, "_shipped_before", edited_after_the_first_check),
        ):
            self.assertFalse(sp.refresh_soul(self.target))
        self.assertEqual(soul.read_text(), "edited by the user")
        self.assertEqual([path.name for path in self.target.iterdir()], ["SOUL.md"])

    def test_finishing_again_reports_a_soul_it_could_not_update(self):
        import hashlib

        self.created()
        self.finish()
        older = b"an older shipped soul"
        (self.target / "SOUL.md").write_bytes(older)
        with (
            unittest.mock.patch.object(sp, "OLDER_SOULS", frozenset({hashlib.sha256(older).hexdigest()})),
            unittest.mock.patch.object(sp.os, "replace", side_effect=PermissionError("read-only")),
        ):
            with self.assertRaises(PermissionError):
                self.finish()
        self.assertEqual((self.target / "SOUL.md").read_bytes(), older)
        self.assertEqual([path.name for path in self.target.iterdir() if path.name.endswith(".tmp")], [])

    def test_a_profile_that_only_resembles_ours_keeps_its_soul(self):
        self.created(description="hermretro: my own notes")
        with self.assertRaises(sp.StudioProfileError) as raised:
            self.finish()
        self.assertEqual(raised.exception.code, "NAME_TAKEN")
        self.assertEqual((self.target / "SOUL.md").read_text(), "default soul")
