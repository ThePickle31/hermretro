"""Short-lived, single-use authorizations for exactly the reviewed operation."""

from __future__ import annotations

import hashlib
import json
import secrets
import threading
import time
from dataclasses import dataclass

from ..jobs import JobError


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
        if self.expires < time.monotonic() or self.fingerprint != digest(value):
            raise JobError("REVIEW_CHANGED", "The game, account or destination changed. Review again.")


_lock = threading.Lock()
_reviews: dict[str, Review] = {}


def issue(scope, options, summary, value):
    key = secrets.token_urlsafe(24)
    with _lock:
        if len(_reviews) >= 128:
            _reviews.pop(next(iter(_reviews)))
        _reviews[key] = Review(scope, dict(options), summary, digest(value), time.monotonic() + 900)
    return key


def get(key, scope, *, consume=False):
    with _lock:
        review = _reviews.get(key) if isinstance(key, str) else None
        if not review or review.scope != scope or review.expires < time.monotonic():
            raise JobError("REVIEW_REQUIRED", "Review the files and destination again.")
        if consume:
            del _reviews[key]
        return review
