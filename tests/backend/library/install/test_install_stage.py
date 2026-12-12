"""Inspect and confirm against local Git repositories, with the real install and update paths."""

import errno
import os
import threading
import time
import zipfile
from pathlib import Path
from unittest import mock

from backend.catalog.install import install_check, install_git, install_stage
from backend.library.install import installs
from backend.catalog import release
from backend.setup.reset import parts as reset
from backend.system import paths
from tests.backend.library.install.test_installs import Base
from tests.support import commit_all, git, make_game_folder, make_game_repo


class ReviewStage(Base):
    def confirm(self, found, **options):
        return installs.install(
            found["source"],
            found["commit"],
            workers=self.workers,
            registry=self.registry,
            games_dir=self.games,
            identity=found["id"],
            allow_local=True,
            **options,
        )

    def archives(self):
        root = paths.install_review_dir()
        return sorted(root.glob("*.zip*"))

    def test_confirmation_rechecks_the_tip_but_only_inspection_clones(self):
        repo, link = make_game_repo(self.repos, source=True)
        (repo / "build" / "web").mkdir()
        (repo / "build" / "web" / "index.html").write_text("ignored")
        (repo / "notes.txt").write_text("ignored")
        script = repo / "assets" / "script.sh"
        script.parent.mkdir()
        script.write_text("#!/bin/sh\n")
        script.chmod(0o755)
        commit = commit_all(repo, "extras")
        with (
            mock.patch.object(install_git, "fetch", wraps=install_git.fetch) as clone,
            mock.patch.object(install_git, "remote_commit", wraps=install_git.remote_commit) as tip,
        ):
            read = self.inspect(link)
            [cache] = self.archives()
            self.assertEqual((cache.parent.stat().st_mode & 0o777, cache.stat().st_mode & 0o777), (0o700, 0o600))
            with zipfile.ZipFile(cache) as archive:
                self.assertIn("assets/script.sh", archive.namelist())
                self.assertTrue(
                    all(
                        not name.startswith((".git/", "build/web/")) and name != "notes.txt"
                        for name in archive.namelist()
                    )
                )
            done = self.confirm(read, mode="game+source")
        self.assertEqual((clone.call_count, tip.call_count, done["commit"]), (1, 2, commit))
        self.assertEqual((Path(done["root"]) / "assets" / "script.sh").stat().st_mode & 0o100, 0o100)
        self.assertTrue(done["testBuildDue"])
        self.assertEqual(self.workers.built, [])

    def test_a_folder_named_gbdk_json_beside_a_gbsproj_plays_no_part(self):
        repo, link = make_game_repo(self.repos, source=True)
        (repo / "gbdk.json").mkdir()
        (repo / "gbdk.json" / "x").write_text("x")
        commit_all(repo, "a folder named gbdk.json")
        read = self.inspect(link)
        self.assertEqual(read["modes"]["game+source"]["problems"], [])
        [cache] = self.archives()
        with zipfile.ZipFile(cache) as archive:
            self.assertEqual([name for name in archive.namelist() if name.startswith("gbdk.json")], [])
        done = self.confirm(read)
        self.assertEqual((done["mode"], (Path(done["root"]) / "gbdk.json").exists()), ("game+source", False))

    def test_reviewed_update_and_same_source_handoff_reuse_the_read(self):
        repo, link = make_game_repo(self.repos)
        root = Path(self.confirm(self.inspect(link))["root"])
        for version, handoff in (("0.2.0", False), ("0.3.0", True)):
            with self.subTest(handoff=handoff):
                commit = self.new_version(repo, version)
                with mock.patch.object(install_git, "fetch", wraps=install_git.fetch) as clone:
                    read = self.inspect(link)
                    done = self.confirm(read) if handoff else self.update(root, source=read["source"], commit=commit)
                self.assertEqual(
                    (clone.call_count, done["commit"], self.card(root)["gameVersion"]), (1, commit, version)
                )

    def test_branch_move_refuses_without_cloning_again_or_using_the_cache(self):
        repo, link = make_game_repo(self.repos)
        read = self.inspect(link)
        moved = self.new_version(repo)
        with (
            mock.patch.object(install_git, "fetch") as clone,
            mock.patch.object(install_stage, "restore") as restore,
        ):
            error = self.refused("SOURCE_MOVED", lambda: self.confirm(read))
        self.assertEqual(error.details["commit"], moved)
        clone.assert_not_called()
        restore.assert_not_called()
        self.assertEqual(self.visible(), [])

    def test_same_commit_from_another_transport_or_branch_misses(self):
        repo, link = make_game_repo(self.repos)
        git(repo, "branch", "other")
        read = self.inspect(link)
        for change in ({"url": read["source"]["url"] + "/"}, {"ref": "other"}):
            with (
                self.subTest(change=change),
                mock.patch.object(install_git, "fetch", wraps=install_git.fetch) as clone,
            ):
                self.confirm({**read, "source": {**read["source"], **change}})
                self.assertEqual(clone.call_count, 1)

    def test_same_commit_from_another_folder_misses(self):
        repo, link = make_game_repo(self.repos)
        make_game_folder(repo / "other", identifier="cd" * 16)
        commit_all(repo, "another game")
        read = self.inspect(link)
        with mock.patch.object(install_git, "fetch", wraps=install_git.fetch) as clone:
            self.confirm({**read, "id": "cd" * 16, "source": {**read["source"], "subdir": "other"}})
        clone.assert_called_once()

    def test_confirmation_checks_the_selected_mode_in_install_staging(self):
        _, link = make_game_repo(self.repos, source=True)
        read = self.inspect(link)
        check = install_check.check

        def checked(game, mode):
            self.assertEqual((game.parent.parent, mode), (self.games, "game"))
            return check(game, mode)

        with (
            mock.patch.object(install_git, "fetch") as clone,
            mock.patch.object(install_check, "check", side_effect=checked) as validator,
        ):
            self.confirm(read, mode="game")
        validator.assert_called_once()
        clone.assert_not_called()

    def test_symlink_and_expired_file_are_misses(self):
        _, link = make_game_repo(self.repos)
        for replace_with_link in (True, False):
            with (
                self.subTest(replace_with_link=replace_with_link),
                mock.patch.object(install_git, "fetch", wraps=install_git.fetch) as clone,
            ):
                read = self.inspect(link)
                [cache] = self.archives()
                outside = self.home.base / "outside.zip"
                if replace_with_link:
                    cache.rename(outside)
                    cache.symlink_to(outside)
                else:
                    past = time.time() - install_stage.TTL - 1
                    os.utime(cache, (past, past))
                done = self.confirm(read)
                self.assertEqual((clone.call_count, done["commit"], self.archives()), (2, read["commit"], []))
        self.assertTrue(outside.is_file())

    def test_a_changed_archive_misses_even_with_the_expected_stat(self):
        _, link = make_game_repo(self.repos)
        with (
            mock.patch.object(install_git, "fetch", wraps=install_git.fetch) as clone,
            mock.patch.object(install_stage, "_stamp", return_value=(1,)),
        ):
            read = self.inspect(link)
            [cache] = self.archives()
            raw = cache.read_bytes()
            self.assertIn(b"Space Game", raw)
            cache.write_bytes(raw.replace(b"Space Game", b"Space Fake"))
            done = self.confirm(read)
        self.assertEqual((clone.call_count, self.card(done["root"])["title"], self.archives()), (2, "Space Game", []))

    def test_another_gateway_does_not_trust_files_without_its_inventory(self):
        _, link = make_game_repo(self.repos)
        read = self.inspect(link)
        with (
            mock.patch.object(install_stage, "_entries", {}),
            mock.patch.object(install_git, "fetch", wraps=install_git.fetch) as clone,
        ):
            self.confirm(read)
        self.assertEqual(clone.call_count, 1)

    def test_cap_prunes_crash_leftovers_and_lock_pins_an_active_copy(self):
        _, first = make_game_repo(self.repos)
        _, second = make_game_repo(self.repos, name="second")
        self.inspect(first)
        [orphan] = self.archives()
        partial = orphan.with_suffix(".zip.part")
        partial.write_bytes(b"interrupted write")
        before = install_stage._copy_verified

        def copy_claim(directory, entry, target):
            with self.assertRaises(BlockingIOError) as busy, install_stage._locked(paths.install_review_dir()):
                self.fail("a separate cache operation acquired the active claim")
            self.assertIn(busy.exception.errno, (errno.EAGAIN, errno.EACCES))
            self.assertTrue((paths.install_review_dir() / entry.name).is_file())
            before(directory, entry, target)

        with mock.patch.object(install_stage, "MAX_ENTRIES", 1), mock.patch.object(install_stage, "_entries", {}):
            read = self.inspect(second)
            self.assertFalse(orphan.exists())
            self.assertFalse(partial.exists())
            with (
                mock.patch.object(install_stage, "_copy_verified", side_effect=copy_claim) as copied,
                mock.patch.object(install_git, "fetch") as clone,
            ):
                self.confirm(read)
            copied.assert_called_once()
            clone.assert_not_called()

    def test_games_reset_removes_reviews_even_with_a_configured_games_root(self):
        _, link = make_game_repo(self.repos)
        with mock.patch.dict(os.environ, {"HERMRETRO_GAMES_DIR": str(self.games)}):
            read = self.inspect(link)
            [archive] = self.archives()
            size = archive.stat().st_size
            unrelated = paths.install_review_dir() / "notes.txt"
            unrelated.write_text("keep")
            with mock.patch.object(reset.studio_profile, "studio_dir", return_value=self.home.base / "studio"):
                self.assertEqual(reset.plan(self.home.data)["parts"]["games"]["bytes"], size)
            cleared = reset.clear("games", self.home.data, [])
            self.assertTrue(cleared["ok"], cleared)
            self.assertEqual(cleared["removed_bytes"], size)
            self.assertEqual(self.archives(), [])
            self.assertEqual(unrelated.read_text(), "keep")
            with mock.patch.object(install_git, "fetch", wraps=install_git.fetch) as clone:
                done = self.confirm(read)
        self.assertEqual(clone.call_count, 1)
        self.assertEqual(release.installed(Path(done["root"]))["commit"], read["commit"])

    def test_reset_reports_review_archives_it_could_not_delete(self):
        _, first = make_game_repo(self.repos)
        _, second = make_game_repo(self.repos, name="other", identifier="cd" * 16)
        self.inspect(first)
        self.inspect(second)
        refused, allowed = self.archives()
        size = allowed.stat().st_size
        unlink = install_stage._unlink

        def refuse_one(directory, name, **options):
            if name == refused.name:
                raise PermissionError(errno.EACCES, "read-only cache")
            return unlink(directory, name, **options)

        with mock.patch.object(install_stage, "_unlink", side_effect=refuse_one):
            result = reset.clear("games", self.home.data, [])
        self.assertEqual((result["ok"], result["code"], result["partly"]), (False, "PARTLY_REMOVED", True))
        self.assertEqual(result["removed_bytes"], size)
        self.assertIn(refused.name, result["error"])
        self.assertEqual(self.archives(), [refused])

    def test_inspect_recovers_an_empty_cache_after_interrupted_initialization(self):
        _, link = make_game_repo(self.repos)
        paths.install_review_dir().mkdir(mode=0o700)
        self.inspect(link)
        self.assertEqual(len(self.archives()), 1)

    def test_inspect_leaves_an_unclaimed_review_directory_alone(self):
        _, link = make_game_repo(self.repos)
        root = paths.install_review_dir()
        root.mkdir(mode=0o700)
        unrelated = root / ("0" * 32 + "-" + "1" * 32 + ".zip.part")
        unrelated.write_text("keep")
        self.inspect(link)
        self.assertEqual(list(root.iterdir()), [unrelated])
        self.assertEqual(unrelated.read_text(), "keep")

    def test_an_idle_gateway_removes_an_archive_when_it_expires(self):
        _, link = make_game_repo(self.repos)
        removed = threading.Event()
        unlink = install_stage._unlink

        def notify_when_removed(directory, name, **options):
            deleted = unlink(directory, name, **options)
            if deleted and name.endswith(".zip"):
                removed.set()
            return deleted

        with (
            mock.patch.object(install_stage, "TTL", 0.1),
            mock.patch.object(install_stage, "_unlink", side_effect=notify_when_removed),
        ):
            self.inspect(link)
            self.assertTrue(removed.wait(5), "the idle gateway did not evict the archive")
        self.assertEqual(self.archives(), [])

    def test_idle_expiry_retries_a_failed_unlink(self):
        _, link = make_game_repo(self.repos)
        failed, removed = threading.Event(), threading.Event()
        unlink = install_stage._unlink

        def fail_once(directory, name, **options):
            if not name.endswith(".zip"):
                return unlink(directory, name, **options)
            if not failed.is_set():
                failed.set()
                raise PermissionError(errno.EACCES, "temporary cache failure")
            deleted = unlink(directory, name, **options)
            if deleted:
                removed.set()
            return deleted

        with (
            mock.patch.object(install_stage, "TTL", 0.1),
            mock.patch.object(install_stage, "_CLEANUP_RETRY", 0.03),
            mock.patch.object(install_stage, "_unlink", side_effect=fail_once),
        ):
            self.inspect(link)
            self.assertTrue(removed.wait(5), "the idle gateway did not retry expiry")
        self.assertTrue(failed.is_set())
        self.assertEqual(self.archives(), [])

    def test_one_refused_expiry_keeps_cleaning_and_counts_toward_capacity(self):
        names = ("refused", "expired", "current", "new")
        links = [
            make_game_repo(self.repos, name=name, identifier=f"{index:032x}")[1] for index, name in enumerate(names)
        ]
        before = set()
        archives = []
        for link in links[:3]:
            found = self.inspect(link)
            [archive] = set(self.archives()) - before
            archives.append(archive)
            before.add(archive)
        refused, expired, current = archives
        past = time.time() - install_stage.TTL - 1
        for archive in (refused, expired):
            os.utime(archive, (past, past))

        unlink = install_stage._unlink
        entries = install_stage._archive_entries

        def refused_first(directory):
            return sorted(entries(directory), key=lambda item: item[0] != refused.name)

        def refuse_one(directory, name, **options):
            if name == refused.name:
                raise PermissionError(errno.EACCES, "read-only archive")
            return unlink(directory, name, **options)

        with (
            mock.patch.object(install_stage, "_archive_entries", side_effect=refused_first),
            mock.patch.object(install_stage, "_unlink", side_effect=refuse_one),
        ):
            with mock.patch.object(install_git, "fetch") as clone:
                self.confirm(found)
            clone.assert_not_called()
            self.assertEqual(set(self.archives()), {refused, current})
            with mock.patch.object(install_stage, "MAX_ENTRIES", 1):
                self.inspect(links[3])
            self.assertEqual(self.archives(), [refused])

    def test_startup_sweeps_expired_archives_and_interrupted_writes(self):
        _, link = make_game_repo(self.repos)
        with mock.patch.object(install_stage, "_schedule"):
            self.inspect(link)
        [archive] = self.archives()
        past = time.time() - install_stage.TTL - 1
        os.utime(archive, (past, past))
        archive.with_suffix(".zip.part").touch()
        swept = threading.Event()
        prune = install_stage._prune

        def notify_when_swept(root, directory, **options):
            prune(root, directory, **options)
            if root == archive.parent:
                swept.set()

        with mock.patch.object(install_stage, "_prune", side_effect=notify_when_swept):
            install_stage.start_cleanup()
            self.assertTrue(swept.wait(5), "studio startup did not sweep the cache")
        self.assertEqual(self.archives(), [])
