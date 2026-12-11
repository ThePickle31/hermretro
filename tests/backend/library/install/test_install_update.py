import fcntl
import json
import threading
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

from backend.library.install import (
    install_git,
    install_locks,
    install_previous,
    install_stage,
    install_steps,
    install_swap,
    install_updates,
    installs,
)
from backend.library import layout, release, shelf
from backend.system import paths
from tests.backend.library.install.test_installs import Base
from tests.support import commit_all, git, make_game_repo


class Choosing(Base):
    def edited(self, **game):
        repo, link = make_game_repo(self.repos, source=True, **game)
        root = Path(self.install(link)["root"])
        (root / "project" / "scene.gbsres").write_text('{"mine": true}')
        return repo, link, root

    def test_the_shelfs_update_asks_about_the_tip_and_installs_exactly_that(self):
        repo, _, root = self.edited()
        tip = self.new_version(repo)
        asked = self.update(root)
        self.assertEqual((asked["needsChoice"], asked["expect"]["commit"]), (True, tip))
        self.new_version(repo, "0.3.0", fill=3)  # the branch moves while the choice is open
        install_updates.observe(root, install_updates.look(root, allow_local=True))  # and a check sees it
        done = self.update(root, choice="take_theirs", expect=asked["expect"])
        self.assertEqual((done["commit"], release.installed(root)["commit"]), (tip, tip))
        self.assertEqual((root / "project" / "scene.gbsres").read_text(), "{}")
        self.assertIs(install_updates.update_info(root)["available"], True)  # what the check saw stays newer

    def test_an_edited_games_update_fetches_once(self):
        repo, _, root = self.edited()
        tip = self.new_version(repo)
        with mock.patch.object(install_git, "fetch", wraps=install_git.fetch) as clone:
            asked = self.update(root)
            done = self.update(root, choice="keep_both", expect=asked["expect"])
        self.assertEqual((clone.call_count, done["commit"]), (1, tip))
        self.assertEqual((Path(done["remix"]) / "project" / "scene.gbsres").read_text(), '{"mine": true}')

    def test_a_choice_whose_fetch_is_no_longer_kept_fetches_that_commit_or_says_the_source_moved(self):
        repo, _, root = self.edited()
        tip = self.new_version(repo)
        asked = self.update(root)
        install_stage.clear_cache()
        self.new_version(repo, "0.3.0", fill=3)
        self.refused("SOURCE_MOVED", lambda: self.update(root, choice="take_theirs", expect=asked["expect"]))
        self.assertEqual((root / "project" / "scene.gbsres").read_text(), '{"mine": true}')
        git(repo, "reset", "-q", "--hard", tip)
        done = self.update(root, choice="take_theirs", expect=asked["expect"])
        self.assertEqual((done["commit"], self.card(root)["gameVersion"]), (tip, "0.2.0"))

    def test_a_choice_waits_for_a_busy_cache_and_installs_what_its_question_kept(self):
        repo, _, root = self.edited()
        tip = self.new_version(repo)
        asked = self.update(root)
        self.new_version(repo, "0.3.0", fill=3)
        held, release_cache = threading.Event(), threading.Event()

        def inspection():
            with install_stage._locked(paths.install_review_dir()):
                held.set()
                release_cache.wait(10)

        holder = threading.Thread(target=inspection)
        holder.start()
        held.wait(10)
        contended = []

        def flock(fd, operation):
            try:
                fcntl.flock(fd, operation)
            except BlockingIOError:
                contended.append(fd)
                release_cache.set()
                raise

        cache_locks = SimpleNamespace(flock=flock, LOCK_EX=fcntl.LOCK_EX, LOCK_NB=fcntl.LOCK_NB)
        with (
            mock.patch.object(install_stage, "fcntl", cache_locks),
            mock.patch.object(install_git, "fetch", wraps=install_git.fetch) as clone,
        ):
            done = self.update(root, choice="take_theirs", expect=asked["expect"])
        holder.join()
        self.assertEqual((len(contended), clone.call_count, done["commit"]), (1, 0, tip))

    def test_a_choice_without_an_exact_commit_is_refused(self):
        repo, _, root = self.edited()
        self.new_version(repo)
        asked = self.update(root)
        for commit in (["0" * 40], None):
            expect = {**asked["expect"], "commit": commit}
            self.refused("BAD_COMMIT", lambda expect=expect: self.update(root, choice="take_theirs", expect=expect))
        self.assertEqual((root / "project" / "scene.gbsres").read_text(), '{"mine": true}')

    def test_a_reviewed_update_is_bound_to_the_reviewed_source_and_commit(self):
        repo, _, root = self.edited()
        git(repo, "checkout", "-q", "-b", "beta")
        beta = self.new_version(repo, "0.5.0")
        git(repo, "checkout", "-q", "main")
        self.new_version(repo, "0.2.0")  # main moves too: the choice must not follow it
        source = {**release.installed(root)["source"], "ref": "beta"}  # the link the user reviewed, on beta
        asked = self.update(root, source=source, commit=beta)
        self.assertEqual((asked["expect"]["source"]["ref"], asked["expect"]["commit"]), ("beta", beta))
        done = self.update(root, choice="take_theirs", expect=asked["expect"])
        self.assertEqual((done["commit"], release.installed(root)["source"]["ref"]), (beta, "beta"))

    def test_a_choice_for_a_game_changed_since_is_refused(self):
        repo, _, root = self.edited()
        self.new_version(repo)
        asked = self.update(root)
        record = release.installed(root)
        layout.write_state(root, layout.INSTALL_FILE, {**record, "mode": "game"})  # Delete Source kept the commit
        self.refused("CHANGED", lambda: self.update(root, choice="take_theirs", expect=asked["expect"]))
        layout.write_state(root, layout.INSTALL_FILE, record)
        (root / "project" / "scene.gbsres").write_text('{"mine": "more"}')  # edited again while it asked
        self.refused("CHANGED", lambda: self.update(root, choice="keep_both", expect=asked["expect"]))


class Racing(Base):
    def test_an_update_that_lands_while_another_is_staged_refuses_the_second(self):
        repo, link = make_game_repo(self.repos)
        root = Path(self.install(link)["root"])
        tip = self.new_version(repo)
        real_finish, raced = install_steps.finish, []

        def finish(game, source, commit, report, mode, allow_build=False):
            real_finish(game, source, commit, report, mode, allow_build)
            if not raced:  # the second update runs to its end while the first one is staged
                raced.append(True)
                thread = threading.Thread(target=lambda: raced.append(self.update(root)))
                thread.start()
                thread.join()

        with mock.patch.object(install_steps, "finish", side_effect=finish):
            self.refused("CHANGED", lambda: self.update(root))
        self.assertEqual((raced[1]["commit"], release.installed(root)["commit"]), (tip, tip))

    def test_an_untouched_game_edited_while_its_update_is_fetched_asks_first(self):
        repo, link = make_game_repo(self.repos, source=True)
        root = Path(self.install(link)["root"])
        tip = self.new_version(repo)
        real_finish = install_steps.finish

        def finish(*args, **kwargs):
            real_finish(*args, **kwargs)
            (root / "project" / "scene.gbsres").write_text('{"mine": true}')

        with mock.patch.object(install_git, "fetch", wraps=install_git.fetch) as clone:
            with mock.patch.object(install_steps, "finish", side_effect=finish):
                asked = self.update(root)
            self.assertEqual((asked["needsChoice"], asked["expect"]["commit"]), (True, tip))
            self.assertIs(
                asked["expect"]["baseline"]["edited"], True
            )  # the game as it is now, which the choice re-reads
            self.assertEqual((root / "project" / "scene.gbsres").read_text(), '{"mine": true}')
            self.new_version(repo, "0.3.0", fill=3)
            done = self.update(root, choice="take_theirs", expect=asked["expect"])
        self.assertEqual((clone.call_count, done["commit"], release.installed(root)["commit"]), (1, tip, tip))

    def test_an_untouched_games_update_moves_its_payload_without_a_second_copy(self):
        repo, link = make_game_repo(self.repos, source=True)
        (repo / "README.md").write_text("# Space Game\n")
        commit_all(repo, "A README")
        root = Path(self.install(link)["root"])
        self.new_version(repo)
        real_replace, staged = install_swap.replace, []

        def replace(root, game, *args, **kwargs):
            payload = ("game.gbc", "scene.gbsres", "README.md")
            staged.extend(
                sorted(path.relative_to(game.parent) for path in game.parent.rglob("*") if path.name in payload)
            )
            return real_replace(root, game, *args, **kwargs)

        with mock.patch.object(install_swap, "replace", side_effect=replace):
            self.update(root)
        self.assertEqual(
            staged, [Path("game/README.md"), Path("game/build/game.gbc"), Path("game/project/scene.gbsres")]
        )


class HoldingOffReset(Base):
    def reset_during_git_step(self, name, change):
        """Run ``change()`` with a factory reset tried during one of its Git steps."""
        real_step, outcomes = getattr(install_git, name), []

        def reset():
            try:
                with install_locks.changes_paused():
                    outcomes.append("reset ran")
            except install_locks.SwapError as error:
                outcomes.append(error.code)

        def git_step(*args):
            thread = threading.Thread(target=reset)
            thread.start()
            thread.join()
            return real_step(*args)

        with mock.patch.object(install_git, name, side_effect=git_step):
            change()
        return outcomes

    def test_an_install_and_an_update_hold_the_reset_off_from_their_first_step(self):
        repo, link = make_game_repo(self.repos)
        found = self.inspect(link)
        options = {"workers": self.workers, "registry": self.registry, "games_dir": self.games, "allow_local": True}
        done = []

        def install():
            done.append(installs.install(found["source"], found["commit"], **options))

        with mock.patch.object(install_git, "fetch") as clone:
            self.assertEqual(self.reset_during_git_step("remote_commit", install), ["GAME_BUSY"])
        clone.assert_not_called()
        root = Path(done[0]["root"])
        self.new_version(repo)
        self.assertEqual(self.reset_during_git_step("fetch", lambda: self.update(root)), ["GAME_BUSY"])


class Keeping(Base):
    def test_an_update_keeps_the_old_version_for_go_back(self):
        repo, link = make_game_repo(self.repos)
        root = Path(self.install(link)["root"])
        first = release.installed(root)["commit"]
        self.new_version(repo)
        self.update(root)
        self.assertEqual(shelf.installed_from(root)["previous"], {"version": "0.1.0", "commit": first})
        slot = install_previous.slot_folder(self.games, "ab" * 16)
        self.assertEqual(release.installed(slot)["commit"], first)
        self.assertEqual(json.loads((slot / "game.json").read_text())["gameVersion"], "0.1.0")

    def test_reinstall_puts_a_deleted_rom_back_and_keeps_no_previous_version(self):
        _, link = make_game_repo(self.repos, source=True)
        root = Path(self.install(link)["root"])
        (root / "build" / "game.gbc").unlink()  # Delete Game removed it (its source stays)
        self.assertTrue(shelf.installed_from(root)["repair"])
        self.assertIs(self.update(root)["changed"], False)  # an ordinary update at that commit changes nothing
        done = self.update(root, repair=True)
        self.assertTrue(done["changed"])
        self.assertTrue((root / "build" / "game.gbc").is_file())
        self.assertFalse(shelf.installed_from(root)["repair"])
        self.assertIsNone(shelf.installed_from(root)["previous"])
        self.assertFalse(install_previous.slot_folder(self.games, "ab" * 16).exists())

    def test_reinstall_of_a_moved_branch_says_so_and_shows_the_update_at_once(self):
        repo, link = make_game_repo(self.repos, source=True)
        root = Path(self.install(link)["root"])
        (root / "build" / "game.gbc").unlink()
        tip = self.new_version(repo)
        self.assertEqual(self.refused("MOVED", lambda: self.update(root, repair=True)).details["commit"], tip)
        self.assertEqual(
            install_updates.update_info(root), {"available": True, "version": "0.1.0", "remoteVersion": "0.2.0"}
        )
        self.assertFalse((root / "build" / "game.gbc").exists())
