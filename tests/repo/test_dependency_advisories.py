from __future__ import annotations

import subprocess
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]


class DependencyAdvisories(unittest.TestCase):
    def test_node_policy_and_attribution_fixtures(self) -> None:
        result = subprocess.run(
            ["node", "--test", "tests/repo/dependency-advisories.test.mjs"],
            cwd=ROOT,
            capture_output=True,
            text=True,
            timeout=30,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)


if __name__ == "__main__":
    unittest.main()
