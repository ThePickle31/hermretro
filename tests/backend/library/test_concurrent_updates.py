"""Concurrent updates at the points where the installed path can disappear or change."""

import os
import threading
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from unittest import mock

from backend.library import install_steps, install_swap, install_update, install_updates, layout, release
from tests.backend.library.test_installs import Base
from tests.support import git, make_game_repo, make_rom

# How long one side waits for the other's step. Each is a real install or update (git and all): a tenth of a
# second here, many seconds on a loaded CI runner. The bound only matters when the other side never gets there.
PEER = 60


class ConcurrentUpdates(Base):
    def setUp(self):
        super().setUp()
        self.repo, link = make_game_repo(self.repos)
        self.root = Path(self.install(link)["root"])

    def swap_with_peer(self, *, already_staged):
        root = self.root
        tip = self.new_version(self.repo)
        staged, away, finished = threading.Event(), threading.Event(), threading.Event()
        real_replace = os.replace

        def pause_at_staging(step):
            if step == "installing":
                staged.set()
                self.assertTrue(away.wait(PEER), "first update never moved the game aside")

        def peer():
            try:
                if not already_staged:
                    self.assertTrue(away.wait(PEER), "first update never moved the game aside")
                return self.update(root, step=pause_at_staging if already_staged else install_steps.quiet)
            finally:
                finished.set()

        def replace(source, target, *args, **kwargs):
            if Path(source).name == "folder.lock" and not root.exists():
                away.set()
                self.assertTrue(finished.wait(PEER), "peer did not answer while the game was away")
            return real_replace(source, target, *args, **kwargs)

        with ThreadPoolExecutor(max_workers=1) as executor:
            pending = executor.submit(peer)
            try:
                if already_staged:
                    self.assertTrue(staged.wait(PEER), "peer did not stage while the game was present")
                with mock.patch.object(install_swap.os, "replace", side_effect=replace):
                    first = self.update(root)
            finally:
                away.set()
            self.refused("GAME_BUSY", pending.result)

        self.assertTrue(first["changed"])
        self.assertEqual((first["commit"], release.installed(root)["commit"]), (tip, tip))
        self.assertEqual((root / release.installed_rom_path(root)).read_bytes(), make_rom(fill=1))
        self.assertEqual(self.visible(), ["Space Game"])
        self.assertEqual(list(self.games.glob(".install-*")), [])
        self.assertEqual(list(self.games.glob(".hermretro-installs/recovered/*")), [])
        self.assertEqual(self.workers.held, [])
        self.assertFalse(self.update(root)["changed"])  # a fresh update reads the published version

    def test_an_update_starts_while_its_peer_has_moved_the_game_aside(self):
        self.swap_with_peer(already_staged=False)

    def test_a_staged_update_reserves_while_its_peer_has_moved_the_game_aside(self):
        self.swap_with_peer(already_staged=True)

    def test_two_updates_can_read_the_baseline_at_the_same_time(self):
        tip = self.new_version(self.repo)
        reading, peer_fetching, staged, installed = (threading.Event() for _ in range(4))
        real_local_edits = release.local_edits

        def local_edits(*args, **kwargs):
            if not reading.is_set():
                reading.set()
                self.assertTrue(peer_fetching.wait(PEER), "the peer could not read while the first baseline was open")
            return real_local_edits(*args, **kwargs)

        def first_step(step):
            if step == "installing":
                staged.set()
                self.assertTrue(installed.wait(PEER), "the peer did not install")

        def peer_step(step):
            if step == "fetching":
                peer_fetching.set()
                self.assertTrue(staged.wait(PEER), "the first update could not stage")

        with (
            mock.patch.object(release, "local_edits", side_effect=local_edits),
            ThreadPoolExecutor(max_workers=1) as pool,
        ):
            first = pool.submit(self.update, self.root, step=first_step)
            try:
                self.assertTrue(reading.wait(PEER), "the first update did not read its baseline")
                peer = self.update(self.root, step=peer_step)
            finally:
                peer_fetching.set()
                installed.set()
            self.refused("CHANGED", first.result)

        self.assertEqual((peer["commit"], release.installed(self.root)["commit"]), (tip, tip))
        self.assertEqual((self.root / release.installed_rom_path(self.root)).read_bytes(), make_rom(fill=1))
        self.assertEqual(list(self.games.glob(".install-*")), [])

    def test_a_game_that_disappears_while_staged_is_changed(self):
        previous = release.installed(self.root)["commit"]
        previous_rom = release.installed_rom_path(self.root)
        self.new_version(self.repo)
        removed = self.home.base / "removed"

        def remove_when_staged(step):
            if step == "installing":
                self.root.rename(removed)

        self.refused("CHANGED", lambda: self.update(self.root, step=remove_when_staged))
        self.refused("NOT_INSTALLED", lambda: self.update(self.root))
        self.assertFalse(self.root.exists())
        self.assertEqual(release.installed(removed)["commit"], previous)
        self.assertEqual((removed / previous_rom).read_bytes(), make_rom())
        self.assertEqual(list(self.games.glob(".install-*")), [])
        self.assertEqual(self.workers.held, [])

    def repair_after(self, root, change, **options):
        """Finish a peer change just before a staged repair takes the game id lock."""
        caller = threading.current_thread()
        reserving, changed = threading.Event(), threading.Event()
        real_id_lock = install_update.id_lock
        real_observe = install_updates.observe
        repair_observations = []

        def id_lock(*args, **kwargs):
            if threading.current_thread() is not caller:
                reserving.set()
                self.assertTrue(changed.wait(PEER), "the peer did not finish")
            return real_id_lock(*args, **kwargs)

        def observe(*args, **kwargs):
            if threading.current_thread() is not caller:
                repair_observations.append((args, kwargs))
            return real_observe(*args, **kwargs)

        with (
            mock.patch.object(install_update, "id_lock", side_effect=id_lock),
            mock.patch.object(install_updates, "observe", new=observe),
            ThreadPoolExecutor(max_workers=1) as pool,
        ):
            pending = pool.submit(self.update, root, repair=True, **options)
            try:
                self.assertTrue(reserving.wait(PEER), "the repair did not reach the reservation")
                result = change()
            finally:
                changed.set()
            self.refused("CHANGED", pending.result)
        self.assertEqual(repair_observations, [])
        self.assertEqual(list(self.games.glob(".install-*")), [])
        self.assertEqual(self.workers.held, [])
        return result

    def test_confirmed_reinstall_is_stale_after_a_peer_installs_the_tip(self):
        repo, link = make_game_repo(self.repos, name="with-source", source=True, identifier="cd" * 16)
        root = Path(self.install(link)["root"])
        (root / "build" / "game.gbc").unlink()
        (root / "project" / "scene.gbsres").write_text('{"name": "Edited"}')
        tip = self.new_version(repo)
        asked = self.update(root, repair=True)
        self.assertTrue(asked["needsChoice"])
        self.assertEqual(asked["expect"]["commit"], tip)

        def update():
            done = self.update(root, choice="take_theirs", expect=asked["expect"], allow_build=True)
            self.assertEqual((done["commit"], done["changed"]), (tip, True))
            return release.installed(root)

        peer_record = self.repair_after(root, update, choice="take_theirs", expect=asked["expect"])
        self.assertEqual(peer_record["buildConsent"]["commit"], tip)
        self.assertEqual(release.installed(root), peer_record)
        self.assertEqual((root / release.installed_rom_path(root)).read_bytes(), make_rom(fill=1))
        self.assertFalse(install_updates.update_info(root)["available"])

    def test_reinstall_is_stale_after_a_peer_switches_branches_at_the_same_commit(self):
        record = release.installed(self.root)
        (self.root / release.installed_rom_path(self.root)).unlink()
        git(self.repo, "branch", "beta")
        self.new_version(self.repo)
        beta = {**record["source"], "ref": "beta"}

        def switch():
            # A game without source counts a missing ROM as an edit.
            self.update(self.root, source=beta, commit=record["commit"], choice="take_theirs")
            return release.installed(self.root)

        peer_record = self.repair_after(self.root, switch, choice="take_theirs")
        self.assertEqual((peer_record["source"], peer_record["commit"]), (beta, record["commit"]))
        self.assertEqual(release.installed(self.root), peer_record)
        self.assertEqual((self.root / release.installed_rom_path(self.root)).read_bytes(), make_rom())

    def test_reinstall_is_stale_after_the_game_is_removed(self):
        record = release.installed(self.root)
        self.new_version(self.repo)
        removed = self.home.base / "removed"

        self.repair_after(self.root, lambda: self.root.rename(removed))
        self.assertFalse(self.root.exists())
        self.assertEqual(release.installed(removed), record)

    def test_reinstall_is_stale_after_a_different_game_takes_the_path(self):
        self.new_version(self.repo)
        _, link = make_game_repo(self.repos, name="replacement", identifier="cd" * 16)
        removed = self.home.base / "removed"

        def replace():
            self.root.rename(removed)
            self.registry.remove(self.registry.game_for_root(str(self.root))["id"])
            installed = self.install(link)
            self.assertEqual(Path(installed["root"]), self.root)
            return release.installed(self.root)

        replacement = self.repair_after(self.root, replace)
        self.assertEqual(layout.game_identity(self.root), "cd" * 16)
        self.assertEqual(release.installed(self.root), replacement)
        self.assertEqual((self.root / release.installed_rom_path(self.root)).read_bytes(), make_rom())

    def test_same_commit_consent_does_not_follow_a_peer_to_another_version(self):
        repo, link = make_game_repo(self.repos, name="with-source", source=True, identifier="cd" * 16)
        root = Path(self.install(link)["root"])
        record = release.installed(root)
        git(repo, "checkout", "-q", "-b", "beta")
        tip = self.new_version(repo)
        beta = {**record["source"], "ref": "beta"}
        real_fetch = install_steps.fetch
        fetched, replaced = threading.Event(), threading.Event()

        def fetch(source, *args, **kwargs):
            result = real_fetch(source, *args, **kwargs)
            if source.ref == record["source"]["ref"]:
                fetched.set()
                self.assertTrue(replaced.wait(PEER), "peer did not publish the newer version")
            return result

        with mock.patch.object(install_steps, "fetch", side_effect=fetch), ThreadPoolExecutor(max_workers=1) as pool:
            pending = pool.submit(self.update, root, allow_build=True)
            try:
                self.assertTrue(fetched.wait(PEER), "the original update did not fetch")
                self.assertEqual(self.update(root, source=beta, commit=tip)["commit"], tip)
            finally:
                replaced.set()
            self.refused("CHANGED", pending.result)

        record = release.installed(root)
        self.assertEqual(record["commit"], tip)
        self.assertNotIn("buildConsent", record)
        self.assertFalse(self.workers.built)
        self.assertEqual(list(self.games.glob(".install-*")), [])
