"""Does a pull request need the real-engine run (the integration tier)? CI's job `gate` asks, with two revisions.

    python tools/ci/changes.py OLD NEW     prints engine=true or engine=false for $GITHUB_OUTPUT

A change to plugin.yaml's `version:` line alone does not need the run: the engine run only records the value, its
parsing is tested by the unit tests (tests/repo/test_version.py) and a changed fingerprint by the update job's check.
A push to dev always has the run, since a newer merge cancels an older commit's run and each run must cover the
commits before it. Paths come from `git diff --no-renames -z`: a move counts as both sides, and no file name can split
a line.
"""

from __future__ import annotations

import re
import subprocess
import sys

ENGINE = re.compile(
    r"^(backend/|engine/|player/|tests/acceptance/|__init__\.py$|plugin\.yaml$|tools/check(\.py$|/)|tools/ci/"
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
    changed = [line for line in diff.splitlines() if line[:1] in "+-" and not line.startswith(("+++", "---"))]
    removed = [line[1:] for line in changed if line[0] == "-"]
    added = [line[1:] for line in changed if line[0] == "+"]
    return len(removed) == len(added) == 1 and all(VERSION_LINE.match(line) for line in removed + added)


def changed(old: str, new: str) -> list[str]:
    fields = git("diff", "--no-color", "--no-renames", "-z", "--name-only", old, new).split("\0")
    return [path for path in fields if path]


def needs_engine(old: str, new: str) -> bool:
    names = changed(old, new)
    plain = git("diff", "--no-color", "--no-ext-diff", "--no-renames", "-U0", old, new, "--", "plugin.yaml")
    if names == ["plugin.yaml"] and only_version_line(plain):
        return False
    return any(ENGINE.match(name) for name in names)


def main(argv: list[str]) -> int:
    if len(argv) != 2:
        print("usage: python tools/ci/changes.py OLD NEW\nFIX: pass the two revisions", file=sys.stderr)
        return 2
    print(f"engine={'true' if needs_engine(*argv) else 'false'}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
