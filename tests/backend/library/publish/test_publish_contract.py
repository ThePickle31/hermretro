"""chromatic_game_publish check result shape and refusal codes stay well-formed."""

import re

from backend.library.publish import publish_tools
from tests.backend.library.publish.publish_fakes import PublishBase

CODE_RE = re.compile(r"^[A-Z][A-Z0-9_]+$")
EXPECTED_CODES = {
    "ATOMIC_UNSUPPORTED",
    "BRANCH_CHANGED",
    "GAME_BUSY",
    "REVIEW_CHANGED",
    "REVIEW_REQUIRED",
    "BAD_RECORD",
    "GAME_CHAT_ONLY",
    "GH_MISSING",
    "GH_SIGNED_OUT",
    "GIT",
    "GITHUB_UNAVAILABLE",
    "INVALID_ARGUMENTS",
    "LICENSE_CONFLICT",
    "NOT_PARENT",
    "NOT_YOURS",
    "NO_ACCESS",
    "NO_CHANGES",
    "NO_GIT",
    "OTHER_ACCOUNT",
    "OTHER_REPO",
    "PUBLISHED_MEANWHILE",
    "PUBLISH_UNCONFIRMED",
    "PUSH_FAILED",
    "REMOTE_MOVED",
    "REPO_GONE",
    "CREATE_UNKNOWN",
    "REPO_NOT_EMPTY",
    "REPO_PRIVATE",
    "REPO_RENAMED",
    "REPO_UNKNOWN",
    "TAG_EXISTS",
    "TIMEOUT",
    "TREE",
}
REQUIRED_CHECK_KEYS = {
    "ok",
    "github",
    "blocking",
    "warnings",
    "files",
    "card",
    "version",
    "repo",
    "licence",
    "copyright",
    "licenceKept",
    "published",
    "settled",
    "nextStep",
    "manifest",
    "changed",
    "removed",
    "mode",
    "rom",
    "changes",
}


class Contract(PublishBase):
    def test_checks_result_has_expected_keys(self):
        self.github_repo()
        result = self.call(action="check")
        self.assertIsInstance(result, dict)
        self.assertEqual(set(result), REQUIRED_CHECK_KEYS)

    def test_every_refusal_code_is_upper_snake_with_guidance(self):
        codes = set(publish_tools.NEXT_STEPS) | publish_tools._PUSH_CODES
        self.assertEqual(codes, EXPECTED_CODES)
        for code in sorted(codes):
            self.assertRegex(code, CODE_RE)
        for code, step in publish_tools.NEXT_STEPS.items():
            self.assertIsInstance(step, str, code)
            self.assertTrue(step.strip(), code)

    def test_review_refusals_guide_the_user_to_a_fresh_confirmation(self):
        preview = self.call(action="preview", destination=str(self.home.base))
        (self.root / "README.md").write_text("# Edited since preview")
        for code in ("REVIEW_CHANGED", "REVIEW_REQUIRED"):
            answer = self.call(action="export", review=preview["review"])
            self.assertEqual(answer["code"], code)
            self.assertIn("fresh confirmation", answer["nextStep"])
