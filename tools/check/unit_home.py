"""Finding which test modules wrote into the empty home or left something in the temp folder costs a rerun, so it
happens only after a leak. The usual cause is a test that calls a real emitter: the event reaches every feature's
listeners.py, which writes where the real home is unless the test called isolated_home(self).
"""

from __future__ import annotations

import os
import re
import sys
import tempfile
import time
from collections.abc import Callable
from pathlib import Path

LOCATE_BUDGET_S = 120  # stop looking after this; the leak itself is already reported


def unit_env(home: str, bytecode: str, tmp: str | None = None, source: dict | None = None) -> dict[str, str]:
    """HERMES_HOME also holds Hermes's plugin data folder (host._data_dir()); the bytecode folder is empty because -B
    alone still reads stale .pyc."""
    source = os.environ if source is None else source
    env = {k: v for k, v in source.items() if not k.startswith("HERMRETRO_") and k != "GB_STUDIO_SETUP_ROOT"}
    env.update(HOME=home, HERMES_HOME=str(Path(home) / ".hermes"))
    if tmp:
        env.update(TMPDIR=tmp)
    env.update(PYTHONDONTWRITEBYTECODE="1", PYTHONPYCACHEPREFIX=bytecode)
    return env


def written(home: str | Path) -> list[str]:
    return sorted(str(path.relative_to(home)) for path in Path(home).rglob("*"))


def left(tmp: str | Path) -> list[str]:
    return sorted(str(path) for path in Path(tmp).iterdir())


def test_modules(root: Path) -> list[str]:
    """By unittest discovery's own rules: a file matching test*.py with an importable name, in a folder that is a
    package all the way down from tests/."""
    found = []
    for path in (root / "tests").rglob("test*.py"):
        parts = path.relative_to(root).parts
        if not re.fullmatch(r"[_a-z]\w*\.py", path.name, re.IGNORECASE):
            continue
        if all((root.joinpath(*parts[:depth]) / "__init__.py").is_file() for depth in range(1, len(parts))):
            found.append(".".join(path.relative_to(root).with_suffix("").parts))
    return sorted(found)


def leaking_modules(root: Path, temp_base: str, run: Callable, *, modules: list[str] | None = None) -> list[str]:
    found = []
    started = time.monotonic()
    for module in test_modules(root) if modules is None else modules:
        if time.monotonic() - started > LOCATE_BUDGET_S:
            found.append("(stopped looking after the time budget)")
            break
        with (
            tempfile.TemporaryDirectory(prefix="hermretro-home-", dir=temp_base) as home,
            tempfile.TemporaryDirectory(prefix="hermretro-tmp-", dir=temp_base) as tmp,
            tempfile.TemporaryDirectory(prefix="hermretro-pyc-") as bytecode,
        ):
            run([sys.executable, "-B", "-m", "unittest", module], unit_env(home, bytecode, tmp))
            if written(home) or left(tmp):
                found.append(f"{module} ({', '.join((written(home) + [Path(p).name for p in left(tmp)])[:3])})")
    return found


def leaks(
    home: str,
    tmp: str,
    root: Path,
    temp_base: str,
    run: Callable,
    *,
    modules: list[str] | None = None,
) -> str:
    in_home, in_tmp = written(home), left(tmp)
    if not in_home and not in_tmp:
        return ""
    found = leaking_modules(root, temp_base, run, modules=modules)
    if in_home:
        return leak_message(in_home, found)
    return tmp_message(in_tmp, found)


def leak_message(leaked: list[str], modules: list[str]) -> str:
    who = (
        "\nwritten by: " + "; ".join(modules)
        if modules
        else "\n(no single module writes there on its own: look for a test that changes HOME or HERMES_HOME)"
    )
    return (
        "the tests wrote into the home folder: " + ", ".join(leaked[:8]) + who + "\nFIX: give those tests a temp "
        "folder: isolated_home(self) from tests/support.py in setUp (moves HERMRETRO_HOME and the plugin data folder; "
        "a test that calls a real emitter reaches every feature's listeners.py and needs it), or throwaway_deps for "
        "downloads"
    )


def tmp_message(leftover: list[str], modules: list[str]) -> str:
    who = "\nleft by: " + "; ".join(modules) if modules else "\n(no single module leaves them on its own)"
    return (
        "the tests left files in the temp folder: " + ", ".join(leftover[:8]) + who + "\nFIX: clean up with "
        "addCleanup / TemporaryDirectory: self.addCleanup(shutil.rmtree, folder, ignore_errors=True) right after "
        "tempfile.mkdtemp(), or tempfile.TemporaryDirectory() with its cleanup (NamedTemporaryFile(delete=False) needs "
        "an addCleanup that unlinks it)"
    )


def layout_note(lines: list[str], changed: list[str] | None = None) -> str:
    warnings = [line.split("layout warning: ", 1)[1] for line in lines if "layout warning: " in line]
    if not warnings:
        return ""
    big = [w.split(" has ")[0] for w in warnings]
    mine = set(changed or ())
    big = [name for name in big if name in mine] + [name for name in big if name not in mine]
    shown = ", ".join(big[:6]) + (f" and {len(big) - 6} more" if len(big) > 6 else "")
    return (
        f"; {len(warnings)} layout warnings; over the size warning: {shown}"
        " (all: python -m unittest tests.repo.test_layout)"
    )


def branch_files(run) -> list[str]:
    found = run(["git", "diff", "--name-only", "--merge-base", "origin/dev"])
    return found.stdout.split() if found.returncode == 0 else []
