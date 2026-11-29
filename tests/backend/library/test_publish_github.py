"""Reading GitHub through gh (backend/library/publish_github.py), the repository a first publish suggests
(publish.suggested_repo), and the game id's lock a publish waits for only so long (install_locks.id_lock).

Run alone: python -m unittest tests.backend.library.test_publish_github
"""

import sys
import tempfile
import threading
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import install_locks, publish, publish_github  # noqa: E402 - the repository root goes first
from tests.backend.library.publish_fakes import ACCOUNT, REPO, TOKEN, PublishBase  # noqa: E402
from tests.support import isolated_home  # noqa: E402


class Identity(PublishBase):
    def test_the_account_is_read_once_with_its_own_token(self):
        account = publish_github.identity()
        self.assertEqual((account.id, account.login, account.name), (4242, "pixel-maker", "Pixel Maker"))
        self.assertEqual(account.email, "4242+pixel-maker@users.noreply.github.com")
        self.assertNotIn(TOKEN, repr(account))
        self.assertEqual(account.public(), {"installed": True, "signedIn": True, **ACCOUNT})

    def test_an_account_gh_cannot_vouch_for_is_refused(self):
        for body, code in (
            ({"id": 0, "login": "x"}, "GITHUB_UNAVAILABLE"),
            ({"id": 1, "login": "-x"}, "GITHUB_UNAVAILABLE"),
        ):
            self.fixture["api"]["user"] = {"status": 200, "body": body}
            self.write_fixture()
            with self.assertRaises(publish_github.GitHubError) as caught:
                publish_github.identity()
            self.assertEqual(caught.exception.code, code)
        self.fixture["api"]["user"] = {"status": 401, "body": {"message": "Bad credentials"}}
        self.write_fixture()
        with self.assertRaises(publish_github.GitHubError) as caught:
            publish_github.identity()
        self.assertEqual((caught.exception.code, caught.exception.status), ("GH_SIGNED_OUT", 401))

    def test_a_repository_is_found_missing_or_unknown_never_guessed(self):
        account = publish_github.identity()
        self.assertEqual(publish_github.repository(account, REPO), {"state": "missing"})
        self.github_repo(branch="trunk")
        found = publish_github.repository(account, REPO)
        self.assertEqual(
            (found["state"], found["defaultBranch"], found["canPush"], found["id"]), ("found", "trunk", True, 77)
        )
        self.github_repo(status=429, headers={"X-RateLimit-Remaining": "0", "X-RateLimit-Reset": "1"}, empty_bare=False)
        self.assertEqual(publish_github.repository(account, REPO), {"state": "unknown", "status": 429, "retryAfter": 0})
        self.fixture["api"][f"repos/{REPO}"] = {"broken": "connection reset"}
        self.write_fixture()
        self.assertEqual(publish_github.repository(account, REPO)["state"], "unknown")
        body = {"id": 5, "full_name": REPO, "owner": {"login": "pixel-maker", "type": "User"},
                "default_branch": "--upload-pack=x"}  # fmt: skip
        self.fixture["api"][f"repos/{REPO}"] = {"status": 200, "body": body}
        self.write_fixture()
        self.assertIsNone(publish_github.repository(account, REPO)["defaultBranch"], "a branch git could misread")


class Names(unittest.TestCase):
    def test_repository_names(self):
        for good in ("pixel-maker/Space-Game", "a/b.c_d-e", "A1/x"):
            self.assertTrue(publish_github.valid_repo(good), good)
        for bad in ("pixel-maker", "a/b/c", "-a/b", "a/..", "a/b.git", "a/b c", "a/", None, "a--/b"):
            self.assertFalse(publish_github.valid_repo(bad), bad)

    def test_a_suggestion_is_the_title_spaced_with_dashes_or_the_folder_or_a_fallback(self):
        self.assertEqual(publish.suggested_repo("ada", "Space Game: Redux!", Path("x")), "ada/Space-Game-Redux")
        self.assertEqual(publish.suggested_repo("ada", "  ✨  ", Path("/games/Moon Base")), "ada/Moon-Base")
        self.assertEqual(publish.suggested_repo("ada", "✨", Path("/games/✨")), "ada/chromatic-game")

    def test_public_names_are_one_line_and_never_an_email(self):
        self.assertEqual(publish_github.clean_name("  Pixel   Maker "), "Pixel Maker")
        for bad in ("pm@example.invalid", "", "x" * 101, None, 3, "a\x00b"):
            self.assertIsNone(publish_github.clean_name(bad), bad)

    def test_errors_never_carry_a_token(self):
        text = publish_github.scrub(f"fatal: {TOKEN} and ghp_{'a' * 36} refused", TOKEN)
        self.assertNotIn(TOKEN, text)
        self.assertNotIn("ghp_", text)


class BoundedLock(unittest.TestCase):
    def setUp(self):
        isolated_home(self)  # every id lock holds the factory reset off through the run folder's changes.lock

    def test_a_publish_waits_for_the_games_lock_only_so_long(self):
        with tempfile.TemporaryDirectory() as games:
            held, release = threading.Event(), threading.Event()

            def other():
                with install_locks.id_lock(Path(games), "ab" * 16):
                    held.set()
                    release.wait(10)

            thread = threading.Thread(target=other)
            thread.start()
            held.wait(10)
            try:
                with self.assertRaises(install_locks.SwapError) as caught:
                    with install_locks.id_lock(Path(games), "ab" * 16, wait=0.2):
                        pass
                self.assertEqual(caught.exception.code, "GAME_BUSY")
            finally:
                release.set()
                thread.join()
            with install_locks.id_lock(Path(games), "ab" * 16, wait=0.2):
                pass


if __name__ == "__main__":
    unittest.main()
