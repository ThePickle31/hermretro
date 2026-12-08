from __future__ import annotations

import os
import signal
import subprocess
import sys
import tempfile
import time
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager, suppress
from itertools import repeat
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path[:0] = [str(ROOT / "tools"), str(ROOT / "tools" / "py")]

import check  # noqa: E402 - tools/ goes on sys.path first
import unit_home  # noqa: E402 - tools/py/ goes on sys.path first

ROUNDS = 20
BUDGET_S = 120
FILE_S = 120
BURNERS_PER_CPU = 2


def changed_tests(old: str, new: str, root: Path = ROOT) -> list[str]:
    diff = ["git", "diff", "--no-renames", "--diff-filter=AM", "--name-only", "-z", old, new, "--", "tests/"]
    found = subprocess.run(diff, cwd=root, capture_output=True, text=True)
    if found.returncode:
        sys.exit(
            f"git diff {old} {new} failed: {found.stderr.strip()}\n"
            "FIX: the checkout needs both revisions (actions/checkout with fetch-depth: 2)"
        )
    return [path for path in found.stdout.split("\0") if path]


def command(path: str, modules: set[str]) -> list[str] | None:
    module = path.removesuffix(".py").replace("/", ".")
    if module in modules:
        return [sys.executable, "-B", "-m", "unittest", module]
    if path.startswith("tests/engine/") and path.endswith(".test.mjs"):
        return ["node", *check.ENGINE_TESTS[:-1], path]
    if path.startswith("tests/page/") and path.endswith(".mjs") and "test" in Path(path).name:
        return ["node", *check.PAGE_COMMAND[:-1], path]
    return None


def run_alone(cmd: list[str], timeout: float = FILE_S) -> subprocess.CompletedProcess:
    base = check.short_tmp()
    with (
        tempfile.TemporaryDirectory(prefix="hermretro-home-", dir=base) as home,
        tempfile.TemporaryDirectory(prefix="hermretro-tmp-", dir=base) as tmp,
        tempfile.TemporaryDirectory(prefix="hermretro-pyc-") as bytecode,
        tempfile.TemporaryFile("w+", errors="replace") as said,
    ):
        env = unit_home.unit_env(home, bytecode, tmp) if cmd[0] == sys.executable else None
        child = subprocess.Popen(cmd, cwd=ROOT, env=env, stdout=said, stderr=subprocess.STDOUT, start_new_session=True)
        try:
            child.wait(timeout)
        except subprocess.TimeoutExpired:
            with suppress(ProcessLookupError, PermissionError):
                os.killpg(child.pid, signal.SIGKILL)
            child.wait()
            said.seek(0)
            return subprocess.CompletedProcess(cmd, 1, f"{said.read()}\ndid not end within {timeout:g} s")
        said.seek(0)
        return subprocess.CompletedProcess(cmd, child.returncode, said.read())


@contextmanager
def load(count: int):
    burners = []
    try:
        for _ in range(count):
            burners.append(subprocess.Popen([sys.executable, "-c", "while True: pass"]))
        yield burners
    finally:
        for burner in burners:
            burner.kill()
        for burner in burners:
            burner.wait()


def rounds(tests: dict[str, list[str]], run: Callable = run_alone, budget: float = BUDGET_S) -> tuple[int, str]:
    deadline = time.monotonic() + budget
    failed: list[str] = []

    def one(path: str, count: int) -> bool:
        if failed or time.monotonic() > deadline:
            return False
        result = run(tests[path])
        if result.returncode:
            failed.append(f"{path} failed in round {count}:\n{check.tail(result.stdout, 40)}")
        return True

    with ThreadPoolExecutor(max_workers=os.cpu_count() or 2) as pool:
        ran = sum(sum(pool.map(one, tests, repeat(count))) for count in range(1, ROUNDS + 1))
    return ran, "\n".join(failed)


def main(argv: list[str] | None = None) -> int:
    old, new = sys.argv[1:] if argv is None else argv
    modules = set(unit_home.test_modules(ROOT))
    tests = {path: cmd for path in changed_tests(old, new) if (cmd := command(path, modules))}
    if not tests:
        print("no test file changed")
        return 0
    cpus = os.cpu_count() or 2
    with load(BURNERS_PER_CPU * cpus):
        ran, failure = rounds(tests)
    if failure:
        print(
            f"{failure}\nFIX: a test that fails in some rounds passes by timing: wait for the event itself, not for a "
            "time, and share no port or path. Run it again with "
            "python tools/ci/flake_gate.py $(git merge-base origin/dev HEAD) HEAD"
        )
        return 1
    print(f"{ran} runs of {len(tests)} changed test files passed beside {BURNERS_PER_CPU * cpus} busy processes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
