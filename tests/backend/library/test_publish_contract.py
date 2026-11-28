"""chromatic_game_publish's section of .agents/skills/hermretro-dev-architecture/references/contract.md says what the
tool answers: every key of check's result and every code a refusal can carry (publish_tools.py).

Run alone: python -m unittest tests.backend.library.test_publish_contract
"""

import re
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))

from backend.library import publish_tools  # noqa: E402 - the repository root goes on sys.path first
from tests.backend.library.publish_fakes import PublishBase  # noqa: E402

CONTRACT = ROOT / ".agents/skills/hermretro-dev-architecture/references/contract.md"


def publish_section() -> str:
    text = CONTRACT.read_text(encoding="utf-8")
    start = text.index("## Publishing to GitHub (`chromatic_game_publish`)")
    end = text.find("\n## ", start + 1)
    return text[start : end if end > 0 else len(text)]


class Contract(PublishBase):
    def test_every_key_of_checks_result_is_documented(self):
        result = publish_section().split("check args", 1)[1].split("push  args", 1)[0]
        self.github_repo()
        for key in self.call(action="check"):
            self.assertRegex(result, rf"\b{key}\b", f"check's {key} is missing from the contract")

    def test_every_refusal_code_is_documented(self):
        documented = set(re.findall(r"`([A-Z][A-Z_]+)`", publish_section()))
        for code in sorted(set(publish_tools.NEXT_STEPS) | publish_tools._PUSH_CODES):
            self.assertIn(code, documented, f"{code} is missing from the contract")


if __name__ == "__main__":
    unittest.main()
