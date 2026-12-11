"""A game written in C, built by the toolchain's real GBDK and played in its PyBoy, its pictures made C by its png2asset
and its variables read by name, and the C skill's pieces and sample game built and played: the engine tests that need
them (tests/engine/c-game-real.test.mjs, c-art-real.test.mjs, c-memory-real.test.mjs, c-picture-real.test.mjs,
c-symbols-real.test.mjs, c-pieces-real.test.mjs, c-pieces-sprites-real.test.mjs, c-pieces-clip-real.test.mjs,
c-pieces-map-real.test.mjs, c-pieces-data-real.test.mjs and c-sample-game-real.test.mjs), which the fast checks skip,
run here with the suite's toolchain."""

from __future__ import annotations

import os
import re
import subprocess
from pathlib import Path

from backend.system import paths

ROOT = Path(__file__).resolve().parents[2]
TESTS = [
    "tests/engine/c-game-real.test.mjs",
    "tests/engine/c-art-real.test.mjs",
    "tests/engine/c-memory-real.test.mjs",
    "tests/engine/c-picture-real.test.mjs",
    "tests/engine/c-symbols-real.test.mjs",
    "tests/engine/c-pieces-real.test.mjs",
    "tests/engine/c-pieces-sprites-real.test.mjs",
    "tests/engine/c-pieces-clip-real.test.mjs",
    "tests/engine/c-pieces-map-real.test.mjs",
    "tests/engine/c-pieces-data-real.test.mjs",
    "tests/engine/c-sample-game-real.test.mjs",
]
ENGINE_PACKAGES = ROOT / "tools" / "engine" / "npm" / "node_modules"


def first_error(output: str) -> list[str]:
    """The first error the run printed, as its first lines: a failed assertion, or a test file that would not load."""
    lines = output.splitlines()
    start = next((index for index, line in enumerate(lines) if re.match(r"\s*\w*Error\b", line)), len(lines))
    return [line.strip() for line in lines[start : start + 5]]


def check_c_build(suite):
    toolchain = paths.setup_root() / "toolchain"
    command = [
        suite.node,
        "--import",
        "./tests/engine/register.mjs",
        "--test",
        "--test-reporter=spec",
        "--test-timeout=300000",
        *TESTS,
    ]
    done = subprocess.run(
        command,
        cwd=ROOT,
        env={**os.environ, "GB_STUDIO_TOOLCHAIN_ROOT": str(toolchain)},
        capture_output=True,
        text=True,
        timeout=900,
    )
    output = done.stdout + done.stderr
    counts = {key: int(value) for key, value in re.findall(r"^ℹ (pass|fail|skipped) (\d+)$", output, re.M)}
    suite.check(
        "CG1",
        "A C game builds with the real GBDK: the starter boots and moves, banks, saves, assembly, INCBIN, errors; a "
        "bank or work RAM overfilled fails and a link failure names its cause; its pictures made C show as drawn, "
        "banked or wide; its variables are read by name; the C skill's pieces each do what they say, and its sample "
        "game plays through a win, a loss and a retry",
        done.returncode == 0 and counts.get("pass", 0) > 0 and counts.get("skipped", 0) == 0,
        toolchain=str(toolchain),
        counts=counts,
        failed=[line.strip() for line in output.splitlines() if line.lstrip().startswith("✖")][:20],
        error=first_error(output),
        skipped=[line.strip() for line in output.splitlines() if "# SKIP" in line or "﹣" in line][:5],
        fix="python tools/dev setup (the engine's packages in tools/engine/npm are not installed)"
        if not ENGINE_PACKAGES.is_dir()
        else f"GB_STUDIO_TOOLCHAIN_ROOT={toolchain} node --import ./tests/engine/register.mjs --test {' '.join(TESTS)}",
    )
