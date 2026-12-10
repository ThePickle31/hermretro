import json
import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools" / "dev"))

import review
import review_findings as findings
import review_tier as tier

# Every git, the command's own included: none of the developer's configuration, hooks or signing.
GIT_ENVIRONMENT = {
    "GIT_CONFIG_GLOBAL": os.devnull,
    "GIT_CONFIG_NOSYSTEM": "1",
    "GIT_CONFIG_COUNT": "4",
    "GIT_CONFIG_KEY_0": "user.name",
    "GIT_CONFIG_VALUE_0": "Test",
    "GIT_CONFIG_KEY_1": "user.email",
    "GIT_CONFIG_VALUE_1": "test@example.invalid",
    "GIT_CONFIG_KEY_2": "core.hooksPath",
    "GIT_CONFIG_VALUE_2": os.devnull,
    "GIT_CONFIG_KEY_3": "commit.gpgSign",
    "GIT_CONFIG_VALUE_3": "false",
}


class Pass(unittest.TestCase):
    """prepare, take and record in a throwaway repository: a bare origin with dev, and a branch's worktree."""

    def setUp(self):
        inherited = {key: value for key, value in os.environ.items() if not key.startswith("GIT_")}
        environment = mock.patch.dict(os.environ, {**inherited, **GIT_ENVIRONMENT}, clear=True)
        environment.start()
        self.addCleanup(environment.stop)
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        base = Path(temp.name)
        self.origin, self.root = base / "origin.git", base / "work"
        self.git(base, "init", "--quiet", "--bare", str(self.origin))
        self.git(base, "init", "--quiet", "-b", "dev", str(self.root))
        shutil.copytree(ROOT / "tools" / "review", self.root / "tools" / "review")
        (self.root / "AGENTS.md").write_text("# guide\n")
        (self.root / ".gitignore").write_text("notes/\n")
        self.commit("start")
        self.git(self.root, "remote", "add", "origin", str(self.origin))
        self.git(self.root, "push", "--quiet", "-u", "origin", "dev")
        self.git(self.root, "checkout", "--quiet", "-b", "feat/thing")
        self.write("backend/thing.py", "X = 1\n")
        self.push("thing")
        self.body = "## Summary\nA thing.\n\n## Why\nIt was missing.\n\n## Review\nUnder review.\n"
        self.gh_fails = False
        patcher = mock.patch.object(review, "gh", self.fake_gh)
        patcher.start()
        self.addCleanup(patcher.stop)
        self.review = review.Review(self.root)
        self.review.folder.mkdir(parents=True)
        (self.review.folder / "decisions.md").write_text("Approved: the thing.\n")
        for n in range(1, 4):
            self.addCleanup(shutil.rmtree, self.review.checkout(n), True)

    def git(self, cwd: Path, *args: str) -> str:
        done = subprocess.run(["git", *args], cwd=cwd, capture_output=True, text=True)
        if done.returncode:
            raise AssertionError(f"git {' '.join(args)}: {done.stderr}")
        return done.stdout

    def write(self, rel: str, text: str) -> None:
        (self.root / rel).parent.mkdir(parents=True, exist_ok=True)
        (self.root / rel).write_text(text)

    def move(self, old: str, new: str) -> None:
        (self.root / new).parent.mkdir(parents=True, exist_ok=True)
        self.git(self.root, "mv", old, new)

    def commit(self, message: str) -> None:
        self.git(self.root, "add", "-A")
        self.git(self.root, "commit", "--quiet", "-m", message)

    def push(self, message: str) -> None:
        self.commit(message)
        self.git(self.root, "push", "--quiet", "-u", "origin", "HEAD")

    def fake_gh(self, _root, *args: str) -> str:
        if self.gh_fails:
            raise review.ReviewError("gh: no network")
        if args[:2] == ("pr", "view"):
            return json.dumps({"title": "feat(thing): a thing", "body": self.body})
        if args[:2] == ("pr", "edit"):
            self.body = Path(args[args.index("--body-file") + 1]).read_text()
            return ""
        raise AssertionError(args)

    def fill_answers(self, n: int, given: list[str]) -> None:
        """Its blank answers in order, as the author does."""
        path = self.review.pass_folder(n) / "answers.md"
        lines, answers = path.read_text().splitlines(), iter(given)
        blanks = [i for i, line in enumerate(lines) if line == "Answer:"]
        self.assertEqual(len(blanks), len(given), "one blank answer per finding")
        for i in blanks:
            lines[i] = f"Answer: {next(answers)}"
        path.write_text("\n".join(lines) + "\n")

    def run_pass(self, n: int, found: str, answers: str, model: str = "gpt-6.2-sol") -> str:
        self.review.prepare(n)
        (self.review.pass_folder(n) / "findings.md").write_text(found)
        self.review.take(n)
        (self.review.pass_folder(n) / "answers.md").write_text(answers)
        return self.review.record(n, model)

    def test_a_pass_from_prepare_to_record(self):
        self.assertIn("tier standard", self.review.prepare(1))
        brief = (self.review.pass_folder(1) / "brief.md").read_text()
        self.assertNotRegex(brief, r"\{\{\w+\}\}")
        head = self.git(self.root, "rev-parse", "HEAD").strip()
        self.assertIn(head, brief)
        self.assertIn("> A thing.", brief)
        checkout = self.review.checkout(1)
        self.assertEqual(self.git(checkout, "rev-parse", "HEAD").strip(), head, "pinned to the pushed head")
        (self.review.pass_folder(1) / "findings.md").write_text(
            "## Important: backend/thing.py:1 X is wrong\nhow\n## Nit: backend/thing.py:1 name\n"
        )
        self.review.take(1)
        self.assertFalse(checkout.exists(), "the reviewers' checkout goes")
        with self.assertRaises(findings.FindingsError):
            self.review.record(1, "gpt-6.2-sol")
        self.fill_answers(1, ["fixed", "declined — the name matches its caller's"])
        self.write("backend/thing.py", "X = 2\n")
        self.push("fix")
        self.assertIn("Pass 2 is due", self.review.record(1, "gpt-6.2-sol"))
        self.assertIn("Pass 1, standard (gpt-6.2-sol): 1 Important fixed, 1 Nit declined.", self.body)
        self.assertIn("the name matches its caller's", self.body)
        self.assertTrue(self.body.startswith("## Summary\nA thing."), "the rest of the body stays")
        self.assertTrue(self.review.status().endswith("Pass 2 is due: prepare --pass 2."))
        self.review.prepare(2)
        brief = (self.review.pass_folder(2) / "brief.md").read_text()
        self.assertIn(f"git diff {head}..", brief)
        self.assertIn("what changed since pass 1", brief)
        self.assertIn(str(self.review.pass_folder(1)), brief, "earlier passes' findings")

    def test_commits_no_answer_accounts_for_need_a_pass(self):
        self.review.prepare(1)
        self.write("backend/other.py", "Y = 1\n")  # pushed while the reviewer read the pinned head
        self.push("more")
        (self.review.pass_folder(1) / "findings.md").write_text("No findings.\n")
        self.review.take(1)
        self.assertIn("Pass 2 is due", self.review.record(1, "gpt-6.2-sol"))

    def test_a_fixed_nit_alone_needs_no_pass(self):
        self.review.prepare(1)
        (self.review.pass_folder(1) / "findings.md").write_text("## Nit: backend/thing.py:1 name\n")
        self.review.take(1)
        (self.review.pass_folder(1) / "answers.md").write_text("## Nit: backend/thing.py:1 name\nAnswer: fixed\n")
        self.write("backend/thing.py", "X_NAMED = 1\n")
        self.push("nit")
        self.assertIn("No other pass is due", self.review.record(1, "gpt-6.2-sol"))
        with self.assertRaisesRegex(review.ReviewError, "no pass is due"):
            self.review.prepare(2)

    def test_a_fixed_nit_does_not_answer_an_unrelated_commit_pushed_meanwhile(self):
        self.review.prepare(1)
        self.write("backend/other.py", "Y = 1\n")  # pushed while the reviewer read the pinned head
        self.push("unrelated")
        (self.review.pass_folder(1) / "findings.md").write_text("## Nit: backend/thing.py:1 name\n")
        self.review.take(1)
        self.fill_answers(1, ["fixed"])
        self.write("backend/thing.py", "X_NAMED = 1\n")
        self.push("nit")
        self.assertIn("Pass 2 is due", self.review.record(1, "gpt-6.2-sol"))

    def test_a_change_to_the_nits_own_file_pushed_meanwhile_is_still_unanswered(self):
        self.review.prepare(1)
        self.write("backend/thing.py", "X = 1\nBEHAVIOUR = 2\n")  # the same file, while the reviewer read
        self.push("unrelated")
        (self.review.pass_folder(1) / "findings.md").write_text("## Nit: backend/thing.py:1 name\n")
        self.review.take(1)
        self.fill_answers(1, ["fixed"])
        self.write("backend/thing.py", "X_NAMED = 1\nBEHAVIOUR = 2\n")
        self.push("nit")
        self.assertIn("Pass 2 is due", self.review.record(1, "gpt-6.2-sol"))

    def test_a_nits_fix_across_files_after_take_is_its_answer(self):
        self.review.prepare(1)
        (self.review.pass_folder(1) / "findings.md").write_text("## Nit: backend/thing.py:1 name\n")
        self.review.take(1)
        self.fill_answers(1, ["fixed"])
        self.write("backend/thing.py", "X_NAMED = 1\n")
        self.write("backend/caller.py", "from thing import X_NAMED\n")  # the rename's caller, in another file
        self.push("nit")
        self.assertIn("No other pass is due", self.review.record(1, "gpt-6.2-sol"))

    def on_dev(self, rel: str, text: str) -> None:
        self.git(self.root, "checkout", "--quiet", "dev")
        self.write(rel, text)
        self.commit(f"dev: {rel}")
        self.git(self.root, "push", "--quiet", "origin", "dev")
        self.git(self.root, "checkout", "--quiet", "feat/thing")

    def merge_dev(self, resolved: dict[str, str] | None = None) -> None:
        """Its conflicts `resolved` as {path: text}."""
        self.git(self.root, "fetch", "--quiet", "origin")
        merging = subprocess.run(["git", "merge", "--quiet", "--no-edit", "origin/dev"], cwd=self.root)
        if merging.returncode:
            for rel, text in (resolved or {}).items():
                self.write(rel, text)
            self.commit("merge dev")
        self.git(self.root, "push", "--quiet", "origin", "HEAD")

    def test_what_a_merge_of_dev_brings_in_needs_no_pass(self):
        self.write("AGENTS.md", "# guide\n\n\nRead the tools.\n")
        self.push("more")
        self.assertIn("No other pass is due", self.run_pass(1, "No findings.\n", ""))
        self.on_dev("backend/broker/client.py", "Z = 1\n")
        self.on_dev("AGENTS.md", "Intro.\n# guide\n")  # dev's own line in a file the branch changed moves the branch's
        self.merge_dev()
        self.assertTrue(self.review.status().endswith("No other pass is due."))

    def test_an_engine_version_a_merge_of_dev_renumbers_needs_no_pass(self):
        version = '{\n  "name": "engine",\n  "version": "%s",\n  "type": "module"\n}\n'
        self.git(self.root, "checkout", "--quiet", "dev")
        self.write("engine/package.json", version % "2.0.1")
        self.push("engine")
        self.git(self.root, "checkout", "--quiet", "feat/thing")
        self.merge_dev()
        self.write("engine/src/thing.js", "export const thing = 1;\n")
        self.write("engine/package.json", version % "2.0.2")
        self.write("engine/dist/server.js", "// built at 2.0.2\n")
        self.push("engine change")
        self.assertIn("No other pass is due", self.run_pass(1, "No findings.\n", ""))
        self.on_dev("engine/package.json", version % "2.0.2")
        self.on_dev("engine/dist/server.js", "// built at 2.0.2, from dev\n")
        self.merge_dev({"engine/package.json": version % "2.0.3", "engine/dist/server.js": "// built at 2.0.3\n"})
        self.assertTrue(self.review.status().endswith("No other pass is due."))
        # A version raised past one above dev's, with no merge, is the branch's own change.
        self.write("engine/package.json", version % "2.0.4")
        self.push("version")
        self.assertTrue(self.review.status().endswith("Pass 2 is due: prepare --pass 2."))

    def engine_branch(self, version: str, raise_it: bool) -> None:
        """dev's engine at 2.0.1, merged into the branch, which raises it to 2.0.2 when `raise_it`; pass 1 then."""
        self.git(self.root, "checkout", "--quiet", "dev")
        self.write("engine/package.json", version % "2.0.1")
        self.push("engine")
        self.git(self.root, "checkout", "--quiet", "feat/thing")
        self.merge_dev()
        if raise_it:
            self.write("engine/package.json", version % "2.0.2")
            self.push("engine change")
        self.assertIn("No other pass is due", self.run_pass(1, "No findings.\n", ""))

    def test_a_version_the_branch_raises_after_a_merge_that_left_dev_s_is_its_own(self):
        version = '{\n  "name": "engine",\n  "version": "%s"\n}\n'
        self.engine_branch(version, raise_it=False)
        self.on_dev("backend/other.py", "Y = 1\n")
        self.merge_dev()
        self.write("engine/package.json", version % "2.0.2")  # one above dev's, which this merge did not move
        self.push("version")
        self.assertTrue(self.review.status().endswith("Pass 2 is due: prepare --pass 2."))

    def test_a_renumber_that_changes_the_packages_mode_is_the_branchs(self):
        version = '{\n  "name": "engine",\n  "version": "%s"\n}\n'
        self.engine_branch(version, raise_it=True)
        self.on_dev("engine/package.json", version % "2.0.2")
        self.merge_dev()
        self.write("engine/package.json", version % "2.0.3")
        (self.root / "engine" / "package.json").chmod(0o755)
        self.push("renumbered, executable")
        self.assertTrue(self.review.status().endswith("Pass 2 is due: prepare --pass 2."))

    def test_a_version_bumped_from_a_dev_newer_than_the_branchs_base_and_renumbered_needs_no_pass(self):
        version = '{\n  "name": "engine",\n  "version": "%s"\n}\n'
        self.git(self.root, "checkout", "--quiet", "dev")
        self.write("engine/package.json", version % "2.0.1")
        self.push("engine")
        self.git(self.root, "checkout", "--quiet", "feat/thing")
        self.merge_dev()
        self.on_dev("engine/package.json", version % "2.0.2")  # fetched, not merged: the bump reads it
        self.write("engine/package.json", version % "2.0.3")
        self.push("engine change")
        self.assertIn("No other pass is due", self.run_pass(1, "No findings.\n", ""))
        self.on_dev("engine/package.json", version % "2.0.3")
        self.merge_dev()
        self.write("engine/package.json", version % "2.0.4")  # the bump again, now that dev reached 2.0.3
        self.push("renumbered")
        self.assertTrue(self.review.status().endswith("No other pass is due."))

    def test_a_merge_of_dev_that_renumbers_the_engine_and_changes_its_package_needs_a_pass(self):
        version = '{\n  "name": "engine",\n  "version": "%s",\n  "type": "module"\n}\n'
        self.git(self.root, "checkout", "--quiet", "dev")
        self.write("engine/package.json", version % "2.0.1")
        self.push("engine")
        self.git(self.root, "checkout", "--quiet", "feat/thing")
        self.merge_dev()
        self.write("engine/package.json", version % "2.0.2")
        self.push("engine change")
        self.assertIn("No other pass is due", self.run_pass(1, "No findings.\n", ""))
        self.on_dev("engine/package.json", version % "2.0.2")
        self.merge_dev()
        self.write("engine/package.json", version.replace("module", "commonjs") % "2.0.3")
        self.push("renumbered, and a package type")
        self.assertTrue(self.review.status().endswith("Pass 2 is due: prepare --pass 2."))

    def test_a_reviewed_edit_dev_also_makes_is_not_the_branchs_again(self):
        self.write("AGENTS.md", "# guide\n\nCheck first.\n")
        self.push("guard")
        self.assertIn("No other pass is due", self.run_pass(1, "No findings.\n", ""))
        self.on_dev("AGENTS.md", "# guide\n\nCheck first.\n")  # another change landed the same edit on dev
        self.merge_dev()
        self.assertTrue(self.review.status().endswith("No other pass is due."))

    def test_a_line_the_branch_moves_after_a_merge_of_dev_needs_a_pass(self):
        flow = "def first():\n    start()\n\n\ndef second():\n    finish()\n"
        self.on_dev("backend/flow.py", flow)
        self.merge_dev()
        self.write("backend/flow.py", flow.replace("    start()\n", "    start()\n    audit()\n"))
        self.push("audit")
        self.assertIn("No other pass is due", self.run_pass(1, "No findings.\n", ""))
        self.on_dev("backend/other.py", "Y = 1\n")
        self.merge_dev()
        # The same line added, in the other function: it runs at another time.
        self.write("backend/flow.py", flow.replace("    finish()\n", "    finish()\n    audit()\n"))
        self.push("audit later")
        self.assertTrue(self.review.status().endswith("Pass 2 is due: prepare --pass 2."))

    def test_a_merge_of_dev_and_the_branchs_own_sensitive_change_under_any_diff_settings(self):
        prefix = {"GIT_CONFIG_COUNT": "5", "GIT_CONFIG_KEY_4": "diff.noprefix", "GIT_CONFIG_VALUE_4": "true"}
        with mock.patch.dict(os.environ, prefix):
            self.run_pass(
                1, "## Important: backend/thing.py:1 X\n", "## Important: backend/thing.py:1 X\nAnswer: fixed\n"
            )
            self.on_dev("backend/other.py", "Y = 1\n")
            self.merge_dev()
            self.write("backend/broker/client.py", "Z = 1\n")
            self.push("broker")
            self.assertIn("security-brief.md", self.review.prepare(2))

    def test_reviewed_edits_dev_adopts_then_changes_over_two_merges_are_not_the_branchs(self):
        self.write("AGENTS.md", "# guide\nFLAG = 1\n")
        self.push("flag")
        self.assertIn("No other pass is due", self.run_pass(1, "No findings.\n", ""))
        self.on_dev("AGENTS.md", "# guide\nFLAG = 1\n")
        self.merge_dev()
        self.on_dev("AGENTS.md", "# guide\nFLAG = 2\n")
        self.merge_dev()
        self.assertTrue(self.review.status().endswith("No other pass is due."))

    def test_an_edit_undone_after_a_merge_of_dev_needs_no_pass(self):
        self.assertIn("No other pass is due", self.run_pass(1, "No findings.\n", ""))
        self.on_dev("backend/other.py", "Y = 1\n")
        self.merge_dev()
        self.write("backend/broker/client.py", "Z = 1\n")
        self.commit("broker")
        (self.root / "backend" / "broker" / "client.py").unlink()
        self.push("broker undone")
        self.assertTrue(self.review.status().endswith("No other pass is due."))

    def test_an_edit_undone_after_a_merge_of_dev_in_a_file_dev_changed_needs_no_pass(self):
        self.assertIn("No other pass is due", self.run_pass(1, "No findings.\n", ""))
        self.on_dev("backend/broker/client.py", "Z = 1\n")
        self.merge_dev()
        self.write("backend/broker/client.py", "Z = 2\n")
        self.commit("broker")
        self.write("backend/broker/client.py", "Z = 1\n")
        self.push("broker undone")
        self.assertTrue(self.review.status().endswith("No other pass is due."))

    def test_an_undone_change_of_dev_s_after_its_merge_is_the_branchs(self):
        self.assertIn("No other pass is due", self.run_pass(1, "No findings.\n", ""))
        self.on_dev("AGENTS.md", "# guide, from dev\n")
        self.merge_dev()
        self.write("AGENTS.md", "# guide\n")  # back as the reviewed head had it, against dev's change
        self.push("dev's guide undone")
        self.assertTrue(self.review.status().endswith("Pass 2 is due: prepare --pass 2."))

    def test_a_change_the_branch_makes_as_it_merges_dev_still_needs_a_pass(self):
        self.assertIn("No other pass is due", self.run_pass(1, "No findings.\n", ""))
        self.on_dev("backend/broker/client.py", "Z = 1\n")
        self.on_dev("backend/thing.py", "X = 0\n")
        self.merge_dev({"backend/thing.py": "X = 3\n"})
        self.assertTrue(self.review.status().endswith("Pass 2 is due: prepare --pass 2."))
        # It reads what the branch changed: dev's broker file brings no security review.
        self.assertNotIn("security-brief.md", self.review.prepare(2))

    def test_each_pass_keeps_its_own_tier_and_the_cap_is_told_apart(self):
        self.run_pass(1, "## Important: backend/thing.py:1 X\n", "## Important: backend/thing.py:1 X\nAnswer: fixed\n")
        self.write("backend/broker/client.py", "Z = 1\n")
        self.push("broker")
        self.review.prepare(2)
        for name in ("findings.md", "security-findings.md"):
            (self.review.pass_folder(2) / name).write_text("No findings.\n")
        self.review.take(2)
        self.review.record(2, "gpt-6.2-sol", "gpt-daybreak-blue-latest")
        self.assertIn("Pass 1, standard (gpt-6.2-sol): 1 Important fixed · pass 2, sensitive", self.body)
        self.assertEqual(
            review.Review.next_step((4, tier.PASS)).split(":")[1].strip(), "a pass 4 only when the owner asks."
        )
        self.assertIn("the review is over", review.Review.next_step((5, tier.PASS)))

    def test_a_fixed_important_in_documentation_alone_needs_no_pass(self):
        self.review.prepare(1)
        (self.review.pass_folder(1) / "findings.md").write_text("## Important: README.md:1 false\n")
        self.review.take(1)
        (self.review.pass_folder(1) / "answers.md").write_text("## Important: README.md:1 false\nAnswer: fixed\n")
        self.write("README.md", "# true\n")
        self.push("docs")
        self.assertIn("No other pass is due", self.review.record(1, "gpt-6.2-sol"))

    def test_a_moved_file_counts_its_edit_alone_with_diff_renames_off(self):
        text = [f"X{i} = {i}\n" for i in range(3000)]
        self.on_dev("backend/library/big.py", "".join(text))
        self.merge_dev()
        renames = {"GIT_CONFIG_COUNT": "5", "GIT_CONFIG_KEY_4": "diff.renames", "GIT_CONFIG_VALUE_4": "false"}
        with mock.patch.dict(os.environ, renames):
            self.move("backend/library/big.py", "backend/assets/big.py")
            self.push("move")
            self.assertEqual(self.review.judged("HEAD"), tier.Judged("standard", ()))
            self.write("backend/assets/big.py", "".join(f"Y{line}" for line in text[:600]) + "".join(text[600:]))
            self.push("edit")
            self.assertEqual(self.review.judged("HEAD"), tier.Judged("sensitive", ("1201 changed lines",)))

    def test_a_moved_file_is_judged_by_both_its_names(self):
        self.on_dev("backend/broker/out.py", "X = 1\n")
        self.on_dev("backend/library/in.py", "Y = 1\n")
        self.merge_dev()
        self.move("backend/broker/out.py", "backend/library/out.py")
        self.move("backend/library/in.py", "backend/setup/in.py")
        self.push("moves")
        moved = [
            file for file in self.review.changed(f"{review.BASE}...HEAD") if file.path.endswith(("out.py", "in.py"))
        ]
        self.assertEqual([file.lines for file in moved], [0, 0, 0, 0])
        self.assertEqual(
            set(self.review.judged("HEAD").reasons),
            {"the broker and its handshake", "the prepared engine copy, setup, removal and the factory reset"},
        )

    def test_a_file_moved_out_of_a_sensitive_path_after_a_pass_brings_a_security_review(self):
        self.on_dev("backend/broker/old.py", "X = 1\n")
        self.merge_dev()
        self.run_pass(1, "## Important: backend/thing.py:1 X\n", "## Important: backend/thing.py:1 X\nAnswer: fixed\n")
        reviewed = self.review.head()
        self.move("backend/broker/old.py", "backend/library/old.py")
        self.push("move")
        self.assertEqual(
            self.review.since(reviewed, self.review.head()),
            [tier.Changed("backend/broker/old.py", 0), tier.Changed("backend/library/old.py", 0)],
        )
        self.assertIn("security-brief.md", self.review.prepare(2))

    def test_a_tests_only_pass_reads_the_tests_alone(self):
        self.run_pass(1, "## Important: backend/thing.py:1 X\n", "## Important: backend/thing.py:1 X\nAnswer: fixed\n")
        self.write("tests/test_thing.py", "def test(): pass\n")
        self.write("README.md", "# notes\n")
        self.push("tests")
        self.review.prepare(2)
        brief = (self.review.pass_folder(2) / "brief.md").read_text()
        self.assertIn("the tests changed since pass 1, alone", brief)
        self.assertIn(" -- tests/`", brief)

    def test_a_sensitive_path_added_later_brings_a_security_review(self):
        self.run_pass(1, "## Important: backend/thing.py:1 X\n", "## Important: backend/thing.py:1 X\nAnswer: fixed\n")
        self.write("backend/broker/client.py", "Z = 1\n")
        self.push("broker")
        self.assertIn("security-brief.md", self.review.prepare(2))
        self.assertEqual(json.loads((self.review.pass_folder(2) / "pass.json").read_text())["tier"], "sensitive")

    def test_a_failed_publish_leaves_the_pass_unrecorded_and_its_retry_keeps_its_head(self):
        self.review.prepare(1)
        (self.review.pass_folder(1) / "findings.md").write_text("No findings.\n")
        self.review.take(1)
        head = self.git(self.root, "rev-parse", "HEAD").strip()
        self.gh_fails = True
        with self.assertRaises(review.ReviewError):
            self.review.record(1, "gpt-6.2-sol")
        self.assertEqual(self.review.recorded(), [])
        self.write("backend/later.py", "W = 1\n")
        self.push("later")
        self.gh_fails = False
        self.assertIn(
            "Pass 2 is due", self.review.record(1, "gpt-6.2-sol"), "the commit after the attempt is unanswered"
        )
        self.assertEqual(self.review.recorded()[0]["recorded_head"], head)

    def test_a_failed_prepare_leaves_no_checkout(self):
        self.gh_fails = True
        with self.assertRaises(review.ReviewError):
            self.review.prepare(1)
        self.assertFalse(self.review.checkout(1).exists())
        self.gh_fails = False
        self.review.prepare(1)
        self.assertTrue(self.review.checkout(1).exists())

    def test_a_light_change_says_so_in_its_review_section(self):
        self.git(self.root, "rm", "--quiet", "backend/thing.py")
        self.write("README.md", "# docs\n")
        self.push("docs only")
        self.assertIn("Tier light", self.review.prepare(1))
        self.assertTrue(self.body.endswith("## Review\nTier light · not reviewed.\n"))
        self.assertIn("Tier light", self.review.status())

    def test_prepare_refuses_what_it_cannot_pin(self):
        (self.review.folder / "decisions.md").unlink()
        with self.assertRaisesRegex(review.ReviewError, "decisions.md is missing"):
            self.review.prepare(1)
        (self.review.folder / "decisions.md").write_text("ok\n")
        self.write("backend/thing.py", "X = 3\n")
        with self.assertRaisesRegex(review.ReviewError, "uncommitted"):
            self.review.prepare(1)
        self.commit("more")
        with self.assertRaisesRegex(review.ReviewError, "not pushed"):
            self.review.prepare(1)
        for n in (0, -1, 5):
            with self.subTest(n=n), self.assertRaisesRegex(review.ReviewError, "numbered 1 to 3"):
                self.review.prepare(n, over_cap=True)
        with self.assertRaisesRegex(review.ReviewError, "stops after pass 3"):
            self.review.prepare(4)


class Fill(unittest.TestCase):
    def test_a_value_keeps_its_own_braces_and_an_unknown_key_is_refused(self):
        self.assertEqual(review.fill("a {{x}} b", {"x": "{{y}}"}), "a {{y}} b")
        with self.assertRaises(review.ReviewError):
            review.fill("{{missing}}", {})
