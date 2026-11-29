"""Knowing a downloaded game's newer version (backend/library/install_updates.py, install_git.remote_card): the floor
and one batch at a time, only successful observations, the newest one, the branch an observation is for, and the
version read from GitHub at exactly the commit.

Run alone: python -m unittest tests.backend.library.test_install_updates
"""

import fcntl
import io
import json
import shutil
import sys
import threading
import unittest
import urllib.error
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import install_git, install_locks, install_updates, installs  # noqa: E402 - the repository root goes on sys.path first
from backend.library.install_source import Source  # noqa: E402
from backend.system import paths  # noqa: E402
from tests.backend.library.test_installs import Base  # noqa: E402
from tests.support import git, make_game_repo  # noqa: E402


def run_batch(registry):
    """Start the batch and wait for its thread."""
    answer = install_updates.start(registry, allow_local=True)
    for thread in threading.enumerate():
        if thread.name == "hermretro-updates":
            thread.join()
    return answer


class Checking(Base):
    def installed(self, **game):
        repo, link = make_game_repo(self.repos, **game)
        return repo, Path(self.install(link)["root"])

    def entry(self, root):
        return install_updates.read()["ab" * 16]

    def test_a_new_commit_on_the_branch_shows_as_available(self):
        repo, root = self.installed()
        self.assertEqual(run_batch(self.registry), {"ok": True, "checking": True})
        self.assertFalse(install_updates.update_info(root)["available"])
        tip = self.new_version(repo)
        with mock.patch.object(install_updates, "FLOOR_SECONDS", -1):
            run_batch(self.registry)
        self.assertEqual(self.entry(root)["seen"]["commit"], tip)
        self.assertEqual(
            install_updates.update_info(root), {"available": True, "version": "0.1.0", "remoteVersion": None}
        )

    def test_a_failed_check_keeps_only_its_attempt_and_the_floor_holds(self):
        repo, root = self.installed()
        shutil.rmtree(repo)  # the remote is gone: an outage
        run_batch(self.registry)
        entry = self.entry(root)
        self.assertIsNone(entry["seen"])
        self.assertIsInstance(entry["attemptAt"], float)
        self.assertFalse(install_updates.update_info(root)["available"])  # a failed first check shows nothing
        self.assertEqual(run_batch(self.registry), {"ok": True, "checking": False})  # not due again yet
        self.assertEqual(self.entry(root)["attemptAt"], entry["attemptAt"])

    def test_one_batch_at_a_time(self):
        self.installed()
        with open(paths.library_dir() / install_updates.BATCH_LOCK, "a+") as held:
            fcntl.flock(held, fcntl.LOCK_EX)
            self.assertEqual(install_updates.start(self.registry, allow_local=True), {"ok": True, "checking": True})
        self.assertEqual(install_updates.read(), {})  # it started nothing

    def test_no_check_runs_while_the_factory_reset_deletes_the_games(self):
        self.installed()
        with install_locks.changes_paused():
            run_batch(self.registry)
        self.assertEqual(install_updates.read(), {})

    def test_the_newest_observation_wins_and_one_for_another_branch_is_dropped(self):
        _, root = self.installed()
        seen = {"canonical": self.canonical(root), "ref": "main", "commit": "b" * 40, "version": "0.3.0", "at": 20.0}
        self.assertTrue(install_updates.observe(root, seen))
        self.assertFalse(install_updates.observe(root, {**seen, "commit": "c" * 40, "at": 10.0}))  # an older one
        self.assertFalse(
            install_updates.observe(root, {**seen, "ref": "beta", "at": 30.0})
        )  # not the branch it follows
        self.assertEqual(self.entry(root)["seen"]["commit"], "b" * 40)

    def test_a_reviewed_update_on_another_branch_rebinds_the_entry_at_once(self):
        repo, root = self.installed()
        install_updates.observe(
            root, {"canonical": self.canonical(root), "ref": "main", "commit": "d" * 40, "version": None, "at": 1e12}
        )
        git(repo, "checkout", "-q", "-b", "beta")
        beta = self.new_version(repo, "0.5.0")
        source = {**json.loads((root / ".hermretro" / "install.json").read_text())["source"], "ref": "beta"}
        self.update(root, source=source, commit=beta)
        self.assertEqual((self.entry(root)["seen"]["ref"], self.entry(root)["seen"]["commit"]), ("beta", beta))
        self.assertFalse(install_updates.update_info(root)["available"])

    def test_going_back_to_another_branch_shows_its_update_after_that_branch_is_checked(self):
        repo, root = self.installed()
        main = self.new_version(repo)  # main is past the installed commit
        git(repo, "checkout", "-q", "-b", "beta")
        beta = self.new_version(repo, "0.5.0", fill=5)
        source = {**json.loads((root / ".hermretro" / "install.json").read_text())["source"], "ref": "beta"}
        self.update(root, source=source, commit=beta)  # a reviewed update on beta: the entry is beta's now
        installs.go_back(root, workers=self.workers, registry=self.registry)  # back to the main record
        self.assertEqual(
            install_updates.update_info(root), {"available": False, "version": "0.1.0", "remoteVersion": None}
        )
        with mock.patch.object(install_updates, "FLOOR_SECONDS", -1):
            run_batch(self.registry)  # main's check replaces beta's observation
        self.assertEqual(self.entry(root)["seen"]["commit"], main)
        self.assertTrue(install_updates.update_info(root)["available"])

    def test_an_update_past_the_one_seen_never_shows_a_downgrade(self):
        repo, root = self.installed()
        seen_tip = self.new_version(repo)
        with mock.patch.object(install_updates, "FLOOR_SECONDS", -1):
            run_batch(self.registry)
        self.assertEqual(self.entry(root)["seen"]["commit"], seen_tip)
        newest = self.new_version(repo, "0.3.0", fill=3)
        self.update(root)  # straight to 0.3.0
        self.assertEqual(self.entry(root)["seen"]["commit"], newest)
        self.assertFalse(install_updates.update_info(root)["available"])

    def test_a_check_that_saw_a_newer_commit_while_an_update_checked_out_is_kept(self):
        repo, root = self.installed()
        self.new_version(repo)
        real_checkout, newest = install_git.checkout, []

        def checkout(*args):
            real_checkout(*args)
            if not newest:  # the branch moves on, and a check sees it, after the update's fetch saw its tip
                newest.append(self.new_version(repo, "0.3.0", fill=3))
                with mock.patch.object(install_updates, "FLOOR_SECONDS", -1):
                    run_batch(self.registry)

        with mock.patch.object(install_git, "checkout", side_effect=checkout):
            self.update(root)
        self.assertEqual(self.entry(root)["seen"]["commit"], newest[0])
        self.assertTrue(install_updates.update_info(root)["available"])

    def test_a_check_that_saw_a_newer_commit_while_an_update_cloned_is_kept(self):
        repo, root = self.installed()
        self.new_version(repo)
        real_fetch, newest = install_git.fetch, []

        def fetch(*args):
            head = real_fetch(*args)  # the clone chose its tip; the branch moves on and a check sees it before it ends
            if not newest:
                newest.append(self.new_version(repo, "0.3.0", fill=3))
                with mock.patch.object(install_updates, "FLOOR_SECONDS", -1):
                    run_batch(self.registry)
            return head

        with mock.patch.object(install_git, "fetch", side_effect=fetch):
            self.update(root)
        self.assertEqual(self.entry(root)["seen"]["commit"], newest[0])
        self.assertTrue(install_updates.update_info(root)["available"])

    def test_an_update_that_read_the_tip_after_a_check_wins_over_it(self):
        repo, root = self.installed()
        self.new_version(repo)
        real_tip, newest = install_git.remote_commit, []

        def remote_commit(source):
            if not newest:  # a check sees the branch, then it moves on before the update reads its tip
                newest.append(None)  # the check's own read of the tip comes back here: let it through
                with mock.patch.object(install_updates, "FLOOR_SECONDS", -1):
                    run_batch(self.registry)
                newest[0] = self.new_version(repo, "0.3.0", fill=3)
            return real_tip(source)

        with mock.patch.object(install_git, "remote_commit", side_effect=remote_commit):
            self.update(root)
        self.assertEqual(self.entry(root)["seen"]["commit"], newest[0])
        self.assertFalse(install_updates.update_info(root)["available"], "never 0.3.0 → 0.2.0")

    def test_an_unreadable_cache_gives_no_update_field(self):
        _, root = self.installed()
        (paths.library_dir() / install_updates.CACHE).write_text("{not json")
        self.assertIsNone(install_updates.update_info(root))

    def canonical(self, root):
        return json.loads((root / ".hermretro" / "install.json").read_text())["source"]["canonical"]


class Opener:
    def __init__(self, *answers):
        self.answers, self.requests = list(answers), []

    def open(self, request, timeout):
        self.requests.append((request.full_url, dict(request.header_items()), timeout))
        answer = self.answers.pop(0)
        if isinstance(answer, Exception):
            raise answer
        return io.BytesIO(answer)


class RemoteCard(unittest.TestCase):
    source = Source("https://github.com/someone/space-game", "main", "games/space")

    def test_the_card_is_read_at_exactly_the_commit_with_a_bound_and_a_timeout(self):
        opener = Opener(b"x" * (200 * 1024))
        data = install_git.remote_card(self.source, "a" * 40, opener=opener)
        self.assertEqual(len(data), 64 * 1024 + 1)  # never more than the card limit and one byte
        url, headers, timeout = opener.requests[0]
        self.assertEqual(url, f"https://raw.githubusercontent.com/someone/space-game/{'a' * 40}/games/space/game.json")
        self.assertEqual((headers, timeout), ({}, install_git.CARD_TIMEOUT))

    def test_a_refused_read_is_asked_once_more_with_the_users_token(self):
        refused = urllib.error.HTTPError("u", 404, "Not Found", {}, None)
        opener = Opener(refused, b"{}")
        with mock.patch.object(install_git, "_github_token", return_value="tok"):
            self.assertEqual(install_git.remote_card(self.source, "a" * 40, opener=opener), b"{}")
        self.assertEqual(opener.requests[1][1], {"Authorization": "token tok"})

    def test_no_version_for_ssh_and_local_sources_or_any_failure(self):
        opener = Opener()
        for url in ("git@github.com:someone/space-game.git", "file:///tmp/repo"):
            self.assertIsNone(install_git.remote_card(Source(url, "main"), "a" * 40, opener=opener))
        self.assertEqual(opener.requests, [])
        self.assertIsNone(install_git.remote_card(self.source, "a" * 40, opener=Opener(OSError("offline"))))
        self.assertIsNone(
            install_git.remote_card(
                self.source, "a" * 40, opener=Opener(urllib.error.HTTPError("u", 500, "x", {}, None))
            )
        )

    def test_the_version_is_kept_only_from_this_games_card(self):
        card = {"id": "ab" * 16, "title": "Space Game", "gameVersion": "0.2.0"}
        with mock.patch.object(install_git, "remote_card", return_value=json.dumps(card).encode()):
            self.assertEqual(install_updates.remote_version(self.source, "a" * 40, "ab" * 16), "0.2.0")
            self.assertIsNone(install_updates.remote_version(self.source, "a" * 40, "cd" * 16))
        with mock.patch.object(install_git, "remote_card", return_value=b"x" * (64 * 1024 + 1)):
            self.assertIsNone(install_updates.remote_version(self.source, "a" * 40, "ab" * 16))


if __name__ == "__main__":
    unittest.main()
