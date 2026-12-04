"""Preparing the machine and the studio profile: the toolchain install and its progress, removing downloads,
ModRetro's CLI (the chromatic_studio_device_cli tool and its approval), the hermretro profile, and the
Setup page RPCs.

Front door: what other features may use. Standard library only (the broker imports it): rpcs.py, tools.py,
hooks.py and studio_profile.py are never imported from here.
"""

from .copy_lease import DESCRIPTOR_VARIABLE as COPY_LEASE_VARIABLE, hold as hold_copy
from .progress import download_bytes, progress as install_progress
from .prepared_copies import prune_prepared_copies, select_engine
from .first_run_store import (
    FirstRunError,
    admission as first_run_admission,
    needs_repair as first_run_needs_repair,
    save as save_first_run,
)
from .trees import folder_bytes
from .seed import seed_toolchain_cache
from .recovery import (
    activity_mark,
    classify,
    explain,
    foreign_lock_hint,
    free_space,
    lock_path,
    lock_started,
    read_journal,
    recovered as recovered_install,
    settled,
    worker_left,
    write_journal,
)

__all__ = [
    "activity_mark",
    "COPY_LEASE_VARIABLE",
    "classify",
    "FirstRunError",
    "first_run_admission",
    "first_run_needs_repair",
    "save_first_run",
    "download_bytes",
    "explain",
    "foreign_lock_hint",
    "folder_bytes",
    "free_space",
    "hold_copy",
    "install_progress",
    "lock_path",
    "lock_started",
    "prune_prepared_copies",
    "read_journal",
    "recovered_install",
    "seed_toolchain_cache",
    "select_engine",
    "settled",
    "worker_left",
    "write_journal",
]

EVENTS = {
    "setup.tools_removed": "Setup removed the downloaded tools; root=<the emptied download folder, str>",
    "setup.studio_profile_ready": "The hermretro studio profile was finished; profile=<the profile name, str>",
}
