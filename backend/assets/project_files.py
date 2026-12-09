from __future__ import annotations

from collections.abc import Iterable, Iterator
from pathlib import Path

from .versions import ASSET_SUFFIXES, _same_folder

ASSET_FOLDERS = (("sprites", "sprite"), ("backgrounds", "background"), ("ui", "ui"), ("fonts", "ui"))


def _walk_sorted(base: Path) -> Iterator[Path]:
    """Do not walk links below base."""
    try:
        pending = [iter(sorted(base.iterdir()))]
    except OSError:
        return
    while pending:
        entry = next(pending[-1], None)
        if entry is None:
            pending.pop()
            continue
        yield entry
        if not entry.is_symlink() and entry.is_dir():
            try:
                pending.append(iter(sorted(entry.iterdir())))
            except OSError:
                continue


def project_images(root: Path, kinds: Iterable[str] | None = None) -> Iterator[tuple[Path, Path, str]]:
    wanted = None if kinds is None else set(kinds)
    # Images resolve to canonical paths, so the containment check needs the canonical root too: a relative root
    # or one through a link would otherwise reject every image. Traversal keeps the root as given.
    try:
        real_root = root.resolve(strict=True)
    except (OSError, RuntimeError):
        return
    for folder, kind in ASSET_FOLDERS:
        if wanted is not None and kind not in wanted:
            continue
        base = root / "assets" / folder
        if not base.is_dir():
            continue
        for image in _walk_sorted(base):
            if image.suffix.lower() not in ASSET_SUFFIXES or not image.is_file():
                continue
            try:
                real = image.resolve(strict=True)
            except (OSError, RuntimeError):
                continue
            if not real.is_relative_to(real_root) and not any(
                _same_folder(real_root, parent) for parent in real.parents
            ):
                continue
            yield image, real, kind
