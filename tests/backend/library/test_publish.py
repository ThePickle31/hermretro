"""Publishing a game to GitHub (backend/library/publish.py, publish_copy.py, publish_git.py, publish_tools.py): the first
publish and updates, what a failed or uncertain push leaves, and the refusals that keep someone else's work safe. GitHub
is a fake gh and local bare repositories (publish_fakes.py).

Run alone: python -m unittest tests.backend.library.test_publish
"""

import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.hermes import host  # noqa: E402 - the repository root goes on sys.path first
from backend.library import game_card, install_check, publish_git, release  # noqa: E402
from tests.backend.library.publish_fakes import NOREPLY, REPO, TOKEN, PublishBase  # noqa: E402
from tests.support import git, make_installed_game, make_project  # noqa: E402


def codes(answer: dict) -> list[str]:
    return [item["code"] for item in answer.get("blocking", answer.get("problems", []))]


class FirstPublish(PublishBase):
    def test_check_then_push_to_the_empty_repo_on_its_default_branch_with_its_tag(self):
        self.github_repo(branch="trunk")
        checked = self.call(action="check")
        self.assertTrue(checked["ok"], checked["blocking"])
        self.assertEqual(checked["github"]["login"], "pixel-maker")
        self.assertEqual(
            (checked["version"], checked["licence"], checked["copyright"]), ("0.0.1", "MIT", "Pixel Maker")
        )
        self.assertEqual((checked["repo"]["name"], checked["repo"]["state"]), (REPO, "empty"))
        self.assertEqual(checked["card"]["coverPath"], str(self.root / "cover.png"))
        self.assertIn("build/game.gbc", checked["files"])
        self.assertIn("draft the changelog line", checked["nextStep"])
        planned = self.call(action="check", repo=REPO, changes="First release.")
        self.assertTrue(planned["ok"], planned["blocking"])
        self.assertIn("ready to upload, or change something?", planned["nextStep"])
        self.assertIsNone(release.published(self.root), "check publishes nothing")

        answer = self.publish()
        self.assertEqual((answer["version"], answer["tag"], answer["branch"]), ("0.0.1", "v0.0.1", "trunk"))
        self.assertEqual(self.refs(), {"refs/heads/trunk": answer["commit"], "refs/tags/v0.0.1": answer["commit"]})
        bare = self.remote(REPO)
        self.assertEqual(git(bare, "log", "-1", "--format=%an <%ae>|%cn <%ce>", answer["commit"]),
                         f"Pixel Maker <{NOREPLY}>|Pixel Maker <{NOREPLY}>")  # fmt: skip
        self.assertEqual(git(bare, "rev-list", "--parents", "-n", "1", answer["commit"]), answer["commit"])
        tree = git(bare, "ls-tree", "-r", "--name-only", answer["commit"]).splitlines()
        self.assertEqual(sorted(tree), release.files(self.root, source=True))
        record = release.published(self.root)
        self.assertEqual(
            (record["repo"], record["repoId"], record["branch"], record["version"]), (REPO, 77, "trunk", "0.0.1")
        )
        self.assertEqual(record["payload"], release.payload_digest(self.root, source=True))
        self.assertIn("## 0.0.1 (", (self.root / "CHANGELOG.md").read_text())
        self.assertIn("First release.", (self.root / "CHANGELOG.md").read_text())
        self.assertEqual(game_card.load(self.root)["author"], "Pixel Maker")
        self.assertIsNone(release.pending(self.root))
        self.assertIn("NO_CHANGES", codes(self.call(action="check")))
        self.assertEqual(self.call(action="push", changes="Again.")["code"], "NO_CHANGES")

    def test_gh_uses_one_account_without_prompts_and_the_token_is_kept_nowhere(self):
        self.github_repo()
        self.enterContext(mock.patch.dict("os.environ", {"GITHUB_TOKEN": "ghp_" + "x" * 36}))
        self.publish()
        api = [call for call in self.gh_calls() if call["args"][:1] == ["api"]]
        self.assertTrue(api)
        self.assertTrue(all(call["token"] == TOKEN and call["other"] is None for call in api))
        self.assertTrue(all(call["prompt"] == "1" and call["host"] == "github.com" for call in self.gh_calls()))
        for path in self.root.rglob("*"):
            if path.is_file():
                self.assertNotIn(TOKEN.encode(), path.read_bytes(), path)

    def test_an_email_shaped_github_name_is_never_used(self):
        self.fixture["api"]["user"]["body"]["name"] = "pm@example.invalid"
        self.github_repo()
        answer = self.publish()
        self.assertEqual(
            git(self.remote(REPO), "log", "-1", "--format=%an <%ae>", answer["commit"]), f"pixel-maker <{NOREPLY}>"
        )
        self.assertEqual(game_card.load(self.root)["author"], "pixel-maker")
        self.assertNotIn("example.invalid", (self.root / "LICENSE").read_text())

    def test_an_ignored_build_folder_never_drops_the_rom(self):
        (self.root / ".gitignore").write_text("build/\n*.gbc\n")  # the user's own rules
        layout_rom = "build/game.gbc"
        self.github_repo()
        answer = self.publish()
        tree = git(self.remote(REPO), "ls-tree", "-r", "--name-only", answer["commit"]).splitlines()
        self.assertIn(layout_rom, tree)
        blob = git(self.remote(REPO), "rev-parse", f"{answer['commit']}:{layout_rom}")
        self.assertEqual(blob, publish_git.blob_id((self.root / layout_rom).read_bytes()))

    def test_a_repo_with_commits_or_only_tags_is_never_pushed_into(self):
        self.github_repo()
        self.push_from_elsewhere(ref="refs/heads/main")
        self.assertIn("REPO_NOT_EMPTY", codes(self.call(action="check")))
        before = self.refs()
        self.assertEqual(self.call(action="push", repo=REPO, changes="First.")["code"], "REPO_NOT_EMPTY")
        self.assertEqual(self.refs(), before)
        tags_only = "pixel-maker/Tags-Only"
        self.github_repo(tags_only)
        self.push_from_elsewhere(tags_only, ref="refs/tags/v9")
        self.assertEqual(self.call(action="push", repo=tags_only, changes="First.")["code"], "REPO_NOT_EMPTY")
        self.assertEqual(list(self.refs(tags_only)), ["refs/tags/v9"])

    def test_a_missing_repo_is_created_by_the_skill_and_an_unknown_one_is_never_taken_for_missing(self):
        checked = self.call(action="check")
        self.assertEqual((checked["repo"]["state"], checked["repo"]["available"]), ("missing", True))
        self.assertNotIn("REPO_MISSING", codes(checked), "the skill creates it after the user says ready")
        refused = self.call(action="push", repo=REPO, changes="First.")
        self.assertEqual(refused["code"], "REPO_MISSING")
        self.assertIn("gh repo create", refused["nextStep"])
        for status, headers in ((403, {}), (429, {"Retry-After": "60"})):
            self.github_repo(status=status, headers=headers, empty_bare=False)
            checked = self.call(action="check")
            unknown = [item for item in checked["blocking"] if item["code"] == "REPO_UNKNOWN"]
            self.assertEqual((checked["repo"]["state"], unknown[0]["status"]), ("unknown", status))
            refused = self.call(action="push", repo=REPO, changes="First.")
            self.assertEqual((refused["code"], refused["status"]), ("REPO_UNKNOWN", status))
        self.assertEqual(refused["retryAfter"], 60)

    def test_a_home_path_in_the_changelog_line_blocks_the_push(self):
        self.github_repo()
        before = self.folder_bytes()
        refused = self.call(action="push", repo=REPO, changes="Fixed the save path in /Users/u/Desktop/space.")
        self.assertEqual(refused["code"], "HOME_PATH", refused)
        self.assertEqual(self.refs(), {})
        self.assertEqual(self.folder_bytes(), before, "the line went only into the private copy")

    def test_a_licence_of_the_users_own_that_disagrees_is_a_conflict(self):
        self.github_repo()
        (self.root / "LICENSE").write_text("GNU General Public License v3\nCopyright 2026 Someone Else\n")
        self.assertIn("LICENSE_CONFLICT", codes(self.call(action="check")))
        self.assertEqual(self.call(action="push", repo=REPO, changes="First.")["code"], "LICENSE_CONFLICT")
        (self.root / "LICENSE").write_text("MIT License\n\nCopyright (c) 2026 Pixel Maker\n\nPermission is granted.\n")
        self.assertNotIn("LICENSE_CONFLICT", codes(self.call(action="check")))
        self.publish()
        self.assertIn("Permission is granted.", (self.root / "LICENSE").read_text(), "the user's own is kept")


class Updates(PublishBase):
    def setUp(self):
        super().setUp()
        self.github_repo()
        (self.root / "assets" / "sprites").mkdir(parents=True, exist_ok=True)
        (self.root / "assets" / "sprites" / "old.png").write_bytes(b"\x89PNG old")
        self.rebuild()
        self.first = self.publish()["commit"]

    def change(self) -> None:
        (self.root / "assets" / "sprites" / "old.png").unlink()
        (self.root / "project" / "scene.gbsres").write_text('{"name": "Second"}')
        self.rebuild()

    def test_an_update_is_a_direct_child_of_the_recorded_commit_and_deleted_files_are_gone(self):
        self.change()
        answer = self.publish("A second scene.")
        self.assertEqual(answer["version"], "0.0.2")
        bare = self.remote(REPO)
        self.assertEqual(
            git(bare, "rev-list", "--parents", "-n", "1", answer["commit"]), f"{answer['commit']} {self.first}"
        )
        tree = git(bare, "ls-tree", "-r", "--name-only", answer["commit"]).splitlines()
        self.assertNotIn("assets/sprites/old.png", tree)
        self.assertEqual(self.refs()["refs/tags/v0.0.1"], self.first)
        self.assertEqual(self.refs()["refs/tags/v0.0.2"], answer["commit"])
        changelog = (self.root / "CHANGELOG.md").read_text()
        self.assertLess(changelog.index("## 0.0.2 ("), changelog.index("## 0.0.1 ("))
        self.assertEqual(game_card.load(self.root)["gameVersion"], "0.0.2")

    def test_a_failed_push_leaves_the_game_as_it_was_and_a_retry_takes_its_version_from_the_record(self):
        self.change()
        before, refs = self.folder_bytes(), self.refs()
        with mock.patch.object(publish_git, "push", side_effect=publish_git.PublishGitError("PUSH_FAILED", "no")):
            refused = self.call(action="push", repo=REPO, changes="Bigger words.", bump="minor")
        self.assertEqual(refused["code"], "PUSH_FAILED")
        self.assertEqual(self.folder_bytes(), before)
        self.assertEqual(self.refs(), refs)
        answer = self.publish("The right words.")
        self.assertEqual(answer["version"], "0.0.2", "from the last publish, not the failed try")
        changelog = (self.root / "CHANGELOG.md").read_text()
        self.assertEqual(changelog.count("\n## "), 2)
        self.assertNotIn("0.1.0", changelog)
        self.assertNotIn("Bigger words.", changelog)

    def test_a_push_that_reached_github_but_was_not_recorded_is_finished_by_the_next_call(self):
        self.change()
        with (
            mock.patch.object(release, "record_publish", side_effect=OSError("disk full")),
            self.assertLogs("backend.hermes.host", "ERROR"),
        ):
            failed = self.call(action="push", repo=REPO, changes="A second scene.")
        self.assertEqual(failed["code"], "ADAPTER_ERROR")
        self.assertEqual(release.published(self.root)["version"], "0.0.1")
        self.assertIsNotNone(release.pending(self.root))
        self.assertEqual(self.call(action="check")["settled"]["result"], "finished")
        self.assertEqual(release.published(self.root)["version"], "0.0.2")
        self.assertIsNone(release.pending(self.root))
        self.assertIn("NO_CHANGES", codes(self.call(action="check")))
        self.assertEqual(release.published(self.root)["commit"], self.refs()["refs/heads/main"])

    def test_a_push_git_called_failed_after_it_reached_github_counts(self):
        self.change()
        real = publish_git.push

        def lost(*args, **kwargs):
            real(*args, **kwargs)
            raise publish_git.PublishGitError("TIMEOUT", "git took too long")

        with mock.patch.object(publish_git, "push", side_effect=lost):
            answer = self.publish("A second scene.")
        self.assertEqual(release.published(self.root)["commit"], answer["commit"])

    def test_someone_elses_push_is_never_overwritten(self):
        self.change()
        theirs = self.push_from_elsewhere()
        self.assertIn("REMOTE_MOVED", codes(self.call(action="check")))
        refused = self.call(action="push", repo=REPO, changes="A second scene.")
        self.assertEqual(refused["code"], "REMOTE_MOVED")
        self.assertIn("Never push by hand", refused["nextStep"])
        self.assertEqual(self.refs()["refs/heads/main"], theirs)

    def test_a_branch_deleted_after_the_read_is_not_made_again(self):
        self.change()
        real = publish_git.push

        def deleted_first(*args, **kwargs):
            git(self.remote(REPO), "update-ref", "-d", "refs/heads/main")
            return real(*args, **kwargs)

        before = self.folder_bytes()
        with mock.patch.object(publish_git, "push", side_effect=deleted_first):
            refused = self.call(action="push", repo=REPO, changes="A second scene.")
        self.assertEqual(refused["code"], "REMOTE_MOVED")
        self.assertEqual(self.refs(), {"refs/tags/v0.0.1": self.first})
        self.assertEqual(self.folder_bytes(), before)
        self.assertIsNone(release.pending(self.root))

    def test_an_update_goes_only_to_the_recorded_repo(self):
        self.change()
        refused = self.call(action="push", repo="pixel-maker/Elsewhere", changes="A second scene.")
        self.assertEqual(refused["code"], "OTHER_REPO")


class Refusals(PublishBase):
    def test_gh_missing_or_signed_out_is_step_two(self):
        with mock.patch("backend.library.publish_github.find_gh", return_value=None):
            checked = self.call(action="check")
        self.assertEqual(checked["github"]["installed"], False)
        self.assertIn("GH_MISSING", codes(checked))
        self.fixture["token"] = None
        self.write_fixture()
        checked = self.call(action="check")
        self.assertIn("GH_SIGNED_OUT", codes(checked))
        self.assertIn("gh auth login", checked["nextStep"])
        self.assertEqual(self.call(action="push", repo=REPO, changes="First.")["code"], "GH_SIGNED_OUT")

    def test_no_error_carries_the_token(self):
        self.fixture["api"][f"repos/{REPO}"] = {"broken": f"HTTP 502: bad gateway for token {TOKEN}"}
        self.write_fixture()
        for answer in (self.call(action="check"), self.call(action="push", repo=REPO, changes="First.")):
            self.assertNotIn(TOKEN, str(answer))
        self.fixture["api"]["user"] = {"broken": f"could not authenticate {TOKEN}"}
        self.write_fixture()
        self.assertNotIn(TOKEN, str(self.call(action="check")))

    def test_an_installed_game_is_remixed_before_it_is_published(self):
        chat = "chat-installed"
        _, root = make_installed_game(self.home, source=True, chat=chat, title="Their Game")
        self.github_repo("pixel-maker/Their-Game")
        self.assertIn("NOT_YOURS", codes(self.call(chat, action="check")))
        refused = self.call(chat, action="push", repo="pixel-maker/Their-Game", changes="Mine now.")
        self.assertEqual(refused["code"], "NOT_YOURS")
        self.assertEqual(self.refs("pixel-maker/Their-Game"), {})
        self.assertIsNone(release.published(root))

    def test_only_the_games_own_chat_publishes_and_a_push_needs_its_words(self):
        self.github_repo()
        self.assertEqual(self.call("another-chat", action="check")["code"], "NO_PROJECT")
        with mock.patch.object(host, "_chat_project", return_value=str(self.root)):  # another chat that touched it
            self.assertEqual(self.call("another-chat", action="check")["code"], "GAME_CHAT_ONLY")
        loose = make_project(self.home.base, "Loose Game")  # selected on a lane, not in the library
        with mock.patch.object(host, "_chat_project", return_value=str(loose)):
            self.assertEqual(self.call("another-chat", action="check")["code"], "GAME_CHAT_ONLY")
        self.assertEqual(self.call(action="push", repo=REPO)["code"], "INVALID_ARGUMENTS")
        self.assertEqual(
            self.call(action="push", changes="First.")["code"], "INVALID_ARGUMENTS", "a first push names repo"
        )
        self.assertEqual(self.call(action="push", repo=REPO, changes="One\nTwo")["code"], "INVALID_ARGUMENTS")
        self.assertEqual(self.call(action="push", repo="../x", changes="First.")["code"], "INVALID_ARGUMENTS")
        self.assertEqual(self.call(action="push", repo=REPO, changes="First.", copyright="me@example.invalid")["code"],
                         "INVALID_ARGUMENTS")  # fmt: skip
        self.assertEqual(self.call(action="publish")["code"], "INVALID_ARGUMENTS")
        self.assertEqual(self.refs(), {})

    def test_an_account_that_cannot_push_is_refused(self):
        self.github_repo(push=False)
        self.assertEqual(self.call(action="push", repo=REPO, changes="First.")["code"], "NO_ACCESS")


class Payload(PublishBase):
    def test_the_install_limits_count_only_the_files_the_publish_holds(self):
        backup = self.root / "project" / "scene.gbsres.bak"
        backup.write_bytes(b"x" * 65536)  # GB Studio's leftovers beside a saved file: never published
        (self.root / "project" / "scene.gbsres.new").write_bytes(b"x" * 65536)
        self.rebuild()
        names = release.files(self.root, source=True)
        size = sum((self.root / name).stat().st_size for name in names)
        self.github_repo()
        with (
            mock.patch.object(install_check, "MAX_TOTAL_BYTES", size + 8192),
            mock.patch.object(install_check, "MAX_FILES", len(names)),
        ):
            checked = self.call(action="check", repo=REPO, changes="First release.")
            self.assertTrue(checked["ok"], checked["blocking"])
            answer = self.publish()
        tree = git(self.remote(REPO), "ls-tree", "-r", "--name-only", answer["commit"]).splitlines()
        self.assertEqual(sorted(tree), names)
        self.assertNotIn("ROM_OLD", codes(self.call(action="check")), "judged by the game's own sources")


if __name__ == "__main__":
    unittest.main()
