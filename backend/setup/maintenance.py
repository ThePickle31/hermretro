"""Coordinate a background Hermes update with setup, provider imports and active engine work."""

from __future__ import annotations

import fcntl
import os
import re
from contextlib import contextmanager

from ..hermes import api
from ..system import paths
from . import first_run_store as store, studio_profile
from .broker_stop import broker_stopped


@contextmanager
def claim(*, update=False):
    directory = store.record_path().parent
    directory.mkdir(mode=0o700, parents=True, exist_ok=True)
    fd = os.open(directory / "maintenance.lock", os.O_RDWR | os.O_CREAT | os.O_NOFOLLOW, 0o600)
    try:
        try:
            fcntl.flock(fd, (fcntl.LOCK_EX if update else fcntl.LOCK_SH) | fcntl.LOCK_NB)
        except BlockingIOError:
            raise store.FirstRunError("STUDIO_BUSY", "Studio maintenance is already running.") from None
        yield
    finally:
        os.close(fd)


def update(target, profile, params):
    revision = params.get("revision")
    if not isinstance(revision, str) or not re.fullmatch(r"[A-Za-z0-9._-]{1,80}", revision):
        raise store.FirstRunError("UPDATE_UNAVAILABLE", "Check the available plugin version again.")
    installed = studio_profile.installed_in()
    if installed["linked"] or not installed["profile"]:
        return {"ok": True, "result": "linked"}
    owner = api.profile_dir(installed["profile"])
    if (owner / "plugins" / paths.PLUGIN_ID).resolve() != paths.PLUGIN_ROOT.resolve():
        raise store.FirstRunError("SETUP_CHANGED", "The installed plugin changed.")
    with store.locked():
        record = store.required(params.get("session"))
        if (
            not record["completed"]
            or record["provider_decision"] == "pending"
            or store.needs_repair(record)
            or record["profile_path"] != str(target)
            or profile["state"] != "owned"
            or profile["profile"] != record["profile"]
            or profile["snapshot"] != params.get("snapshot")
        ):
            raise store.FirstRunError("STUDIO_BUSY", "Finish the current studio operation first.")
        last = record.get("plugin_update") or {}
        if last.get("revision") == revision and last.get("result") in ("updated", "current", "review", "held"):
            return {"ok": True, "result": last["result"]}
    with broker_stopped() as refused:
        if refused:
            return {"ok": False, "code": "STUDIO_BUSY", "error": "The studio is in use."}
        # Hermes owns the on-disk update lock, pin checks, scan, capability review and activation.
        # If a gateway dies during the call, the next claim reconciles with the native updater.
        if (
            store.incarnation(target) != record["profile"]
            or store.deletion_stamp(api.profile_tombstone(target)) != record["deletion"]
            or (owner / "plugins" / paths.PLUGIN_ID).resolve() != paths.PLUGIN_ROOT.resolve()
        ):
            raise store.FirstRunError("SETUP_CHANGED", "The studio changed before the update.")
        result = api.update_studio_plugin(owner, paths.PLUGIN_ID)
        with store.locked():
            current = store.required(record["session"])
            current["plugin_update"] = {"revision": revision, "result": result}
            store.save(current)
        return {"ok": True, "result": result}
