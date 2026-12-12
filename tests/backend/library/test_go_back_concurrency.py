import os
import threading
from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager
from pathlib import Path
from unittest import mock

from backend.hermes import host
from backend.catalog.install import install_previous
from backend.library.install import install_rpcs, install_swap
from backend.library import jobs, studio_rpcs
from backend.catalog import layout, release
from tests.backend.library.test_concurrent_updates import PEER
from tests.backend.library.install.test_installs import Base
from tests.support import make_game_repo, make_rom


class GoBackConcurrency(Base):
    def setUp(self):
        super().setUp()
        self.enterContext(mock.patch.dict(jobs._jobs, clear=True))
        self.enterContext(mock.patch.object(host, "registry", return_value=self.registry))
        self.enterContext(mock.patch.object(install_rpcs.game_workers, "BrokerWorkers", return_value=self.workers))
        self.enterContext(mock.patch.object(studio_rpcs, "broadcast", None))
        studio = mock.Mock(profile_name="hermretro", get_config=lambda key, default=None: default)
        self.go_back = install_rpcs.rpc_game_go_back(studio)
        self.repo, self.root, self.first, _ = self.updated_game()
        self.game = self.registry.game_for_root(str(self.root))["id"]
        self.params = {"requestId": "go-back-original", "id": self.game}

    def updated_game(self, **options):
        repo, link = make_game_repo(self.repos, **options)
        installed = self.install(link)
        root = Path(installed["root"])
        self.new_version(repo)
        return repo, root, installed["commit"], self.update(root)["commit"]

    @contextmanager
    def paused_job(self, params):
        starting, resume, finished = (threading.Event() for _ in range(3))
        run = jobs.Job._run

        def pause(job, work):
            if job.id != params["requestId"]:
                return run(job, work)
            starting.set()
            try:
                if resume.wait(PEER):
                    run(job, work)
            finally:
                finished.set()

        def finish():
            resume.set()
            self.assertTrue(finished.wait(PEER), "Go back did not finish")
            [record] = jobs.status({params["requestId"]})
            return record

        with mock.patch.object(jobs.Job, "_run", pause):
            answer = self.go_back(params)
            try:
                self.assertTrue(answer["ok"], answer)
                self.assertTrue(starting.wait(PEER), "Go back did not start")
                yield finish
            finally:
                if answer["ok"]:
                    resume.set()
                    self.assertTrue(finished.wait(PEER), "Go back did not finish")

    def keep_both(self, *, when_renamed, when_remixed=None):
        local = self.root / "README.md"
        local.write_text("My local edit.")
        tip = self.new_version(self.repo, version="0.3.0", fill=2)
        make_own, rename = install_swap.make_own, os.rename

        def remixed(root, title):
            make_own(root, title)
            if when_remixed is not None:
                self.assertIsNotNone(self.registry.get(self.game))
                self.assertTrue(self.root.is_dir())
                when_remixed()

        def replacing(source, target):
            if Path(source).name == "incoming" and target == self.root:
                self.assertIsNone(self.registry.get(self.game))
                self.assertFalse(self.root.exists())
                when_renamed()
            return rename(source, target)

        with (
            mock.patch.object(install_swap, "make_own", side_effect=remixed),
            mock.patch.object(install_swap.os, "rename", side_effect=replacing),
        ):
            result = self.update(self.root, choice="keep_both")

        self.assertEqual(self.registry.get(self.game)["projectRoot"], str(self.root))
        self.assertEqual(release.installed(self.root)["commit"], tip)
        self.assertEqual((self.root / release.installed_rom_path(self.root)).read_bytes(), make_rom(fill=2))
        remix = Path(result["remix"])
        self.assertEqual((remix / local.name).read_text(), "My local edit.")
        self.assertNotEqual(layout.game_identity(remix), layout.game_identity(self.root))
        self.assertIsNotNone(self.registry.game_for_root(str(remix)))

    def test_admission_is_busy_before_and_during_the_missing_registry_entry(self):
        _, other, _, _ = self.updated_game(name="other-game", identifier="cd" * 16, title="Other Game")
        (other / "README.md").write_text("Edited other game.")
        other_game = self.registry.game_for_root(str(other))["id"]
        other_params = {"requestId": "go-back-unrelated", "id": other_game}
        answers = {}

        def ask(request):
            answers[request] = pool.submit(self.go_back, {**self.params, "requestId": request}).result(timeout=PEER)

        def missing_entry():
            ask("go-back-missing-entry")
            with self.paused_job(other_params) as finish:
                self.assertEqual(finish()["state"], "needsChoice")

        with ThreadPoolExecutor(max_workers=1) as pool:
            self.keep_both(when_remixed=lambda: ask("go-back-before-move"), when_renamed=missing_entry)

        self.assertEqual([answer.get("code") for answer in answers.values()], ["GAME_BUSY", "GAME_BUSY"], answers)
        self.assertEqual(jobs.status(set(answers)), [])

    def test_job_start_is_busy_during_the_missing_registry_entry(self):
        with self.paused_job(self.params) as finish:

            def retry():
                record = finish()
                self.assertEqual((record["state"], record["error"]["code"]), ("failed", "GAME_BUSY"))
                self.assertEqual(self.go_back(self.params)["job"], record)

            self.keep_both(when_renamed=retry)

    def test_a_game_removed_after_admission_is_missing_at_job_start(self):
        with self.paused_job(self.params) as finish:
            self.root.rename(self.home.base / "removed")
            self.registry.remove(self.game)
            record = finish()
            self.assertEqual((record["state"], record["error"]["code"]), ("failed", "NO_GAME"))

        self.assertEqual(self.go_back({**self.params, "requestId": "go-back-removed"})["code"], "NO_GAME")

    def test_a_different_game_at_the_same_path_cannot_receive_the_rollback(self):
        _, other, first, second = self.updated_game(name="other-game", identifier="cd" * 16, title="Other Game")
        with self.paused_job(self.params) as finish:
            self.root.rename(self.home.base / "removed")
            other.rename(self.root)
            self.registry.move(str(other), str(self.root))
            record = finish()
            self.assertEqual((record["state"], record.get("error", {}).get("code")), ("failed", "CHANGED"), record)

        self.assertEqual(release.installed(self.root)["commit"], second)
        self.assertEqual(install_previous.previous(self.root)["commit"], first)

    def test_admission_checks_the_registered_path_before_reading_identity(self):
        with (
            mock.patch("backend.library.install.install_update.project.game_id", return_value="different-game"),
            mock.patch.object(layout, "game_identity") as read_identity,
        ):
            answer = self.go_back(self.params)
        self.assertEqual(answer.get("code"), "CHANGED", answer)
        read_identity.assert_not_called()

    def test_admission_refuses_a_stale_registry_identity(self):
        with self.registry.locked():
            data = self.registry.load()
            data["games"][self.game]["identity"] = "cd" * 16
            self.registry.save(data)

        answer = self.go_back(self.params)
        self.assertEqual(answer.get("code"), "CHANGED", answer)
        self.assertEqual(jobs.status(), [])

    def test_go_back_restores_the_previous_version_with_an_older_registry_entry(self):
        with self.registry.locked():
            data = self.registry.load()
            del data["games"][self.game]["identity"]
            self.registry.save(data)

        with self.paused_job(self.params) as finish:
            record = finish()
            self.assertEqual(record["state"], "succeeded", record)
            self.assertEqual(record["result"]["commit"], self.first)

        self.assertEqual(release.installed(self.root)["commit"], self.first)
        self.assertIsNone(install_previous.previous(self.root))
