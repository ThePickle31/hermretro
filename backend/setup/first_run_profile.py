"""Publish a studio for one explicit first-run session. The staging directory is private until commit."""

from __future__ import annotations

import json
import os
import stat
from contextlib import ExitStack
from pathlib import Path

from ..hermes import api as hermes_api
from ..system import file_identity
from . import (
    first_run_store as store,
    profile_publication as publication,
    studio_profile,
    studio_settings,
)

_DIRECTORY = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW


def marker_at(target: Path) -> dict:
    """Read the marker inside this profile. Staging, symlinks or special files cannot redirect the read."""
    with ExitStack() as opened:
        directory = os.open(target, _DIRECTORY)
        opened.callback(os.close, directory)
        return marker_in(opened, marker_folder(opened, directory))


def marker_folder(opened: ExitStack, profile: int) -> int:
    """The marker's folder inside the profile open at ``profile``, reached without following a link."""
    directory = profile
    for name in studio_settings.MARKER.parts[:-1]:
        directory = os.open(name, _DIRECTORY, dir_fd=directory)
        opened.callback(os.close, directory)
    return directory


def marker_in(opened: ExitStack, folder: int) -> dict:
    fd = os.open(studio_settings.MARKER.name, os.O_RDONLY | os.O_NONBLOCK | os.O_NOFOLLOW, dir_fd=folder)
    reader = opened.enter_context(os.fdopen(fd, "rb"))
    info = os.fstat(fd)
    if not stat.S_ISREG(info.st_mode) or info.st_size > 128 * 1024:
        raise ValueError("Invalid studio marker")
    marker = json.loads(reader.read(128 * 1024 + 1))
    return marker if isinstance(marker, dict) else {}


def _bound(target, record):
    try:
        marker = marker_at(target)
    except FileNotFoundError:
        return False
    return (
        not target.is_symlink()
        and marker.get("setup_session") == record["session"]
        and file_identity.same(marker.get("incarnation"), store.incarnation(target))
        and studio_profile.is_finished(target)
    )


def _bind(record, target):
    record.update(
        profile=store.incarnation(target),
        deletion=store.deletion_stamp(Path(record["deletion_path"])),
    )
    store.save(record)


def create(home: Path, target: Path, session: str, *, run=None):
    parent = target.parent
    initial = store.required(session)
    if initial["profile_path"] != str(parent.resolve() / target.name) or initial["completed"]:
        raise store.FirstRunError("SETUP_CHANGED", "The studio changed. Read its current status.")
    target.parent.mkdir(parents=True, exist_ok=True)
    with publication.profiles_directory(target) as (target, profiles):
        publication.lock_profiles(profiles)
        deleted = publication.Tombstone(target, profiles)
        with store.locked():
            record = store.required(session)
            if record["completed"]:
                raise store.FirstRunError("SETUP_CHANGED", "Setup has already finished.")
            if _bound(target, record):
                # Recover a publication that finished before its reply or final record write.
                if deleted.identity is not None:
                    entry = publication.profile_entry(target, profiles)
                    if not deleted.matches_receipt(entry):
                        raise store.FirstRunError("SETUP_CHANGED", "The studio was deleted.")
                    deleted.clear(entry)
                _bind(record, target)
                restored = True
            else:
                _check_destination(record, target)
                restored = False
        if restored:
            hermes_api.notify_profile_created(target)
            return

        def publish(staging, destination, expected, parent, tombstone):
            with store.locked():
                current = store.required(session)
                _check_destination(current, destination)
                publication.publish(staging, destination, expected, parent, tombstone)
                _bind(current, destination)

        studio_profile._create(
            home,
            target,
            [],
            studio_profile.commands_in_profile(parent, profiles, run or studio_profile.run_hermes),
            profiles,
            deleted,
            session=session,
            publish=publish,
        )


def _check_destination(record, target):
    if not store.names(record, target) or record["completed"]:
        raise store.FirstRunError("SETUP_CHANGED", "The studio changed. Read its current status.")
