"""Route isolated game records by the identity of the benchmark directory."""

import os
from pathlib import Path

from ..system.paths import benchmark_dir


def in_benchmark(path) -> bool:
    """Decided by the folders' identity, not by spelling, so another case on a volume that ignores it, or a link into
    the folder, is still inside."""
    try:
        home = os.stat(benchmark_dir())
    except (OSError, ValueError):
        return False
    real = Path(os.path.realpath(path))
    for folder in (real, *real.parents):
        try:
            info = os.stat(folder)
        except (OSError, ValueError):
            continue
        if (info.st_dev, info.st_ino) == (home.st_dev, home.st_ino):
            return True
    return False


def registry_dir(game, default: Path) -> Path | None:
    """Use the library outside Benchmark, per-run records for games, and no registry elsewhere inside."""
    if not in_benchmark(game):
        return default
    real = Path(os.path.realpath(game))
    try:
        batches = real.parents[2]
        run = real.name == "game" and batches.name == "batch" and os.path.samefile(batches.parent, benchmark_dir())
    except (IndexError, OSError, ValueError):
        return None
    records = real.parent / "records"
    # A link in its place would send the records somewhere else: then the game has none.
    return records if run and not records.is_symlink() else None
