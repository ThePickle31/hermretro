"""chromatic_game_publish check result shape and refusal codes stay well-formed."""

import re

from backend.library.publish import publish_tools
from tests.backend.library.publish.publish_fakes import PublishBase

CODE_RE = re.compile(r"^[A-Z][A-Z0-9_]+$")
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
}


class Contract(PublishBase):
    def test_checks_result_has_expected_keys(self):
        self.github_repo()
        result = self.call(action="check")
        self.assertIsInstance(result, dict)
        self.assertTrue(REQUIRED_CHECK_KEYS.issubset(result), f"missing keys: {REQUIRED_CHECK_KEYS - set(result)}")

    def test_every_refusal_code_is_upper_snake_with_guidance(self):
        codes = set(publish_tools.NEXT_STEPS) | publish_tools._PUSH_CODES
        self.assertTrue(codes)
        for code in sorted(codes):
            self.assertRegex(code, CODE_RE)
        for code, step in publish_tools.NEXT_STEPS.items():
            self.assertIsInstance(step, str, code)
            self.assertTrue(step.strip(), code)
