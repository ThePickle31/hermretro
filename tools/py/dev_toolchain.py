"""One toolchain folder for every checkout and worktree on this machine: neither the installed hermretro's own
`.cache`, which its page installs, nor under /tmp, which a restart empties."""

from __future__ import annotations

import os
from pathlib import Path

DEPS_ROOT = Path(os.environ.get("XDG_CACHE_HOME") or Path.home() / ".cache") / "hermretro-dev" / "deps"
