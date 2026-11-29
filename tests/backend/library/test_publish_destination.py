"""Where a publish may go and what its summary says (backend/library/publish.py, publish_tools.py): only a public
repository of the signed-in account under the name asked for, a check made with the push's own options, the copyright
of a remix, and the guidance when GitHub does not answer. GitHub is a fake gh and local bare repositories
(publish_fakes.py).

Run alone: python -m unittest tests.backend.library.test_publish_destination
"""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))

from backend.library import game_card, licence, publish_tools, release  # noqa: E402 - the repository root goes first
from tests.backend.library.publish_fakes import REPO, PublishBase  # noqa: E402
from tests.backend.library.test_publish import codes  # noqa: E402
from tests.support import git  # noqa: E402

INHERITED = "MIT License\n\nCopyright (c) 2025 Ada Original\n\nPermission is hereby granted, free of charge.\n"


class Destination(PublishBase):
    def test_another_accounts_repository_is_refused_before_the_skill_is_told_to_create_it(self):
        other = "someone-else/Space-Game"
        checked = self.call(action="check", repo=other, changes="First.")
        self.assertIn("OTHER_ACCOUNT", codes(checked))
        self.assertFalse(checked["repo"]["available"])
        refused = self.call(action="push", repo=other, changes="First.")
        self.assertEqual(refused["code"], "OTHER_ACCOUNT", "never REPO_MISSING, whose next step creates it")
        self.assertNotIn("gh repo create", refused["nextStep"])

    def test_an_organizations_repository_is_refused(self):
        organization = "pixel-studio/Space-Game"
        self.github_repo(organization, owner_type="Organization")
        self.assertEqual(self.call(action="push", repo=organization, changes="First.")["code"], "OTHER_ACCOUNT")
        self.assertEqual(self.refs(organization), {})

    def test_a_private_repository_is_refused(self):
        self.github_repo(private=True)
        self.assertIn("REPO_PRIVATE", codes(self.call(action="check")))
        self.assertEqual(self.call(action="push", repo=REPO, changes="First.")["code"], "REPO_PRIVATE")
        self.assertEqual(self.refs(), {})

    def test_a_repository_github_names_otherwise_is_refused_and_letter_case_is_no_other_name(self):
        renamed = "pixel-maker/Space-Game-Two"
        self.github_repo(REPO, full_name=renamed)
        refused = self.call(action="push", repo=REPO, changes="First.")
        self.assertEqual((refused["code"], refused["fullName"]), ("REPO_RENAMED", renamed))
        self.assertEqual(self.refs(renamed), {})
        self.github_repo(REPO.lower(), full_name=REPO)
        answer = self.call(action="push", repo=REPO.lower(), changes="First.")
        self.assertTrue(answer.get("ok"), answer)
        self.assertEqual(release.published(self.root)["repo"], REPO)


class Summary(PublishBase):
    def test_a_check_with_the_pushs_options_answers_and_scans_what_that_push_publishes(self):
        self.github_repo()
        self.publish()
        (self.root / "project" / "scene.gbsres").write_text('{"name": "Second"}')
        self.rebuild()
        drafted = self.call(action="check")
        self.assertEqual(drafted["version"], "0.0.2")
        self.assertIn("draft the changelog line", drafted["nextStep"])
        self.assertNotIn("ready to upload", drafted["nextStep"], "the summary comes from the check with the options")
        planned = self.call(action="check", changes="A second scene.", bump="minor", license="CC0-1.0")
        self.assertTrue(planned["ok"], planned["blocking"])
        self.assertEqual((planned["version"], planned["licence"]), ("0.1.0", "CC0-1.0"))
        self.assertIn("ready to upload, or change something?", planned["nextStep"])
        self.assertIn("HOME_PATH", codes(self.call(action="check", changes="Saves in /Users/u/space.")))

    def test_github_not_answering_is_retried_never_a_new_sign_in(self):
        self.fixture["api"]["user"] = {
            "status": 503,
            "body": {"message": "Unavailable"},
            "headers": {"Retry-After": "30"},
        }
        self.write_fixture()
        checked = self.call(action="check")
        self.assertIn("GITHUB_UNAVAILABLE", codes(checked))
        self.assertEqual(checked["nextStep"], publish_tools.NEXT_STEPS["GITHUB_UNAVAILABLE"])
        self.assertNotIn("gh auth login", checked["nextStep"])


class OwnLicence(PublishBase):
    def test_the_users_own_licence_must_name_the_copyright_name_the_summary_shows(self):
        own = "MIT License\n\nCopyright (c) 2026 Someone Else\n\nPermission is hereby granted, free of charge.\n"
        (self.root / "LICENSE").write_text(own)
        self.github_repo()
        checked = self.call(action="check", repo=REPO, changes="First release.")
        self.assertEqual((checked["copyright"], checked["licenceKept"]), ("Pixel Maker", True), "never null")
        self.assertIn("LICENSE_CONFLICT", codes(checked), "the LICENSE names someone else")
        self.assertFalse(licence.agrees(own, "MIT", " "), "no name is no holder, though every text holds it")
        self.assertEqual(self.call(action="push", repo=REPO, changes="First release.")["code"], "LICENSE_CONFLICT")
        chosen = self.call(action="check", repo=REPO, changes="First release.", copyright="Someone Else")
        self.assertTrue(chosen["ok"], chosen["blocking"])
        self.publish(copyright="Someone Else")
        self.assertEqual(
            ((self.root / "LICENSE").read_text(), game_card.load(self.root)["author"]), (own, "Someone Else")
        )

    def test_a_licence_agrees_only_with_the_holder_its_copyright_line_names(self):
        self.github_repo()
        self.fixture["api"]["user"]["body"]["name"] = "Li"  # "li" is in "MIT License"
        self.write_fixture()
        (self.root / "LICENSE").write_text("MIT License\n\nCopyright (c) 2026 Someone Else\n\nPermission is granted.\n")
        checked = self.call(action="check", repo=REPO, changes="First release.")
        self.assertEqual(checked["copyright"], "Li")
        self.assertIn("LICENSE_CONFLICT", codes(checked), "a name in the wording is not the holder")
        for key, (template, fields) in licence.LICENSES.items():
            written = template.format(title="Space Game", holder="Ann Lee", year=2026, **fields)
            self.assertTrue(licence.agrees(written, key, "ann  LEE"), key)
            for other in ("Ann", "Lee", "Space Game", "Li", "Ann Lee Jr"):
                self.assertFalse(licence.agrees(written, key, other), (key, other))
        notice = "Space Game\nCopyright (C) 2019-2026, Ann Lee <ann@example.invalid>. All Rights Reserved.\n"
        self.assertTrue(licence.agrees(notice, "All-Rights-Reserved", "Ann Lee"))


class RemixCopyright(PublishBase):
    def remix(self) -> None:
        """What keeping both of an edited install leaves: the original card's author and the game it came from."""
        game_card.set_fields(self.root, {"author": "Ada Original", "remixOf": {"id": "ab" * 16, "version": "0.0.4"}})

    def test_a_remix_whose_licence_hermretro_writes_is_published_under_the_publishers_name(self):
        self.remix()
        self.github_repo()
        checked = self.call(action="check", repo=REPO, changes="My take on it.")
        self.assertEqual((checked["copyright"], checked["licenceKept"]), ("Pixel Maker", False))
        self.publish("My take on it.")
        self.assertIn("Pixel Maker", (self.root / "LICENSE").read_text())

    def test_a_remix_keeps_the_licence_it_inherited_and_its_holder(self):
        self.remix()
        (self.root / "LICENSE").write_text(INHERITED)
        self.github_repo()
        checked = self.call(action="check", repo=REPO, changes="My take on it.")
        self.assertTrue(checked["ok"], checked["blocking"])
        self.assertEqual((checked["copyright"], checked["licenceKept"]), ("Ada Original", True))
        refused = self.call(action="push", repo=REPO, changes="My take on it.", copyright="Pixel Maker")
        self.assertEqual(refused["code"], "LICENSE_CONFLICT")
        self.assertIn("never delete", refused["nextStep"])
        answer = self.publish("My take on it.")
        self.assertEqual((self.root / "LICENSE").read_text(), INHERITED)
        self.assertEqual(game_card.load(self.root)["author"], "Ada Original")
        self.assertEqual(git(self.remote(REPO), "show", f"{answer['commit']}:LICENSE"), INHERITED.strip())


if __name__ == "__main__":
    unittest.main()
