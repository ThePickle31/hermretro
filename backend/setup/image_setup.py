"""The image generation step: the studio's one image provider and model, chosen from those Hermes offers."""

from __future__ import annotations

from ..hermes import api
from . import first_run_store as store


def _record(target, params):
    record = store.required(params.get("session"))
    if (
        record["profile_path"] != str(target)
        or target.is_symlink()
        or not store.names(record, target)
        or api.profile_is_deleted(target)
    ):
        raise store.FirstRunError("SETUP_CHANGED", "The studio changed. Read its current status.")
    return record


def _hermes(call, *args):
    try:
        return call(*args)
    except ValueError as error:
        raise store.FirstRunError("IMAGE_UNAVAILABLE", str(error)) from None
    except Exception:  # a Hermes without these providers, or one that cannot reach them
        raise store.FirstRunError("IMAGE_UNAVAILABLE", "Hermes could not read its image providers.") from None


def _own_file(target, name):
    """Hermes writes through a link, which may lead to another profile's file."""
    if (target / name).is_symlink():
        raise store.FirstRunError("IMAGE_UNAVAILABLE", f"The studio's {name} is a link to another file.")


def _decide(target, params, decision):
    with store.locked():
        record = _record(target, params)
        if decision == "skipped" and record.get("image_decision") not in ("pending", "skipped"):
            raise store.FirstRunError("SETUP_CHANGED", "Image generation is already set up.")
        record["image_decision"] = decision
        store.save(record)


def _save_key(target, params):
    name, value = params.get("name"), params.get("value")
    if name not in _hermes(api.image_key_names, target, params.get("provider")):
        raise store.FirstRunError("IMAGE_UNAVAILABLE", "This provider does not use that key.")
    if not isinstance(value, str) or not value.strip():
        raise store.FirstRunError("IMAGE_UNAVAILABLE", "Enter the key.")
    _own_file(target, ".env")
    try:
        api.set_profile_env(target, name, value.strip())
    except (OSError, ValueError):
        raise store.FirstRunError("IMAGE_UNAVAILABLE", "The key could not be saved.") from None


def handle(target, params, studio):
    """A setup still running answers the profile that runs it; a finished studio, only its own route."""
    action = params["action"]
    record = _record(target, params)
    if (record["completed"] or not record.get("image_decision")) and not studio:
        raise store.FirstRunError("STUDIO_REQUIRED", "Reconnect to the current HermRetro studio.")
    if action == "skip_image":
        _decide(target, params, "skipped")
        return {"ok": True}
    if action == "image_models":
        return {"ok": True, **_hermes(api.image_models, target, params.get("provider"))}
    if action == "image_select":
        _own_file(target, "config.yaml")
        _hermes(api.select_image, target, params.get("provider"), params.get("model"))
        _decide(target, params, "set")
        return {"ok": True}
    if action == "image_key":
        _save_key(target, params)
    return {"ok": True, **_hermes(api.image_options, target)}
