"""Rebind a studio profile restored or copied to the same path, on the user's explicit choice.

The record is written first and the marker second, so every state between them reads as a conflict.
"""

from __future__ import annotations

from ..system import file_identity, paths
from . import first_run_profile, first_run_store as store, profile_publication as publication, studio_profile


def proof(record, profile) -> str | None:
    """The fingerprint the page shows for an adoptable conflict, or None."""
    marker = profile.get("marker")
    if not record or not marker:
        return None
    incarnation = marker["incarnation"]
    folder = profile["profile"]
    if file_identity.same(record["profile"], folder):
        proven = file_identity.same(incarnation, record.get("adopted_from"))
    elif file_identity.same(incarnation, folder):
        proven = profile["state"] == "owned" and record["completed"] and marker["setup_session"] == record["session"]
    else:
        proven = file_identity.same(incarnation, record["profile"])
    if not proven:
        return None
    return store.fingerprint([incarnation, marker["setup_session"], record["session"], record["profile"]])


def adopt(target, profiles, profile, record, params) -> None:
    shown = params.get("adoptable")
    if params.get("snapshot") != profile["snapshot"] or shown is None or shown != proof(record, profile):
        raise store.FirstRunError("SETUP_CHANGED", "The studio profile changed.")
    incarnation = profile["marker"]["incarnation"]
    if not file_identity.same(record["profile"], profile["profile"]):
        if not file_identity.same(incarnation, profile["profile"]):
            record["adopted_from"] = incarnation
        record.update(profile=profile["profile"], deletion=profile["deletion"])
        store.save(record)
    if not file_identity.same(incarnation, profile["profile"]):
        _write_incarnation(target, profiles, profile["profile"])


def _write_incarnation(target, profiles, incarnation) -> None:
    expected = publication.profile_entry(target, profiles)
    if expected is None or not file_identity.same(file_identity.inode(expected), incarnation):
        raise store.FirstRunError("SETUP_CHANGED", "The studio profile changed.")
    with publication.open_profile(target, profiles, expected):
        marker = first_run_profile.marker_at(target)
        publication.require_entry(target, profiles, expected)
        paths.write_json_atomic(target / studio_profile.MARKER, {**marker, "incarnation": incarnation}, indent=None)
