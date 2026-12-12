"""Source files stay small enough to read (tools/layout.toml [size], with its listed [exceptions]).

Warnings (printed, never failing) mark files over the warning size, to be split soon.
"""

import subprocess
import sys
import tomllib
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LAYOUT = tomllib.loads((ROOT / "tools" / "layout.toml").read_text(encoding="utf-8"))


def warn(message: str) -> None:
    print("layout warning: " + message, file=sys.stderr)


def files() -> list[str]:
    """What a commit of this tree would hold: tracked files plus new files git does not ignore."""
    out = subprocess.run(
        ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"],
        cwd=ROOT,
        capture_output=True,
        check=True,
    ).stdout.decode()
    return sorted(name for name in out.split("\0") if name and (ROOT / name).is_file())


def engine_module(name: str) -> bool:
    return name.startswith(LAYOUT["size"]["engine"]["root"]) and name.endswith(".js")


def engine_script(name: str) -> bool:
    return name.startswith(LAYOUT["size"]["scripts"]["root"]) and name.endswith((".mjs", ".js", ".py"))


def limit(name: str) -> int:
    if engine_script(name):
        return LAYOUT["size"]["scripts"]["fail"]
    return LAYOUT["size"]["engine"]["fail"] if engine_module(name) else LAYOUT["size"]["fail"]


def line_count(name: str) -> int:
    return (ROOT / name).read_text(encoding="utf-8", errors="replace").count("\n")


def measured(name: str) -> bool:
    size = LAYOUT["size"]
    return (
        engine_module(name)
        or engine_script(name)
        or (name.endswith(tuple(size["extensions"])) and not name.startswith(tuple(size["exempt"])))
    )


class Layout(unittest.TestCase):
    def test_runtime_scripts_and_page_sources_are_measured(self):
        for name in ("engine/scripts/start-mcp.mjs", "engine/scripts/emulator_worker/worker.py", "page/view.jsx"):
            self.assertTrue(measured(name), name)
        self.assertFalse(measured("page/app/tool-words.js"))

    def test_source_files_stay_readable(self):
        size, exceptions = LAYOUT["size"], LAYOUT.get("exceptions", {})
        too_big = []
        for name in filter(measured, files()):
            lines = line_count(name)
            if lines > limit(name) and name not in exceptions:
                too_big.append(f"{name}: {lines} lines (over {limit(name)})")
            elif lines > size["warn"] and not engine_module(name) and not engine_script(name):
                warn(
                    f"{name} has {lines} lines (warning above {size['warn']}, failure above {size['fail']})"
                    + (f"; allowed: {exceptions[name]}" if name in exceptions else "")
                )
        missing = [name for name in exceptions if not (ROOT / name).is_file()]
        self.assertEqual(
            missing, [], "tools/layout.toml [exceptions] names files that no longer exist\nFIX: remove those lines"
        )
        # An exception lasts only while its file is over the limit: once it is split, the limit holds it again.
        stale = [
            f"{name}: {line_count(name)} lines"
            for name in exceptions
            if name not in missing and line_count(name) <= limit(name)
        ]
        self.assertEqual(
            stale, [], "tools/layout.toml [exceptions] lists files no longer over the limit\nFIX: remove those lines"
        )
        self.assertEqual(
            too_big,
            [],
            f"\nSource files over {size['fail']} lines are hard to review and usually "
            "hold more than one concern:\n  " + "\n  ".join(too_big) + "\nFIX: split the file by "
            "concern inside its feature folder; if it must stay whole, add it to [exceptions] in "
            "tools/layout.toml with the reason",
        )
