"""Rebind a studio profile restored or copied to the same path, on the user's explicit choice.

The record is written first and the marker second, so every state between them reads as a conflict, and stays
adoptable when the folder is replaced again in between.
"""

from __future__ import annotations

import json
import os
import secrets
from contextlib import ExitStack, suppress

from ..system import file_identity
from . import first_run_profile, first_run_store as store, profile_publication as publication, studio_settings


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
        proven = file_identity.same(incarnation, record["profile"]) or _replaced_again(record, marker)
    if not proven:
        return None
    return store.fingerprint([incarnation, marker["setup_session"], record["session"], record["profile"]])


def _replaced_again(record, marker) -> bool:
    """Whether the marker is the one an adoption of this record began from, in a folder replaced once more since,
    with the session setup takes from it afterwards (``studio_profile._finish_locked``)."""
    began, incarnation = record.get("adopted_from"), marker["incarnation"]
    return (
        file_identity.is_inode(began)
        and file_identity.is_inode(incarnation)
        and file_identity.same(incarnation, began)
        and (record["provider_decision"] == "legacy" or marker["setup_session"] == record["session"])
    )


def adopt(target, profiles, profile, record, params) -> None:
    shown = params.get("adoptable")
    if (
        params.get("snapshot") != profile["snapshot"]
        or params.get("session") != (record or {}).get("session")
        or shown is None
        or shown != proof(record, profile)
    ):
        raise _changed()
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
    if expected is None or file_identity.inode(expected) != incarnation:
        raise _changed()
    try:
        with publication.open_profile(target, profiles, expected) as directory, ExitStack() as opened:
            folder = first_run_profile.marker_folder(opened, directory)
            marker = first_run_profile.marker_in(opened, folder)
            _replace(
                folder,
                {**marker, "incarnation": incarnation},
                lambda: publication.require_entry(target, profiles, expected),
            )
    except FileExistsError:
        raise _changed() from None


def _replace(folder, marker, check) -> None:
    """Replace the marker inside its pinned folder, after ``check`` confirms the profile is still the one pinned."""
    temporary = f".{studio_settings.MARKER.name}.{secrets.token_hex(16)}.tmp"
    handle = os.open(temporary, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o644, dir_fd=folder)
    try:
        with os.fdopen(handle, "w", encoding="utf-8") as writer:
            writer.write(json.dumps(marker) + "\n")
        check()
        os.replace(temporary, studio_settings.MARKER.name, src_dir_fd=folder, dst_dir_fd=folder)
    finally:
        with suppress(FileNotFoundError):
            os.unlink(temporary, dir_fd=folder)


def _changed() -> store.FirstRunError:
    return store.FirstRunError("SETUP_CHANGED", "The studio profile changed.")
