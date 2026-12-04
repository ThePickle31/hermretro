"""Does a change need the real-engine run (the integration tier)? CI's job `gate` asks, with two revisions.

    python tools/ci/changes.py [--push] OLD NEW     prints engine=true or engine=false for $GITHUB_OUTPUT

A pull request (OLD is the merge commit's first parent, the base) needs it when it touches the backend, the engine,
the player, the toolchain or CI itself (ENGINE). A push to dev (--push: the one commit a merge pushed, OLD its
parent) always needs it: a newer merge cancels an older commit's run, so each run must cover the commits before it.
Either way, a change whose only difference is the `version:` line of plugin.yaml does not. The backend does read
that line (backend/system/paths.py: PLUGIN_VERSION, and plugin.yaml's bytes in code_fingerprint), but the engine run
only records the value: parsing it is tested by the unit tests (tests/repo/test_version.py), a changed fingerprint
(the broker replaced after an update) by the update job's check, which both still run, and a release has the full
run on its commit (tools/release.py).

Paths come from `git diff --no-renames -z`: a move is its deletion and its addition, so both sides count, and no
file name can split a line. Standard library only. Its test: tests/repo/test_ci_changes.py.
"""

from __future__ import annotations

import re
import subprocess
import sys

ENGINE = re.compile(
    r"^(backend/|engine/|player/|tests/acceptance/|__init__\.py$|plugin\.yaml$|tools/check\.py$|tools/ci/"
    r"|\.github/(workflows|actions)/|profile/)"
)
# The same line tools/release.py changes (VERSION_LINE there).
VERSION_LINE = re.compile(r"^version:[ \t]*[\"']?([^\"'\s#]+)[\"']?.*$")


def git(*args: str) -> str:
    done = subprocess.run(["git", *args], capture_output=True, text=True)
    if done.returncode:
        sys.exit(
            f"git {' '.join(args)} failed: {done.stderr.strip()}\nFIX: the checkout needs both revisions "
            "(actions/checkout with fetch-depth: 2)"
        )
    return done.stdout


def only_version_line(diff: str) -> bool:
    """A `git diff -U0` of plugin.yaml that removes one `version:` line and adds one, and changes nothing else."""
    changed = [line for line in diff.splitlines() if line[:1] in "+-" and not line.startswith(("+++", "---"))]
    removed = [line[1:] for line in changed if line[0] == "-"]
    added = [line[1:] for line in changed if line[0] == "+"]
    return len(removed) == len(added) == 1 and all(VERSION_LINE.match(line) for line in removed + added)


def changed(old: str, new: str) -> list[str]:
    """Each path that differs, a move as its old and its new one."""
    fields = git("diff", "--no-color", "--no-renames", "-z", "--name-only", old, new).split("\0")
    return [path for path in fields if path]


def needs_engine(old: str, new: str, push: bool) -> bool:
    names = changed(old, new)
    plain = git("diff", "--no-color", "--no-ext-diff", "--no-renames", "-U0", old, new, "--", "plugin.yaml")
    if names == ["plugin.yaml"] and only_version_line(plain):
        return False
    return push or any(ENGINE.match(name) for name in names)


def main(argv: list[str]) -> int:
    push = "--push" in argv
    revisions = [arg for arg in argv if arg != "--push"]
    if len(revisions) != 2:
        print("usage: python tools/ci/changes.py [--push] OLD NEW\nFIX: pass the two revisions", file=sys.stderr)
        return 2
    print(f"engine={'true' if needs_engine(*revisions, push=push) else 'false'}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
