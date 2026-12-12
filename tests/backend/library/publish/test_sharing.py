"""Offline exports and public uploads must use the same reviewed files."""

import hashlib
import io
import json
import os
import subprocess
import sys
import zipfile
from pathlib import Path
from unittest import mock

from backend.catalog import game_card, github_setup, install_check, layout, publish_github, release
from backend.library import hooks, jobs
from backend.library.publish import publish_git, reviews, share_rpcs
from tests.backend.library.publish.publish_fakes import CHAT, REPO, PublishBase
from tests.support import git, record_build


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

    def test_source_limits_count_only_the_rom_that_will_ship(self):
        (self.root / "README.md").unlink()  # isolate this limit from the README allowance
        rom_size = (self.root / "build/game.gbc").stat().st_size
        scene = self.root / "project/scene.gbsres"
        scene.write_text("[]")  # same length, different source digest
        stale = self.preview()
        self.assertIsNone(stale["rom"])
        limits = {
            "MAX_FILES": (len(stale["manifest"]), "TOO_MANY"),
            "MAX_TOTAL_BYTES": (sum(item["size"] for item in stale["manifest"]) + rom_size // 2, "TOO_LARGE"),
        }
        for limit, (maximum, code) in limits.items():
            with self.subTest(limit=limit), mock.patch.object(install_check, limit, maximum):
                scene.write_text("[]")
                ready = self.preview()
                self.assertTrue(ready["ok"], ready)
                self.assertEqual(ready["manifest"], stale["manifest"])
                scene.write_text("{}")
                blocked = self.preview()
                self.assertEqual([item["code"] for item in blocked["blocking"]], [code])
                self.assertNotIn("review", blocked)

    def test_export_counts_only_the_readme_that_ships(self):
        (self.root / "build/game.gbc").unlink()
        readme = self.root / "README.md"
        readme.write_text(f"{layout.MARKERS[0]}\n# Starter\n")
        manifest = self.preview()["manifest"]
        self.assertNotIn("README.md", [file["path"] for file in manifest])
        with mock.patch.object(install_check, "MAX_FILES", len(manifest)):
            review = self.preview()
            self.assertTrue(review["ok"], review)
            out = self.call(action="export", review=review["review"])
            self.assertFalse((Path(out["path"]) / "README.md").exists())
            readme.write_text("# My game\n")
            blocked = self.preview(name="with-readme")
            self.assertEqual([item["code"] for item in blocked["blocking"]], ["TOO_MANY"])

    def test_export_counts_the_rewritten_card_at_the_byte_limit(self):
        (self.root / "README.md").unlink()  # isolate this limit from the README allowance
        (self.root / "project/scene.gbsres").write_text("[]")
        stale = self.preview()
        self.assertIsNone(stale["rom"])
        size = sum(item["size"] for item in stale["manifest"])
        with mock.patch.object(install_check, "MAX_TOTAL_BYTES", size):
            ready = self.preview()
            self.assertTrue(ready["ok"], ready)
            out = self.call(action="export", review=ready["review"])
            actual = sum(file.stat().st_size for file in Path(out["path"]).rglob("*") if file.is_file())
            self.assertEqual(actual, size)
        with mock.patch.object(install_check, "MAX_TOTAL_BYTES", size - 1):
            blocked = self.preview(name="too-large")
            self.assertEqual([item["code"] for item in blocked["blocking"]], ["TOO_LARGE"])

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
        self.assertTrue(record["everSource"])
        (self.root / "README.md").write_text("# Another update")
        review = self.call(action="check", mode="game", changes="Update.")
        self.assertIn("PUBLIC_HISTORY", [f["code"] for f in review["warnings"]])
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
        record.pop("files")
        layout.write_state(self.root, layout.PUBLISH_FILE, record)
        unchanged = self.call(action="check", changes="First.")
        self.assertIn("NO_CHANGES", [item["code"] for item in unchanged["blocking"]])
        self.assertEqual((unchanged["changed"], unchanged["removed"]), ([], []))
        renamed = "pixel-maker/Comet"
        self.remote(REPO).rename(self.remote(renamed))
        self.github_repo(renamed)
        self.fixture["api"]["repositories/77"] = self.fixture["api"]["repos/" + renamed]
        del self.fixture["api"]["repos/" + REPO]
        self.write_fixture()
        check = self.call(action="check", mode="game", changes="ROM only.")
        self.assertTrue(check["ok"], check)
        self.assertEqual(check["repo"]["name"], renamed)
        self.assertNotIn("cover.png", check["changed"])
        self.assertNotIn("build/game.gbc", check["changed"])
        self.assertIn("game.json", check["changed"])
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

    def test_game_only_uses_current_build_even_when_source_layout_is_ambiguous(self):
        (self.root / "gbdk.json").write_text("{}")
        self.assertFalse(self.preview()["ok"])
        check = self.preview(mode="game")
        self.assertTrue(check["ok"], check)
        out = self.call(action="export", review=check["review"])
        self.assertTrue(out["ok"], out)
        self.assertEqual(
            (Path(out["path"]) / "build/game.gbc").read_bytes(), (self.root / "build/game.gbc").read_bytes()
        )
        self.github_repo()
        answer = self.publish(mode="game")
        files = git(self.remote(REPO), "ls-tree", "-r", "--name-only", answer["commit"])
        self.assertIn("build/game.gbc", files)
        self.assertNotIn("gbdk.json", files)
        self.assertNotIn(".gbsproj", files)
        self.assertNotIn("project/", files)

    def test_game_only_without_project_needs_last_successful_build(self):
        next(self.root.glob("*.gbsproj")).unlink()
        self.assertFalse(self.preview(mode="game")["ok"])
        (self.root / "project").rename(self.home.base / "saved-project")
        self.assertFalse(self.preview()["ok"])
        check = self.preview(mode="game")
        self.assertTrue(check["ok"], check)
        self.github_repo()
        result = self.publish(mode="game")
        license_text = git(self.remote(REPO), "show", result["commit"] + ":LICENSE")
        self.assertIn("Pixel Maker", license_text)
        self.assertEqual(license_text.strip(), (self.root / "LICENSE").read_text().strip())
        record_build(self.root, ok=False)
        self.assertFalse(self.preview(mode="game")["ok"])

    def test_startup_prunes_abandoned_reviews_and_keeps_current_ones(self):
        first = self.preview()["review"]
        second = self.preview()["review"]
        folder = reviews._folder()
        abandoned = folder / (reviews.digest(first) + ".json")
        os.utime(abandoned, (1, 1))
        hooks.start_install_review_cleanup()
        self.assertFalse(abandoned.exists())
        self.assertEqual(self.call(action="export", review=first)["code"], "REVIEW_REQUIRED")
        self.assertTrue(self.call(action="export", review=second)["ok"])

    def test_review_survives_a_new_turn_and_is_consumed_once(self):
        report = self.preview()
        key = report["review"]
        scope = ("chat", str(self.root), CHAT, CHAT, "export")
        script = """
import json,sys
from backend.library.publish import reviews
scope=tuple(json.loads(sys.argv[2]))
key=sys.argv[1]
summary=reviews.get(key,scope).summary
print(json.dumps(reviews.get(key,scope,consume=True).summary==summary))
"""
        result = subprocess.run(
            [sys.executable, "-c", script, key, json.dumps(scope)], capture_output=True, text=True, check=True
        )
        self.assertTrue(json.loads(result.stdout))
        again = self.call(action="export", review=key)
        self.assertEqual(again["code"], "REVIEW_REQUIRED")
        self.assertIn("fresh confirmation", again["nextStep"])

    def test_git_must_still_be_available_before_creating_a_public_repository(self):
        checked = self.call(action="check", changes="First.")
        with (
            mock.patch.object(github_setup, "git", return_value=None),
            mock.patch.object(publish_github, "create") as create,
        ):
            refused = self.call(action="check", changes="First.")
            self.assertNotIn("review", refused)
            self.assertIn("NO_GIT", [item["code"] for item in refused["blocking"]])
            answer = self.call(action="push", review=checked["review"])
            self.assertEqual(answer["code"], "NO_GIT")
            self.assertIn("Share → GitHub", answer["nextStep"])
            create.assert_not_called()

    def test_artwork_limits_apply_only_to_source(self):
        art = self.root / "art"
        art.mkdir(exist_ok=True)
        with (art / "original.png").open("wb") as handle:
            handle.truncate(21 * 1024 * 1024)
        self.assertIn("FILE_TOO_LARGE", [f["code"] for f in self.preview()["blocking"]])
        reviewed = self.preview(mode="game")
        self.assertTrue(reviewed["ok"], reviewed)
        self.assertTrue(self.call(action="export", review=reviewed["review"])["ok"])
        self.github_repo()
        self.publish(mode="game")
        self.assertFalse(release.unpublished_changes(self.root))
        blocked = self.call(action="check", changes="Include source.")
        self.assertIn("FILE_TOO_LARGE", [item["code"] for item in blocked["blocking"]])
        self.assertEqual((blocked["changed"], blocked["removed"]), ([], []))
