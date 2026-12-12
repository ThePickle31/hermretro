"""A short-lived review can span isolated chat turns. Only one process may consume it."""

from __future__ import annotations

import hashlib
import json
import secrets
import time
from dataclasses import asdict, dataclass

from ...catalog import release
from ...system import paths
from ..jobs import JobError

LIFETIME = 900
MAX_REVIEWS = 128


def digest(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True, ensure_ascii=True).encode()).hexdigest()


@dataclass(frozen=True)
class Review:
    scope: tuple
    options: dict
    summary: dict
    fingerprint: str
    expires: float

    def verify(self, value):
        if self.expires < time.time() or self.fingerprint != digest(value):
            raise JobError("REVIEW_CHANGED", "The game, account or destination changed. Review again.")


def _folder():
    folder = paths.library_dir() / release.SHARE_REVIEWS
    folder.mkdir(mode=0o700, parents=True, exist_ok=True)
    if folder.is_symlink():
        raise OSError("The share review folder must be a local directory.")
    return folder


def prune_expired():
    """Startup leaves an absent folder alone. Expiry is also checked when a review is used."""
    folder = paths.library_dir() / release.SHARE_REVIEWS
    try:
        if folder.is_dir() and not folder.is_symlink():
            _prune(folder, time.time(), MAX_REVIEWS)
    except OSError:
        pass  # A busy or unavailable library must not prevent startup.


def _prune(folder, now, keep):
    current = []
    for path in folder.glob("*.json"):
        try:
            created = path.lstat().st_mtime
        except FileNotFoundError:
            continue
        if created + LIFETIME < now:
            path.unlink(missing_ok=True)
        else:
            current.append((created, path))
    for _, path in sorted(current, reverse=True)[keep:]:
        path.unlink(missing_ok=True)


def issue(scope, options, summary, value):
    key = secrets.token_urlsafe(24)
    folder = _folder()
    now = time.time()
    _prune(folder, now, MAX_REVIEWS - 1)
    review = Review(scope, dict(options), summary, digest(value), now + LIFETIME)
    paths.write_json_atomic(folder / (digest(key) + ".json"), asdict(review))
    return key


def get(key, scope, *, consume=False):
    refused = JobError("REVIEW_REQUIRED", "Review the files and destination again.")
    if not isinstance(key, str) or len(key) != 32:
        raise refused
    path = _folder() / (digest(key) + ".json")
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        review = Review(**{**data, "scope": tuple(data["scope"])})
        if review.scope != scope or review.expires < time.time():
            raise refused
        # Two readers may see the same bytes. Only the process winning unlink can proceed.
        if consume:
            path.unlink()
    except (FileNotFoundError, KeyError, TypeError, ValueError) as error:
        raise refused from error
    return review
