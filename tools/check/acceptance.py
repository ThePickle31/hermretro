from __future__ import annotations

import json
import os
import platform
import shlex
import subprocess
import sys
from pathlib import Path

from check import dev_toolchain
from check.common import ROOT, Skip, run, short_tmp, tail

# The suite took about 17 minutes on a macOS runner before H1-H4 added about 10 builds: this leaves room inside the
# integration job's 50 minutes. An Intel Mac runner takes 19 to 28 minutes warm (its job has 70).
ACCEPTANCE_MINUTES = 45 if sys.platform == "darwin" and platform.machine() == "x86_64" else 30


def acceptance_env(paths) -> tuple[dict, Path]:
    """The toolchain folders are made absolute since the suite runs from the checkout root."""
    env, toolchain = {**os.environ, "TMPDIR": short_tmp()}, paths.setup_root()
    if env.get("GB_STUDIO_SETUP_ROOT"):
        env["GB_STUDIO_SETUP_ROOT"] = str(toolchain.absolute())
    if env.get("HERMRETRO_DEPS_ROOT"):
        env["HERMRETRO_DEPS_ROOT"] = str(paths.DEPS_ROOT)
    elif not env.get("GB_STUDIO_SETUP_ROOT") and (dev_toolchain.DEPS_ROOT / "toolchain").is_dir():
        env["HERMRETRO_DEPS_ROOT"] = str(dev_toolchain.DEPS_ROOT)
        toolchain = dev_toolchain.DEPS_ROOT / "toolchain"
    return env, toolchain


def check_acceptance(args) -> str:
    sys.path.insert(0, str(ROOT))
    from backend.system import paths

    env, toolchain = acceptance_env(paths)
    if not toolchain.is_dir():
        if env.get("GB_STUDIO_SETUP_ROOT"):
            fix = "point GB_STUDIO_SETUP_ROOT at a toolchain, or unset it"
        else:
            fix = (
                "python tools/ci/prepare_toolchain.py, once (about 135 MB): it makes the development toolchain "
                "every checkout uses, or the one HERMRETRO_DEPS_ROOT names when it is set"
            )
        raise Skip(f"no toolchain at {toolchain}\nFIX: {fix}")
    folders = [
        f"{name}={shlex.quote(env[name])}"
        for name in ("TMPDIR", "HERMRETRO_DEPS_ROOT", "GB_STUDIO_SETUP_ROOT")
        if env.get(name)
    ]
    suite = ["tests/acceptance/broker_acceptance.py", *args.part]
    rerun = f"cd {shlex.quote(str(ROOT))} && {' '.join(folders)} python {shlex.join(suite)}"
    (ROOT / "notes" / "evidence" / "broker-acceptance.json").unlink(missing_ok=True)
    try:
        result = run([sys.executable, *suite], env=env, timeout=ACCEPTANCE_MINUTES * 60)
    except subprocess.TimeoutExpired as stopped:
        printed = "\n".join(
            tail(output if isinstance(output, str) else (output or b"").decode(errors="replace"), 15)
            for output in (stopped.stdout, stopped.stderr)
        ).strip()
        raise AssertionError(
            f"the acceptance suite did not finish in {ACCEPTANCE_MINUTES} minutes\n{printed}\nFIX: {rerun} and see "
            "where it stops"
        )
    passed = sum(line.startswith("PASS ") for line in result.stdout.splitlines())
    failed = [line for line in result.stdout.splitlines() if line.startswith("FAIL ")]
    if result.returncode or failed:
        details = []
        evidence = ROOT / "notes" / "evidence" / "broker-acceptance.json"
        if evidence.is_file():
            for item in json.loads(evidence.read_text()).get("checks", []):
                if not item.get("passed"):
                    details.append(f"{item['id']}: {json.dumps(item.get('detail'), default=str)[:600]}")
        raise AssertionError(
            "\n".join(failed + details) + "\n" + tail(result.stderr, 15) + f"\nFIX: {rerun} and read its output"
        )
    return f"{passed} passed"
