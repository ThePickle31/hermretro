"""Front door: stdlib-only toolchain provisioning, prepared-engine copies, install recovery, and first-run storage.

Both ``backend.broker`` and ``backend.setup`` depend on this layer (never the reverse), keeping the broker
free of Hermes-side setup code and breaking the ``broker <-> setup`` cycle.
"""

from . import copy_lease, first_run_store, prepared_copies, progress, provision, recovery, seed
from .copy_lease import DESCRIPTOR_VARIABLE as COPY_LEASE_VARIABLE, hold as hold_copy
from .first_run_store import (
    FirstRunError,
    admission as first_run_admission,
    needs_repair as first_run_needs_repair,
    save as save_first_run,
)
from .prepared_copies import prune_prepared_copies, select_engine
from .progress import download_bytes, progress as install_progress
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
from .seed import seed_toolchain_cache

__all__ = [
    "COPY_LEASE_VARIABLE",
    "FirstRunError",
    "activity_mark",
    "classify",
    "copy_lease",
    "download_bytes",
    "explain",
    "first_run_admission",
    "first_run_needs_repair",
    "first_run_store",
    "foreign_lock_hint",
    "free_space",
    "hold_copy",
    "install_progress",
    "lock_path",
    "lock_started",
    "prepared_copies",
    "progress",
    "provision",
    "prune_prepared_copies",
    "read_journal",
    "recovered_install",
    "recovery",
    "save_first_run",
    "seed",
    "seed_toolchain_cache",
    "select_engine",
    "settled",
    "worker_left",
    "write_journal",
]

EVENTS: dict[str, str] = {}
