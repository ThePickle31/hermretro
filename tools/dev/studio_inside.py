"""What the sandbox runs inside Hermes's own Python, where the backend imports:

    hermes --run-module cProfile -o /dev/null tools/dev/studio_inside.py --finish-profile | --rebind-studio

The home is the `HERMES_HOME` it is started with: it never chooses a sandbox.
"""

from __future__ import annotations

import json
import os
import sys
from pathlib import Path

import local_hermes as hermes

TOP = Path(__file__).resolve().parents[2]


def rebind_studio(profile: Path) -> None:
    """The plugin owns its studio by the profile folder's device and inode, and trusts its last tool check by the tools'
    stamps; unpacking a snapshot makes new ones, so without this the page refuses the studio or repairs a toolchain it
    already checked."""
    from backend.setup.profile import studio_settings
    from backend.toolchain import first_run_store as store
    from backend.system import paths

    if not profile.is_dir():
        return
    incarnation = store.incarnation(profile)
    marker = profile / studio_settings.MARKER
    if marker.is_file():
        data = json.loads(marker.read_text(encoding="utf-8"))
        if "incarnation" in data:
            paths.write_json_atomic(marker, {**data, "incarnation": incarnation}, indent=None)
    record = store.read()
    if record:
        record.update(profile=incarnation, deletion=store.deletion_stamp(Path(record["deletion_path"])))
        tools = store.tool_identity()
        if (
            record["verified"] is not None
            and not paths.setup_root().is_symlink()
            and unpacked(record["verified"], tools)
        ):
            record["verified"] = tools
        store.save(record)


def unpacked(checked: dict, now: dict) -> bool:
    """A toolchain linked to the real home's is never re-stamped: its files did not move, so a change there must still
    show as one."""
    return (
        checked.get("root") == now["root"]
        and checked.get("engine") == now["engine"]
        and len(checked.get("artifacts") or []) == len(now["artifacts"])
        and all(
            (old is None) == (new is None) and (old is None or old[3] == new[3])
            for old, new in zip(checked["artifacts"], now["artifacts"], strict=True)
        )
    )


if __name__ == "__main__":
    sys.path.insert(0, str(TOP))
    home = Path(os.environ["HERMES_HOME"])
    profile = home / "profiles" / hermes.STUDIO
    if sys.argv[1:] == ["--finish-profile"]:
        from backend.setup.profile import studio_profile

        studio_profile.finish(home, target=profile, enabled=[], create=True)
    elif sys.argv[1:] == ["--rebind-studio"]:
        rebind_studio(profile)
    else:
        raise SystemExit("Run python tools/dev studio up to create the sandbox.")
