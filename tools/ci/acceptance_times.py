"""Where the acceptance suite spent its time, as a Markdown table for a CI run's summary page.

    python tools/ci/acceptance_times.py [evidence.json] >> "$GITHUB_STEP_SUMMARY"

A check's seconds are the time since the check before it, so work several checks share (a build two of them read)
lands on the first. Prints nothing when there is no evidence, and never fails a run.
"""

from __future__ import annotations

import json
import platform
import sys
from pathlib import Path

EVIDENCE = Path(__file__).resolve().parents[2] / "notes" / "evidence" / "broker-acceptance.json"
SLOWEST = 15


def table(checks: list[dict], system: str) -> str:
    timed = [check for check in checks if isinstance(check.get("seconds"), (int, float))]
    if not timed:
        return ""
    total = sum(check["seconds"] for check in timed)
    lines = [
        f"**Acceptance on {system}: {total:.0f} s up to the last of {len(timed)} checks.** The "
        f"{min(SLOWEST, len(timed))} longest stretches, each the time from the check before it:",
        "",
        "| Seconds | Up to check |",
        "| ---: | --- |",
    ]
    for check in sorted(timed, key=lambda each: each["seconds"], reverse=True)[:SLOWEST]:
        title = str(check.get("title", "")).replace("|", "\\|")
        lines.append(f"| {check['seconds']:.1f} | {check.get('id', '')} {title} |")
    return "\n".join(lines) + "\n"


def main(argv: list[str] | None = None) -> int:
    args = sys.argv[1:] if argv is None else argv
    evidence = Path(args[0]) if args else EVIDENCE
    try:
        checks = json.loads(evidence.read_text()).get("checks", [])
    except (OSError, ValueError, AttributeError):
        return 0
    sys.stdout.write(table(checks, f"{platform.system()} {platform.machine()}"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
