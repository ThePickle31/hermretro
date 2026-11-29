"""What a push whose outcome is unknown leaves, and how the next call settles it (backend/library/publish.py): a push
GitHub may have taken is never reported as failed, an accepted one is recorded though the branch moved since, and the
changelog gets one entry of this release without losing one it inherited. GitHub is a fake gh and local bare
repositories (publish_fakes.py).

Run alone: python -m unittest tests.backend.library.test_publish_outcome
"""

import sys
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import publish_copy, publish_git, publish_tools, release  # noqa: E402 - the repository root first
from tests.backend.library.publish_fakes import REPO, PublishBase  # noqa: E402
from tests.backend.library.test_publish import codes  # noqa: E402
from tests.support import git  # noqa: E402

INHERITED = "# Changelog\n\n## 0.0.1 (2025-01-01)\n\nThe original game.\n"


class Outcome(PublishBase):
    def setUp(self):
        super().setUp()
        self.github_repo()
        self.first = self.publish()["commit"]
        (self.root / "project" / "scene.gbsres").write_text('{"name": "Second"}')
        self.rebuild()

    def push_lost(self, *, reached: bool) -> dict:
        """A push whose connection drops (after GitHub took it when ``reached``), the ref lookup after it failing."""
        real_push, real_refs, pushed = publish_git.push, publish_git.remote_refs, []

        def push(*args, **kwargs):
            pushed.append(True)
            if reached:
                real_push(*args, **kwargs)
            raise publish_git.PublishGitError("TIMEOUT", "git took too long")

        def refs(*args, **kwargs):
            if pushed:
                raise publish_git.PublishGitError("TIMEOUT", "git took too long")
            return real_refs(*args, **kwargs)

        with mock.patch.object(publish_git, "push", push), mock.patch.object(publish_git, "remote_refs", refs):
            return self.call(action="push", repo=REPO, changes="A second scene.")

    def unrecorded_push(self) -> None:
        """A push GitHub took whose record could not be written."""
        with (
            mock.patch.object(release, "record_publish", side_effect=OSError("disk full")),
            self.assertLogs("backend.hermes.host", "ERROR"),
        ):
            self.call(action="push", repo=REPO, changes="A second scene.")
        self.assertIsNotNone(release.pending(self.root))

    def test_a_push_whose_outcome_is_unknown_is_never_reported_as_failed(self):
        for reached, version, result in ((False, "0.0.1", "dropped"), (True, "0.0.2", "finished")):
            unknown = self.push_lost(reached=reached)
            self.assertEqual(unknown["code"], "PUBLISH_UNCONFIRMED", unknown)
            self.assertIn("Run check again", unknown["nextStep"])
            self.assertNotIn("nothing was published", unknown["nextStep"])
            self.assertIsNotNone(release.pending(self.root), "kept while GitHub cannot say")
            checked = self.call(action="check")
            self.assertIsNone(release.pending(self.root))
            self.assertEqual(release.published(self.root)["version"], version)
            self.assertEqual(
                (checked["settled"]["result"], checked["settled"]["version"], checked["settled"]["url"]),
                (result, "0.0.2", f"https://github.com/{REPO}"),
            )
            self.assertEqual(checked["nextStep"], publish_tools.SETTLED[result], "that push is reported, none started")
            self.assertIsNone(self.call(action="check")["settled"], "settled once")

    def test_a_settled_push_is_reported_though_what_check_would_do_next_fails(self):
        self.unrecorded_push()
        with mock.patch.object(publish_copy, "staging", side_effect=OSError(28, "No space left on device")):
            checked = self.call(action="check")
        self.assertEqual(
            (checked["settled"]["result"], checked["settled"]["version"], checked["settled"]["url"]),
            ("finished", "0.0.2", f"https://github.com/{REPO}"),
        )
        self.assertEqual(checked["nextStep"], publish_tools.SETTLED["finished"], "that push is reported, none planned")
        self.assertNotIn("version", checked, "no next release")
        self.assertEqual(release.published(self.root)["version"], "0.0.2")

    def test_a_404_keeps_the_record_of_a_push_github_may_have_taken(self):
        self.unrecorded_push()
        found = self.fixture["api"].pop(f"repos/{REPO}")  # made private: this account now gets a 404
        self.write_fixture()
        for _ in range(2):
            checked = self.call(action="check")
            self.assertIn("PUBLISH_UNCONFIRMED", codes(checked))
            self.assertIsNotNone(release.pending(self.root), "a 404 proves nothing about the refs")
            self.assertEqual(release.published(self.root)["version"], "0.0.1")
        self.fixture["api"][f"repos/{REPO}"] = found  # public again
        self.write_fixture()
        checked = self.call(action="check")
        self.assertEqual((checked["settled"]["result"], release.published(self.root)["version"]), ("finished", "0.0.2"))

    def test_an_accepted_release_is_recorded_though_the_branch_moved_since(self):
        self.unrecorded_push()
        tag = self.refs()["refs/tags/v0.0.2"]
        self.push_from_elsewhere()
        self.assertEqual(self.call(action="check")["settled"]["result"], "finished")
        self.assertEqual(
            (release.published(self.root)["version"], release.published(self.root)["commit"]), ("0.0.2", tag)
        )
        self.assertIsNone(release.pending(self.root))
        self.assertIn("REMOTE_MOVED", codes(self.call(action="check")), "the branch check then blocks a further push")
        self.assertEqual((self.root / "CHANGELOG.md").read_text().count("## 0.0.2 ("), 1)

    def test_a_pending_push_is_not_recorded_against_another_repository_of_the_same_name(self):
        self.unrecorded_push()
        self.github_repo(number=78)  # deleted and made again
        checked = self.call(action="check")
        self.assertIn("REPO_GONE", codes(checked))
        self.assertEqual(release.published(self.root)["version"], "0.0.1")
        self.assertIsNone(release.pending(self.root))


class InheritedChangelog(PublishBase):
    def test_a_remixs_first_publish_keeps_the_inherited_entry_of_the_same_version(self):
        (self.root / "CHANGELOG.md").write_text(INHERITED)
        self.github_repo()
        answer = self.publish("My take on it.")
        for changelog in (
            (self.root / "CHANGELOG.md").read_text(),
            git(self.remote(REPO), "show", f"{answer['commit']}:CHANGELOG.md"),
        ):
            self.assertIn("The original game.", changelog)
            self.assertIn("My take on it.", changelog)
            self.assertEqual(changelog.count("## 0.0.1 ("), 2)
            self.assertLess(changelog.index("My take on it."), changelog.index("The original game."))


if __name__ == "__main__":
    unittest.main()
