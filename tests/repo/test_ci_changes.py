"""CI's job `gate` (tools/ci/changes.py): which pull requests need the integration tier (the real-engine run). One
that changes only plugin.yaml's `version:` line needs none; any other does when it touches what the engine run
covers. Run against a throwaway repository, as the workflow runs it (the script and its two revisions).
"""

import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SCRIPT = ROOT / "tools" / "ci" / "changes.py"
sys.path.insert(0, str(SCRIPT.parent))

import changes  # noqa: E402 - tools/ci goes on sys.path first

# A throwaway repository: no identity, signing or hooks of whoever runs the tests.
ISOLATED = ["-c", "user.name=t", "-c", "user.email=t@t", "-c", "commit.gpgsign=false", "-c", "core.hooksPath=/dev/null"]
START = {
    "plugin.yaml": "name: hermretro\nversion: 0.0.1\nrequires_hermes: 0.23.1\n",
    "docs/guide.md": "# Guide\n",
    "page/pages/games/view.js": "export const A = 1\n",
}


class Changes(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.repo = Path(temp.name)
        self.git("init", "--quiet")
        self.commit(START)
        self.base = self.git("rev-parse", "HEAD").strip()

    def git(self, *args: str) -> str:
        done = subprocess.run(["git", *ISOLATED, *args], cwd=self.repo, capture_output=True, text=True)
        if done.returncode:
            raise AssertionError(f"git {' '.join(args)}: {done.stderr}")
        return done.stdout

    def commit(self, files: dict) -> None:
        for name, text in files.items():
            (self.repo / name).parent.mkdir(parents=True, exist_ok=True)
            (self.repo / name).write_text(text)
        self.git("add", "-A")
        self.git("commit", "--quiet", "-m", "change")

    def engine(self, files: dict) -> str:
        self.commit(files)
        command = [sys.executable, "-I", str(SCRIPT), self.base, "HEAD"]
        done = subprocess.run(command, cwd=self.repo, capture_output=True, text=True)
        self.assertEqual(done.returncode, 0, done.stderr)
        return done.stdout.strip()

    def bumped(self, text: str = "") -> dict:
        return {"plugin.yaml": START["plugin.yaml"].replace("0.0.1", "0.0.2") + text}

    def test_the_version_line_alone_skips_the_engine_run(self):
        self.assertEqual(self.engine(self.bumped()), "engine=false")

    def test_the_version_line_and_anything_more_needs_it(self):
        cases = {
            "another plugin.yaml line": self.bumped("license: MIT\n"),
            "another file": {**self.bumped(), "backend/library/core.py": "VALUE = 2\n"},
            "plugin.yaml without the version": {"plugin.yaml": START["plugin.yaml"] + "license: MIT\n"},
        }
        for name, files in cases.items():
            with self.subTest(name):
                self.setUp()
                self.assertEqual(self.engine(files), "engine=true")

    def test_paths_outside_the_engine_s_reach_skip_it(self):
        self.assertEqual(self.engine({"docs/guide.md": "# Guide, longer\n"}), "engine=false")
        self.setUp()
        self.assertEqual(self.engine({"page/pages/games/view.js": "export const A = 2\n"}), "engine=false")

    def test_a_pull_request_needs_it_for_what_the_engine_run_covers(self):
        for name in (
            "engine/src/entry.js",
            "backend/library/core.py",
            "player/web/index.html",
            "profile/SOUL.md",
            "tests/acceptance/studio.py",
            "tools/check.py",
            "tools/ci/prepare_toolchain.py",
            ".github/workflows/integration.yml",
            ".github/actions/hermes/action.yml",
        ):
            with self.subTest(name):
                self.setUp()
                self.assertEqual(self.engine({name: "changed\n"}), "engine=true")

    def test_a_moved_file_counts_under_its_old_path_too(self):
        self.commit({"backend/library/core.py": "VALUE = 1\n"})
        self.base = self.git("rev-parse", "HEAD").strip()
        (self.repo / "docs/moved").mkdir(parents=True)
        self.git("mv", "backend/library/core.py", "docs/moved/core.py")
        self.assertEqual(self.engine({}), "engine=true")

    def test_only_one_version_line_out_and_one_in_counts(self):
        bump = "--- a/plugin.yaml\n+++ b/plugin.yaml\n@@ -2 +2 @@\n-version: 0.0.1\n+version: 0.0.2\n"
        self.assertTrue(changes.only_version_line(bump))
        self.assertFalse(changes.only_version_line(bump + "@@ -5,0 +6 @@\n+license: MIT\n"))
        self.assertFalse(changes.only_version_line(bump.replace("+version: 0.0.2", "+license: MIT")))
        self.assertFalse(changes.only_version_line(""))

    def test_a_missing_revision_fails_instead_of_deciding(self):
        command = [sys.executable, "-I", str(SCRIPT), self.base, "0" * 40]
        done = subprocess.run(command, cwd=self.repo, capture_output=True, text=True)
        self.assertNotEqual(done.returncode, 0)
        self.assertEqual(done.stdout, "", "nothing for $GITHUB_OUTPUT")
        self.assertIn("FIX:", done.stderr)


if __name__ == "__main__":
    unittest.main()
