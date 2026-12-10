import contextlib
import importlib.util
import io
import shutil
import subprocess
import sys
import tempfile
import unittest
from unittest import mock
from pathlib import Path

TOP = Path(__file__).resolve().parents[3]
_spec = importlib.util.spec_from_file_location("studio_sync", TOP / "tools" / "dev" / "studio_sync.py")
studio_sync = importlib.util.module_from_spec(_spec)
sys.modules["studio_sync"] = studio_sync
_spec.loader.exec_module(studio_sync)


def git(cwd: Path, *args: str) -> str:
    env = {
        "GIT_CONFIG_GLOBAL": "/dev/null",
        "GIT_CONFIG_NOSYSTEM": "1",
        "PATH": "/usr/bin:/bin:/usr/local/bin:/opt/homebrew/bin",
    }
    identity = ["-c", "user.name=t", "-c", "user.email=t@example.invalid", "-c", "init.defaultBranch=dev"]
    return subprocess.run(
        ["git", *identity, *args], cwd=cwd, env=env, capture_output=True, text=True, check=True
    ).stdout


class SyncCheckoutTest(unittest.TestCase):
    def setUp(self):
        self.folder = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.folder, ignore_errors=True)
        self.origin, self.clone, self.writer = (self.folder / name for name in ("origin.git", "clone", "writer"))
        git(self.folder, "init", "--bare", str(self.origin))
        git(self.folder, "clone", str(self.origin), str(self.writer))
        self.commit("first")
        git(self.folder, "clone", str(self.origin), str(self.clone))
        self.commit("second")  # origin/dev is now one ahead of the clone

    def commit(self, name: str):
        (self.writer / name).write_text(name)
        git(self.writer, "add", name)
        git(self.writer, "commit", "-m", name)
        git(self.writer, "push", "-q", "origin", "HEAD:dev")

    def sync(self) -> tuple[bool, str]:
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            moved = studio_sync.sync_checkout(self.clone)
        return moved, out.getvalue()

    def test_a_clean_dev_checkout_is_fast_forwarded(self):
        moved, said = self.sync()
        self.assertTrue(moved)
        self.assertIn("now at origin/dev", said)
        self.assertTrue((self.clone / "second").is_file())
        self.assertEqual(self.sync()[0], False)  # already current

    def test_local_changes_on_dev_are_never_touched(self):
        (self.clone / "first").write_text("mine")
        moved, said = self.sync()
        self.assertFalse(moved)
        self.assertIn("local changes", said)
        self.assertEqual((self.clone / "first").read_text(), "mine")
        self.assertFalse((self.clone / "second").exists())

    def test_a_feature_branch_is_told_how_far_behind_it_is(self):
        git(self.clone, "checkout", "-q", "-b", "feat/x")
        moved, said = self.sync()
        self.assertFalse(moved)
        self.assertIn("feat/x is 1 commits behind dev", said)
        self.assertIn("FIX: git rebase origin/dev", said)
        self.assertFalse((self.clone / "second").exists())


class StampTest(unittest.TestCase):
    def setUp(self):
        self.top = Path(tempfile.mkdtemp())
        self.addCleanup(shutil.rmtree, self.top, ignore_errors=True)
        for name in (*studio_sync.BACKEND, *studio_sync.SEED_INPUTS):
            path = self.top / name
            file = path if path.suffix else path / "one.txt"
            file.parent.mkdir(parents=True, exist_ok=True)
            file.write_text(name)
        patcher = mock.patch.object(studio_sync, "TOP", self.top)
        patcher.start()
        self.addCleanup(patcher.stop)

    def test_a_backend_change_leaves_the_seed_stamp_as_it_was(self):
        seeded, backend = studio_sync.stamp(studio_sync.SEED_INPUTS), studio_sync.stamp(studio_sync.BACKEND)
        (self.top / "backend" / "one.txt").write_text("changed")
        self.assertEqual(studio_sync.stamp(studio_sync.SEED_INPUTS), seeded)
        self.assertNotEqual(studio_sync.stamp(studio_sync.BACKEND), backend)

    def test_another_hermes_commit_changes_the_backend_stamp_and_not_the_seed_stamp(self):
        desktop = self.top / "hermes-agent" / "apps" / "desktop"
        commit = mock.Mock(stdout="1111\n")
        with mock.patch.object(studio_sync, "git", return_value=commit) as git:
            seeded, backend = (
                studio_sync.stamp(studio_sync.SEED_INPUTS),
                studio_sync.stamp(studio_sync.BACKEND, desktop),
            )
            git.assert_called_once_with("rev-parse", "HEAD", cwd=self.top / "hermes-agent")
            commit.stdout = "2222\n"
            self.assertEqual(studio_sync.stamp(studio_sync.SEED_INPUTS), seeded)
            self.assertNotEqual(studio_sync.stamp(studio_sync.BACKEND, desktop), backend)

    def test_another_engine_changes_the_seed_stamp(self):
        seeded = studio_sync.stamp(studio_sync.SEED_INPUTS)
        (self.top / "engine" / "contract" / "manifest.json").write_text('{"aggregate_sha256": "another"}')
        self.assertNotEqual(studio_sync.stamp(studio_sync.SEED_INPUTS), seeded)

    def test_what_carries_out_a_states_steps_changes_the_seed_stamp(self):
        for tool in ("studio_ui.py", "studio_browser.mjs", "script_model.py", "state_files.py"):
            with self.subTest(tool=tool):
                seeded = studio_sync.stamp(studio_sync.SEED_INPUTS)
                (self.top / "tools" / "dev" / tool).write_text("changed")
                self.assertNotEqual(studio_sync.stamp(studio_sync.SEED_INPUTS), seeded)
