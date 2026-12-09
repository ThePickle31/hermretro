"""`node --test` counts each scenario file on tests/page/harness.mjs as one test, however many checks it makes; the
harness ends each such file with '<file>: N passed, M failed'. Under the TAP reporter (node's default when its output
is not a terminal) the totals are '# pass N' and the harness lines '# <file>: N passed, M failed'.
"""

from __future__ import annotations

import re

HARNESS_LINE = re.compile(r"^(?:# )?(\S+\.test\.mjs): (\d+) passed, (\d+) failed$", re.M)
NODE_COUNT = re.compile(r"^(?:ℹ|#) (pass|fail) (\d+)$", re.M)


def summary(output: str, files: int) -> str:
    node = {name: int(count) for name, count in NODE_COUNT.findall(output)}
    harness = [(int(passed), int(failed)) for _file, passed, failed in HARNESS_LINE.findall(output)]
    passing_files = sum(1 for _passed, failed in harness if not failed)
    failing_files = len(harness) - passing_files
    passed = max(node.get("pass", 0) - passing_files + sum(passed for passed, _failed in harness), 0)
    failed = max(node.get("fail", 0) - failing_files + sum(failed for _passed, failed in harness), 0)
    if not passed and not failed and files:
        return f"{files} files passed (check count unavailable)"  # a parser miss must not look like an empty suite
    return f"{files} files, {passed} checks passed, {failed} failed"
