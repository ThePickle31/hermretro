from __future__ import annotations

import re

from check import page_summary
from check.common import ROOT, Skip, need, run, tail

PAGE_TESTS = "tests/page/**/*test*.mjs"  # node's glob and Python's agree: ** also matches tests/page/ itself
# The reporter is named: without it node picks TAP whenever its output is captured (CI, this script), spec only on a
# terminal. page_summary reads both.
PAGE_COMMAND = ["--test", "--test-reporter=spec", PAGE_TESTS]


def check_page(args) -> str:
    node = need("node")
    result = run([node, *PAGE_COMMAND])
    output = result.stdout + result.stderr
    if "were not found" in output and result.returncode and not args.strict:
        raise Skip("react, react-dom and jsdom were not found (npm ci --prefix tools/npm --ignore-scripts)")
    if result.returncode:
        raise AssertionError(page_failure(output))
    return page_summary.summary(output, len(list(ROOT.glob(PAGE_TESTS))))


FAILING_AT = re.compile(r"^test at (tests/page/\S+?\.mjs):\d+:\d+$")
FAILED_ROW = re.compile(r"^✖ (.+) \([\d.]+ms\)$")
REPORTER_ROW = re.compile(r"^\s*[✔✖﹣ℹ] ")
ACT_NOISE = (
    "An update to ",
    "When testing, code that",
    "act(() => {",
    "  /* fire events",
    "});",
    "/* assert on",
    "This ens",
)


def own_output(lines: list[str], name: str) -> list[str]:
    """node prints a file's output just before its row."""
    at = next((i for i, line in enumerate(lines) if line.startswith(f"✖ {name} (")), None)
    if at is None:
        return []
    start = at
    while start > 0 and not REPORTER_ROW.match(lines[start - 1]):
        start -= 1
    return [line for line in lines[start:at] if line.strip() and not line.startswith(ACT_NOISE)][-25:]


def page_failures(output: str) -> list[tuple[str, str, list[str]]]:
    """A scenario file on harness.mjs is one test named after the file, whose reason is only 'test failed'."""
    lines = output.splitlines()
    summary_at = next((i for i, line in enumerate(lines) if line.startswith("✖ failing tests")), len(lines))
    found = []
    for i, line in enumerate(lines[summary_at:], summary_at):
        if not (at := FAILING_AT.match(line)) or i + 1 >= len(lines) or not (row := FAILED_ROW.match(lines[i + 1])):
            continue
        reason = []
        for more in lines[i + 2 : i + 14]:
            if not more.startswith(" "):
                break
            reason.append(more.strip())
        if row[1] == at[1]:
            reason = own_output(lines[:summary_at], at[1]) + [r for r in reason if r != "'test failed'"]
        found.append((at[1], row[1], reason))
    return found


def page_failure(output: str) -> str:
    failures = page_failures(output)
    if not failures:
        return tail(output, 40) + (
            "\nFIX: run the failing file alone for its full output (node tests/page/page-<name>.test.mjs, named in "
            "the failure above); after editing page/ run node tools/bundle/bundle.mjs first"
        )
    parts = []
    for file, test, said in failures:
        head = f"{file} failed:" if test == file else f"{file}: {test!r} failed:"
        parts.append(head + "\n" + ("\n".join("  " + line for line in said) or "  (it printed nothing)"))
    slow = [test for _file, test, said in failures if any("timed out" in line for line in said)]
    timed = (
        f"{', '.join(slow)} timed out (stopped for taking too long, not an assertion): find the wait that "
        if slow
        else ""
    )
    files = list(dict.fromkeys(file for file, _test, _said in failures))
    return (
        "\n".join(parts)
        + f"\nFIX: {timed + 'never ends; ' if slow else ''}run it alone: "
        + "; ".join(f"node {file}" for file in files)
        + " (after editing page/ run node tools/bundle/bundle.mjs first)"
    )
