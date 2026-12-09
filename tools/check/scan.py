from __future__ import annotations

import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from check.common import ROOT, Skip, shipped_files, short_tmp, tail

SCAN = """
import json, sys
from pathlib import Path
sys.path.insert(0, sys.argv[1])
from tools.plugin_guard import scan_plugin
result = scan_plugin(Path(sys.argv[2]))
bad = [{"severity": f.severity, "id": f.pattern_id, "file": f.file, "line": getattr(f, "line", None),
        "match": str(getattr(f, "match", ""))[:120]} for f in result.findings if f.severity in ("high", "critical")]
print(json.dumps({"verdict": result.verdict, "findings": len(result.findings), "bad": bad}))
"""


ENVIRONMENT = """
import os
import sys
from pathlib import Path
sys.path.insert(0, sys.argv[1])
from pm.environments import committed_venv, owning_home_root, venv_python
source = Path(sys.argv[1])
owner = owning_home_root(source)
if owner:
    os.environ["HERMES_HOME"] = str(owner)
environment = committed_venv(source)
print(venv_python(environment) if environment else "")
"""


def scanner_python(source: Path) -> str:
    """The record an installed Hermes keeps is only read: starting Hermes instead could repair or update the install."""
    if not (source / "pm" / "environments.py").is_file():
        return sys.executable
    asked = subprocess.run([sys.executable, "-I", "-c", ENVIRONMENT, str(source)], text=True, capture_output=True)
    if asked.returncode:
        raise AssertionError(
            tail(asked.stderr) + f"\nFIX: the package environment of the Hermes at {source} cannot be read: "
            "`hermes pm repair`, or pass --hermes-source"
        )
    return asked.stdout.strip() or sys.executable


def run_scan(source: Path, target: Path) -> subprocess.CompletedProcess:
    python = scanner_python(source)
    try:
        return subprocess.run([python, "-I", "-c", SCAN, str(source), str(target)], text=True, capture_output=True)
    except OSError as error:
        raise AssertionError(
            f"{error}\nFIX: the Python of the Hermes at {source} cannot start: `hermes pm repair`, or pass --hermes-source"
        ) from error


def check_scan(args) -> str:
    source = Path(args.hermes_source or os.environ.get("HERMES_SOURCE") or Path.home() / ".hermes" / "hermes-agent")
    if not (source / "tools" / "plugin_guard.py").is_file():
        raise Skip(f"no hermes-agent checkout at {source} (pass --hermes-source)")
    with tempfile.TemporaryDirectory(prefix="hermretro-scan-", dir=short_tmp()) as tmp:
        target = Path(tmp) / "hermretro"
        for name in shipped_files():
            destination = target / name
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(ROOT / name, destination, follow_symlinks=False)
        result = run_scan(source, target)
    if result.returncode:
        raise AssertionError(tail(result.stderr) + "\nFIX: the scanner itself failed; check --hermes-source")
    report = json.loads(result.stdout.strip().splitlines()[-1])
    if report["verdict"] != "safe":
        lines = [f"  {b['severity']}: {b['id']} in {b['file']}:{b['line']}  {b['match']}" for b in report["bad"]]
        would = "be refused" if report["verdict"] == "dangerous" else "ask for confirmation"
        raise AssertionError(
            f"verdict {report['verdict']}; installs would {would}:\n"
            + "\n".join(lines)
            + '\nFIX: reword or remove those lines (see rule 3 in AGENTS.md, "Rules that protect users"); medium findings are fine'
        )
    return f"safe ({report['findings']} minor notes)"
