"""Run hermretro's checks, the same way here and in CI.

    python tools/check.py                fast checks: unit, bundle, engine, lint, page, scan (together, about 15 s)
    python tools/check.py full           fast checks plus the real-engine acceptance run
    python tools/check.py unit page      only the named checks
    python tools/check.py fix            apply the linters' automatic fixes and the Python formatting, then lint
    python tools/check.py finish         the same fixes, then rebuild the generated files and the engine's manifest

Checks: unit (Python unit tests), bundle (generated files match page/), engine (the engine's dist/server.js is what
its modules build, and the engine's tests in tests/engine/ pass), lint (ESLint over page/: the boundaries between pages and a few correctness rules; ruff over the
Python: likely bugs, then one formatting for everyone, from .dev/py, made by python tools/py/setup.py), page (page
tests in jsdom), scan (Hermes's install scanner on exactly what a commit would ship: must be "safe"), acceptance
(real engine, compiler and emulator; needs a toolchain: tools/ci/prepare_toolchain.py; --part author, repeat or play
runs that part of it alone). --unit-part K/N runs one machine's part of the unit tests, where N machines share them.

Every failure ends with a line starting "FIX:". In GitHub Actions the results also go to the run summary.
Options: --hermes-source DIR (a hermes-agent checkout for the scan; default $HERMES_SOURCE, then
~/.hermes/hermes-agent; an installed Hermes is scanned with its own Python), --strict (CI: a check that cannot run fails instead of being skipped),
--bounded (local Linux: run checks in a separate systemd scope with memory and swap limits).
"""

from __future__ import annotations

import argparse
import hashlib
import shlex
import shutil
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed

from check import check_resources, step_summary
from check.acceptance import check_acceptance
from check.bundle import check_bundle
from check.common import ROOT, Skip, run, shipped_files, tail
from check.engine import check_engine
from check.lint import check_lint
from check.lint_tools import LINT_SETUP, RUFF_CHECK, RUFF_FORMAT, RUFF_SETUP, lint_tools_missing, ruff_missing
from check.page import check_page
from check.scan import check_scan
from check.unit import check_unit

FAST = ["unit", "bundle", "engine", "lint", "page", "scan"]
ALL = FAST + ["acceptance"]


def tree_digest() -> dict[str, str]:
    names = [name for name in shipped_files() if name.endswith((".py", ".js", ".jsx", ".mjs"))]
    return {name: hashlib.sha256((ROOT / name).read_bytes()).hexdigest() for name in names}


def apply_fixes() -> bool:
    if missing := ruff_missing():
        print(f"{missing}\nFIX: {RUFF_SETUP}")
        return False
    before = tree_digest()
    steps = [RUFF_CHECK[:2] + ["--fix", "--quiet", *RUFF_CHECK[2:]], RUFF_FORMAT]
    if node := shutil.which("node"):
        steps.append([node, "tools/bundle/lint-page.mjs", "--fix"])
        steps.append([node, "tools/engine/lint.mjs", "--fix"])
    else:
        print("node is not installed: the page lint's fixes and the engine's format were not applied")
    for cmd in steps:
        run(cmd)
    after = tree_digest()
    changed = sorted(name for name in after if before.get(name) != after[name])
    print(f"fixed {len(changed)} files" + "".join(f"\n  {name}" for name in changed))
    return True


def fix(args) -> int:
    return main(["lint", *(["--strict"] if args.strict else [])]) if apply_fixes() else 1


GENERATED = [
    ["node", "tools/bundle/bundle.mjs"],
    ["node", "tools/engine/bundle.mjs"],
    [sys.executable, "tools/engine/manifest.py", "write"],
]


def finish(args) -> int:
    if not shutil.which("node"):
        print("node is not installed\nFIX: install Node.js 22 or newer, then python tools/dev setup")
        return 1
    if missing := lint_tools_missing():
        print("; ".join(missing) + f"\nFIX: {LINT_SETUP}")
        return 1
    apply_fixes()
    for cmd in GENERATED:
        done = run(cmd)
        if done.returncode:
            said = tail(done.stdout + done.stderr)
            print(said if "FIX:" in said else f"{said}\nFIX: {shlex.join(cmd)}, and fix what it reports")
            return 1
    print("rebuilt the generated files and the engine's manifest")
    return 0


CHECKS = {
    "unit": check_unit,
    "bundle": check_bundle,
    "engine": check_engine,
    "lint": check_lint,
    "page": check_page,
    "scan": check_scan,
    "acceptance": check_acceptance,
}


def unit_part(text: str) -> tuple[int, int]:
    number, _, count = text.partition("/")
    if not (number.isdigit() and count.isdigit() and 1 <= int(number) <= int(count)):
        raise argparse.ArgumentTypeError("K/N, with K from 1 to N")
    return int(number), int(count)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=(__doc__ or "").strip().splitlines()[0])
    parser.add_argument(
        "checks", nargs="*", help="fast (default), full, fix, finish, or check names: " + ", ".join(ALL)
    )
    parser.add_argument("--hermes-source")
    parser.add_argument("--strict", action="store_true")
    parser.add_argument("--bounded", action="store_true", help="limit a local Linux run in its own systemd scope")
    parser.add_argument("--part", action="append", default=[], help="acceptance: author, repeat or play (default all)")
    parser.add_argument("--unit-part", type=unit_part, metavar="K/N", help="unit: machine K's part, of N sharing them")
    args = parser.parse_args(argv)
    if args.bounded:
        check_args = (
            (["--strict"] if args.strict else [])
            + ([f"--hermes-source={args.hermes_source}"] if args.hermes_source is not None else [])
            + [f"--part={part}" for part in args.part]
            + (["--unit-part={}/{}".format(*args.unit_part)] if args.unit_part else [])
        )
        return check_resources.run_bounded(ROOT, check_args + args.checks)
    names = args.checks or ["fast"]
    if names == ["fix"]:
        return fix(args)
    if names == ["finish"]:
        return finish(args)
    wanted = [c for name in names for c in (FAST if name == "fast" else ALL if name == "full" else [name])]
    unknown = [name for name in wanted if name not in CHECKS]
    if unknown:
        parser.error("unknown check: " + ", ".join(unknown))

    if "lint" in wanted and (missing := lint_tools_missing()):
        row = ("lint", "FAILED", 0.0, "; ".join(missing) + f"\nnothing else ran\nFIX: {LINT_SETUP}")
        print(f"{row[1]:>7}  {row[0]:<10} {row[2]:5.1f} s  " + row[3].replace("\n", "\n         "), flush=True)
        step_summary.write([row])
        return 1

    def one(name: str) -> tuple[str, str, float, str]:
        start = time.monotonic()
        state, detail = "FAILED", ""
        try:
            state, detail = "ok", CHECKS[name](args)
        except Skip as skip:
            state, detail = ("FAILED" if args.strict else "skipped"), str(skip)
            if args.strict and "\nFIX:" not in detail:
                detail += "\nFIX: install what is missing (see AGENTS.md, \"Commands\")"
        except AssertionError as error:
            state, detail = "FAILED", str(error)
        return name, state, time.monotonic() - start, detail

    def show(row: tuple[str, str, float, str]) -> None:
        name, state, seconds, detail = row
        print(f"{state:>7}  {name:<10} {seconds:5.1f} s  {detail.splitlines()[0] if detail else ''}", flush=True)
        if state != "ok" and "\n" in detail:
            print("\n".join("         " + line for line in detail.splitlines()[1:]), flush=True)

    # The real-engine run is heavy and goes alone, afterwards.
    ordered = list(dict.fromkeys(wanted))
    together = [name for name in ordered if name != "acceptance"]
    rows = []
    with ThreadPoolExecutor(max_workers=max(1, len(together))) as pool:
        for future in as_completed([pool.submit(one, name) for name in together]):
            rows.append(future.result())
            show(rows[-1])
    if "acceptance" in ordered:
        rows.append(one("acceptance"))
        show(rows[-1])
    rows.sort(key=lambda row: ordered.index(row[0]))
    step_summary.write(rows)
    return 1 if any(row[1] == "FAILED" for row in rows) else 0
