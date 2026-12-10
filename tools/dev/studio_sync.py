from __future__ import annotations

import hashlib
import subprocess
from pathlib import Path

TOP = Path(__file__).resolve().parents[2]
DEV = "dev"
# What the sandbox's gateway runs: a change means a restart. Page changes need none: the page reloads.
BACKEND = ("__init__.py", "plugin.yaml", "backend", "engine/contract")
# What replays every state, whatever its own file says (studio_states.stamp adds that): a change means each state is
# made again when it is next asked for. The backend and Hermes are not among them: each reads what an older version
# of itself stored, as it does for a user who updates. The engine is, by the manifest that names it: a snapshot holds
# the game tools' check for one engine, and after another the page opens on Setup, whose repair cannot run on the
# sandbox's linked toolchain.
SEED_INPUTS = (
    "engine/contract/manifest.json",
    "tools/dev/studio.py",
    "tools/dev/studio_inside.py",
    "tools/dev/studio_states.py",
    "tools/dev/state_files.py",
    "tools/dev/script_model.py",
    "tools/dev/studio_ui.py",
    "tools/dev/studio_browser.mjs",
)


def git(*args: str, cwd: Path = TOP) -> subprocess.CompletedProcess:
    return subprocess.run(["git", *args], cwd=cwd, capture_output=True, text=True, timeout=120, check=False)


def sync_checkout(top: Path = TOP) -> bool:
    if git("fetch", "--quiet", "origin", DEV, cwd=top).returncode:
        print("could not reach origin to check dev; the sandbox runs this checkout as it is")
        return False
    behind = int(git("rev-list", "--count", f"HEAD..origin/{DEV}", cwd=top).stdout.strip() or 0)
    if not behind:
        return False
    branch = git("rev-parse", "--abbrev-ref", "HEAD", cwd=top).stdout.strip()
    if branch != DEV:
        print(f"{branch} is {behind} commits behind dev; the sandbox runs it as it is\nFIX: git rebase origin/{DEV}")
        return False
    if git("status", "--porcelain", "--untracked-files=no", cwd=top).stdout.strip():
        print(f"dev is {behind} commits behind origin/dev and has local changes, so it was not updated")
        return False
    merged = git("merge", "--ff-only", "--quiet", f"origin/{DEV}", cwd=top)
    if merged.returncode:
        print(f"dev could not be fast-forwarded to origin/dev: {merged.stderr.strip()}")
        return False
    print(f"this checkout is now at origin/dev ({git('rev-parse', '--short', 'HEAD', cwd=top).stdout.strip()})")
    return True


def stamp(paths: tuple[str, ...], desktop: Path | None = None) -> str:
    """The files under ``paths``, and with ``desktop`` the commit of the Hermes it belongs to."""
    digest = hashlib.sha256(git("rev-parse", "HEAD", cwd=desktop.parents[1]).stdout.encode() if desktop else b"")
    for part in paths:
        root = TOP / part
        for file in sorted([root] if root.is_file() else (item for item in root.rglob("*") if item.is_file())):
            if "__pycache__" not in file.parts:
                digest.update(str(file.relative_to(TOP)).encode() + b"\0" + file.read_bytes())
    return digest.hexdigest()
