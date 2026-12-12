"""Offline exports and public uploads must use the same reviewed files."""

import hashlib
import io
import json
import zipfile
from pathlib import Path
from unittest import mock

from backend.catalog import game_card, github_setup, publish_github, release
from backend.library import jobs
from backend.library.publish import publish_git, share_rpcs
from tests.backend.library.publish.publish_fakes import REPO, PublishBase
from tests.support import git


class Sharing(PublishBase):
    def preview(self, **options):
        return self.call(action="preview", destination=str(self.home.base), **options)

    def test_export_folder_and_zip_have_exactly_the_reviewed_bytes_and_no_github(self):
        before = self.folder_bytes()
        with mock.patch.object(publish_github, "find_gh", side_effect=AssertionError):
            for fmt in ("folder", "zip"):
                check = self.preview(format=fmt)
                self.assertTrue(check["ok"], check)
                self.assertEqual((check["mode"], check["rom"]), ("source", "build/game.gbc"))
                out = self.call(action="export", review=check["review"])
                self.assertTrue(out["ok"], out)
                path = Path(out["path"])
                if fmt == "zip":
                    with zipfile.ZipFile(path) as zip:
                        data = {name: zip.read(name) for name in zip.namelist()}
                else:
                    data = {
                        file.relative_to(path).as_posix(): file.read_bytes()
                        for file in path.rglob("*")
                        if file.is_file()
                    }
                self.assertEqual(
                    {name: hashlib.sha256(value).hexdigest() for name, value in data.items()},
                    {item["path"]: item["sha256"] for item in check["manifest"]},
                )
                self.assertFalse(any(name.startswith(".hermretro") for name in data))
                self.assertTrue(json.loads(data["game.json"])["sourceAvailable"])
                self.assertEqual(self.call(action="export", review=check["review"])["code"], "REVIEW_REQUIRED")
                self.assertFalse(self.preview(format=fmt)["ok"])
        self.assertEqual(before, self.folder_bytes())

    def test_unfinished_project_without_docs_and_rom(self):
        (self.root / "README.md").unlink()
        (self.root / "build/game.gbc").unlink()
        (self.root / "cover.png").unlink()
        check = self.preview()
        self.assertTrue(check["ok"], check)
        self.assertIsNone(check["rom"])
        out = self.call(action="export", review=check["review"])
        card = json.loads((Path(out["path"]) / "game.json").read_text())
        self.assertFalse(card["romAvailable"])
        for key in ("rom", "romSha256", "builtWith"):
            self.assertNotIn(key, card)
        self.assertFalse(self.preview(mode="game")["ok"])

    def test_changed_source_cannot_ship_stale_rom_even_as_game_only(self):
        (self.root / "assets").mkdir(exist_ok=True)
        (self.root / "assets" / "new.png").write_bytes(b"new")
        checked = self.preview()
        self.assertTrue(checked["ok"], checked)
        self.assertIsNone(checked["rom"])
        self.assertFalse(self.preview(mode="game")["ok"])
        self.github_repo()
        answer = self.publish()
        card = json.loads(git(self.remote(REPO), "show", answer["commit"] + ":game.json"))
        self.assertFalse(card["romAvailable"])
        self.assertFalse(release.unpublished_changes(self.root))
        self.assertNotIn("build/game.gbc", git(self.remote(REPO), "ls-tree", "-r", "--name-only", answer["commit"]))

    def test_change_after_review_or_new_target_cannot_be_overwritten(self):
        check = self.preview()
        Path(check["path"]).mkdir()
        self.assertEqual(self.call(action="export", review=check["review"])["code"], "REVIEW_CHANGED")
        self.assertEqual(list(Path(check["path"]).iterdir()), [])
        self.github_repo()
        checked = self.call(action="check", changes="First.")
        (self.root / "README.md").write_text("# Changed")
        self.assertEqual(self.call(action="push", review=checked["review"])["code"], "REVIEW_CHANGED")
        self.assertEqual(self.refs(), {})

    def test_source_to_game_only_reviews_deletions_and_retains_history(self):
        self.github_repo()
        first = self.publish()
        checked = self.call(action="check", mode="game", changes="ROM.")
        self.assertTrue(checked["ok"], checked)
        self.assertTrue(any(path.endswith(".gbsproj") for path in checked["removed"]))
        self.assertIn("PUBLIC_HISTORY", [f["code"] for f in checked["warnings"]])
        answer = self.call(action="push", review=checked["review"])
        self.assertTrue(answer["ok"], answer)
        record = release.published(self.root)
        self.assertFalse(record["source"])
        self.assertEqual(record["history"][0]["commit"], first["commit"])
        tree = git(self.remote(REPO), "ls-tree", "-r", "--name-only", answer["commit"])
        self.assertNotIn(".gbsproj", tree)
        self.assertIn("build/game.gbc", tree)

    def test_creation_is_explicit_and_rechecks_new_id(self):
        def create(account, repo):
            self.github_repo(repo)
            return 77

        with mock.patch.object(publish_github, "create", side_effect=create) as create_call:
            checked = self.call(action="check", changes="First.")
            create_call.assert_not_called()
            answer = self.call(action="push", review=checked["review"])
            self.assertTrue(answer["ok"], answer)
            create_call.assert_called_once()

    def test_edit_during_push_is_not_reverted(self):
        self.github_repo()
        push = publish_git.push

        def edited(*args, **kwargs):
            game_card.set_fields(self.root, {"author": "My edit"})
            push(*args, **kwargs)

        with mock.patch.object(publish_git, "push", side_effect=edited):
            self.publish()
        self.assertEqual(game_card.load(self.root)["author"], "My edit")
        self.assertTrue(release.unpublished_changes(self.root))

    def test_studio_review_cannot_be_consumed_in_chat_and_cancel_stops_commit(self):
        with mock.patch("backend.hermes.host.serves_studio", return_value=True):
            rpc = share_rpcs.rpc_game_share(None)
            result = rpc({"id": self.game_id, "action": "review", "destination": str(self.home.base)})
            self.assertTrue(result["ok"], result)
            self.assertEqual(self.call(action="export", review=result["review"])["code"], "REVIEW_REQUIRED")
            job = jobs.Job("test", {"kind": "export", "game": self.game_id}, "test", None)
            with mock.patch.dict(jobs._jobs, {"test": job}):
                self.assertTrue(jobs.cancel_share("test", self.game_id)["ok"])
                with self.assertRaises(jobs.JobError):
                    job.commit("saving")

    def test_cli_download_with_wrong_checksum_never_installs(self):
        with (
            mock.patch.object(github_setup, "find_gh", return_value=None),
            mock.patch.object(github_setup.urllib.request, "urlopen", return_value=io.BytesIO(b"wrong")),
        ):
            with self.assertRaisesRegex(OSError, "verification"):
                github_setup.install()
            self.assertFalse(github_setup.binary().exists())

    def test_legacy_publish_and_renamed_repo_use_original_id_and_show_removals(self):
        self.github_repo()
        self.publish()
        record = release.published(self.root)
        from backend.catalog import layout

        record.pop("files")
        layout.write_state(self.root, layout.PUBLISH_FILE, record)
        renamed = "pixel-maker/Comet"
        self.remote(REPO).rename(self.remote(renamed))
        self.github_repo(renamed)
        self.fixture["api"]["repositories/77"] = self.fixture["api"]["repos/" + renamed]
        del self.fixture["api"]["repos/" + REPO]
        self.write_fixture()
        check = self.call(action="check", mode="game", changes="ROM only.")
        self.assertTrue(check["ok"], check)
        self.assertEqual(check["repo"]["name"], renamed)
        self.assertTrue(any(path.endswith(".gbsproj") for path in check["removed"]))
        self.assertTrue(self.call(action="push", review=check["review"])["ok"])
        self.assertEqual(release.published(self.root)["repo"], renamed)

    def test_exchange_is_bound_to_the_account_and_the_game(self):
        self.github_repo()
        report = self.call(action="check", changes="First.")
        self.fixture["api"]["user"]["body"]["id"] += 1
        self.write_fixture()
        answer = self.call(action="push", review=report["review"])
        self.assertEqual(answer["code"], "REVIEW_CHANGED")
        self.assertEqual(self.refs(), {})

    def test_setup_does_not_keep_fallback_credentials(self):
        import tempfile

        login = github_setup.Login()
        with (
            tempfile.TemporaryDirectory(dir=self.home.base) as folder,
            mock.patch.object(github_setup, "config", return_value=Path(folder) / "config"),
        ):
            temp = tempfile.TemporaryDirectory(dir=folder)
            hosts = Path(temp.name) / "hosts.yml"
            hosts.write_text("github.com:\n    oauth_token: example\n")
            process = mock.Mock(stdout=io.StringIO("First copy your one-time code: TEST-CODE\n"))
            process.wait.return_value = 0
            login._finish(process, temp)
            self.assertFalse(hosts.exists())
            self.assertFalse(github_setup.config().exists())
            self.assertIsNone(login.state()["userCode"])
            self.assertIn("keyring", login.state()["error"])

    def test_project_with_mixed_descriptors_is_never_guessed(self):
        (self.root / "gbdk.json").write_text("{}")
        self.assertIn("AMBIGUOUS_PROJECT", [item["code"] for item in self.preview()["blocking"]])
