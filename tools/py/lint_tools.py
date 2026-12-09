from __future__ import annotations

import hashlib
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
RUFF = ROOT / ".dev" / "py" / "bin" / "ruff"
# --force-exclude: ruff.toml's excludes hold for files named on the command line too.
RUFF_CHECK = [
    str(RUFF),
    "check",
    "--config",
    "tools/py/ruff.toml",
    "--force-exclude",
    "--output-format",
    "concise",
    ".",
]
RUFF_FORMAT = [str(RUFF), "format", "--config", "tools/py/ruff.toml", "--force-exclude", "."]
RUFF_FORMAT_CHECK = [*RUFF_FORMAT, "--check", "--output-format", "concise"]
RUFF_SETUP = "python tools/py/setup.py (once; about 5 s, then a no-op until tools/py/requirements.txt changes)"
LINT_SETUP = "python tools/py/setup.py && npm ci --prefix tools/npm --ignore-scripts"
# The same lookups the two ESLint runs make (tools/bundle/node-modules.mjs), so the answer cannot drift from them: the
# page's in any of its folders (exit 1 when none has them), the engine's in tools/npm only (exit 2).
ESLINT_PROBE = (
    "import { findModules, PINNED_MODULES } from './tools/bundle/node-modules.mjs';"
    "import { PACKAGES as PAGE } from './tools/bundle/lint-page.mjs';"
    "import { PACKAGES as ENGINE } from './tools/engine/lint.mjs';"
    "process.exit(!findModules(['eslint', ...PAGE]) ? 1 : !findModules(['eslint', ...ENGINE], [PINNED_MODULES]) ? 2 : 0)"
)


def ruff_missing() -> str | None:
    stamp = ROOT / ".dev" / "py" / "requirements.sha256"
    if not RUFF.is_file():
        return "ruff is not installed in .dev/py"
    pinned = hashlib.sha256((ROOT / "tools" / "py" / "requirements.txt").read_bytes()).hexdigest()
    if not stamp.is_file() or stamp.read_text().strip() != pinned:
        return "the ruff in .dev/py is not the one tools/py/requirements.txt pins"
    return None


def eslint_missing() -> str | None:
    node = shutil.which("node")
    if not node:
        return None
    probe = subprocess.run([node, "--input-type=module", "-e", ESLINT_PROBE], cwd=ROOT, capture_output=True)
    if probe.returncode == 2:
        return "the engine's eslint is not installed (tools/npm/node_modules, the pinned versions)"
    return None if probe.returncode == 0 else "eslint is not installed (tools/npm/node_modules)"


def lint_tools_missing() -> list[str]:
    return [why for why in (ruff_missing(), eslint_missing()) if why]


# MISSING_TOOLS in tools/bundle/eslint-run.mjs.
LINT_MISSING_TOOLS = 3


def page_lint(node: str) -> list[str]:
    return [node, "tools/bundle/lint-page.mjs"]


def engine_lint(node: str) -> list[str]:
    return [node, "tools/engine/lint.mjs"]
