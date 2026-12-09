from __future__ import annotations

import shutil
import subprocess

from check.common import ROOT, Skip, tail
from check.lint_tools import (
    LINT_MISSING_TOOLS,
    RUFF_CHECK,
    RUFF_FORMAT_CHECK,
    RUFF_SETUP,
    engine_lint,
    page_lint,
    ruff_missing,
)


def start(cmd: list[str]) -> subprocess.Popen:
    return subprocess.Popen(cmd, cwd=ROOT, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)


def check_lint(args) -> str:
    node = shutil.which("node")
    eslint = start(page_lint(node)) if node else None
    engine = start(engine_lint(node)) if node else None
    missing = ruff_missing()
    ruff = None if missing else (start(RUFF_CHECK), start(RUFF_FORMAT_CHECK))
    problems, done = [], []
    if ruff:
        (lint_out, _), (format_out, _) = ruff[0].communicate(), ruff[1].communicate()
        if ruff[0].returncode:
            problems.append(
                tail(lint_out, 40) + "\nruff's rules catch likely bugs (unused or undefined names, "
                "mistakes bugbear knows) and older syntax; `.dev/py/bin/ruff rule <CODE>` explains one.\n"
                "FIX: python tools/check.py fix for the automatic fixes, then fix the rest as each "
                "message says (a deliberate exception: # noqa: <CODE> - <reason> on its line)"
            )
        if ruff[1].returncode:
            files = [line.split(":", 1)[0] for line in format_out.splitlines() if "unformatted:" in line]
            problems.append(
                f"{len(files)} Python files are not in ruff's format (one style for everyone, so a "
                "diff shows only real changes):\n"
                + tail("\n".join(files), 10)
                + "\nFIX: python tools/check.py fix (or .dev/py/bin/ruff format --config "
                "tools/py/ruff.toml <file>)"
            )
        if not ruff[0].returncode and not ruff[1].returncode:
            done.append("python: ruff check and format clean")
    else:
        problems.append(f"{missing}\nFIX: {RUFF_SETUP}")
    if eslint is None:
        page_skip = "node is not installed"
    else:
        output = eslint.communicate()[0].strip()
        page_skip = None
        if eslint.returncode == LINT_MISSING_TOOLS:
            page_skip = "eslint was not found (npm ci --prefix tools/npm --ignore-scripts)"
        elif eslint.returncode:
            problems.append(
                tail(output, 40) + "\nFIX: node tools/bundle/lint-page.mjs --fix (or python "
                "tools/check.py fix) for the automatic fixes, then fix the rest as each message says "
                "(a deliberate exception: // hermretro: allow <rule> \u2014 <reason> on its line)"
            )
        else:
            warned = ", ".join(r.split()[1].rsplit(":", 1)[0] for r in output.splitlines() if r[:9] == "warning: ")
            done.insert(0, "page: " + (output.splitlines() or ["ok"])[-1] + (warned and f" (warnings: {warned})"))
    engine_skip = "node is not installed" if engine is None else None
    if engine is not None:
        output = engine.communicate()[0].strip()
        if engine.returncode == LINT_MISSING_TOOLS:
            engine_skip = "eslint was not found in tools/npm (npm ci --prefix tools/npm --ignore-scripts)"
        elif engine.returncode:
            problems.append(
                tail(output, 40)
                + "\nFIX: python tools/check.py fix puts the engine in Prettier's format; fix every other "
                'engine error as its message says, then record the engine change with python tools/engine/bump.py '
                '"<files>: what changed and why" (a deliberate exception: // hermretro: allow <rule> \u2014 <reason> on its line)'
            )
        elif not engine.returncode:
            done.insert(
                1 if done and done[0].startswith("page: ") else 0, "engine: " + (output.splitlines() or ["ok"])[-1]
            )
    skipped = [f"{name} skipped ({why})" for name, why in (("page", page_skip), ("engine", engine_skip)) if why]
    if problems:
        raise AssertionError("".join(f"{line}\n" for line in skipped) + "\n".join(problems))
    if skipped and (args.strict or not done):
        raise Skip("; ".join(skipped))
    return "; ".join(done + skipped)
