from __future__ import annotations

from .. import catalog
from ..hermes import api as hermes_api
from ..hermes import finite_chat, host
from ..hermes.declare import on_studio_start, rpc
from ..system import flags, profiles
from . import driver, removal, report, results, transcript
from ..runs import batches, store

FLAG = "benchmark"

logger = host.logger


def _handler(ctx, run):
    return _switched_handler(ctx, lambda params, _switched: run(params))


def _switched_handler(ctx, run):
    """``run`` also takes the switches the guard read, so one read of the settings decides both."""

    def handler(params, **_kwargs):
        if not host.serves_studio(ctx):
            return {"ok": False, "code": "NOT_STUDIO", "error": "The benchmark runs in the hermretro profile only."}
        switched = flags.enabled(ctx.get_config)
        if FLAG not in switched:
            return {"ok": False, "code": "FLAG_OFF", "error": "The benchmark is not turned on."}
        try:
            return {"ok": True, **run(params if isinstance(params, dict) else {}, switched)}
        except store.StoreError as error:
            return {"ok": False, "code": error.code, "error": str(error)}
        except OSError as error:
            logger.warning("benchmark store: %s", error)
            return {
                "ok": False,
                "code": "STATE_UNAVAILABLE",
                "error": "The benchmark's saved prompts could not be saved.",
            }

    return handler


@rpc("benchmark")
def rpc_benchmark(ctx):
    def read(_params: dict) -> dict:
        removal.resume(_Gateway(), _announce)  # deletions a gateway that stopped left unfinished
        return store.read()

    return _handler(ctx, read)


@rpc("benchmark_prompt_save")
def rpc_benchmark_prompt_save(ctx):
    return _handler(
        ctx,
        lambda params: store.save_prompt(params.get("store"), params.get("id"), params.get("name"), params.get("text")),
    )


@rpc("benchmark_prompt_delete")
def rpc_benchmark_prompt_delete(ctx):
    return _handler(ctx, lambda params: store.delete_prompt(params.get("store"), params.get("id")))


@rpc("benchmark_setup_save")
def rpc_benchmark_setup_save(ctx):
    return _handler(ctx, lambda params: store.save_setup(params.get("store"), params))


@rpc("benchmark_lineup_save")
def rpc_benchmark_lineup_save(ctx):
    return _handler(
        ctx,
        lambda params: store.save_lineup(
            params.get("store"), params.get("id"), params.get("name"), params.get("models")
        ),
    )


@rpc("benchmark_lineup_delete")
def rpc_benchmark_lineup_delete(ctx):
    return _handler(ctx, lambda params: store.delete_lineup(params.get("store"), params.get("id")))


class _Gateway:
    """The studio profile's gateway, as driver.py asks for it."""

    @staticmethod
    def _home():
        return hermes_api.profile_dir(profiles.STUDIO_PROFILE)

    def _call(self, function, *args, **kwargs):
        try:
            return function(self._home(), *args, **kwargs)
        except hermes_api.GatewayRefused as error:
            raise driver.GatewayRefused(str(error)) from error
        except hermes_api.GatewayError as error:
            raise driver.GatewayError(str(error)) from error

    def start(self, **launch) -> dict:
        return self._call(finite_chat.start_finite_chat, **launch)

    def reconcile(self, session: str, submission: str, text: str, may_submit) -> dict:
        return self._call(finite_chat.reconcile_finite_chat, session, submission, text, may_submit)

    def fallbacks(self) -> list[dict]:
        return hermes_api.fallback_routes(self._home())

    @staticmethod
    def provider(name: str) -> str:
        return hermes_api.provider_id(name)

    def receipt(self, session: str, admission: str) -> dict:
        return self._call(finite_chat.chat_receipt, session, admission)

    def cancel(self, session: str, admission: str) -> dict:
        return self._call(finite_chat.cancel_chat, session, admission)

    def usage(self, session: str) -> dict | None:
        return hermes_api.chat_usage(self._home(), session)

    def footprints(self, sessions: list[str]) -> dict | None:
        return hermes_api.chat_footprints(self._home(), sessions)

    def delete_chat(self, session: str) -> bool:
        try:
            hermes_api.delete_chat(self._home(), session)
        except hermes_api.ChatDeleteError as error:
            logger.warning("benchmark: Hermes did not delete a chat: %s", error)
            return False
        return True


def _announce(payload: dict) -> None:
    hermes_api.broadcast("benchmark", payload)


@on_studio_start
def resume_deletions() -> None:
    """At the studio gateway's start, flag or not."""
    removal.resume(_Gateway(), _announce)


def _unreachable(error: Exception) -> store.StoreError:
    logger.warning("benchmark: Hermes's gateway: %s", error)
    return store.StoreError("HERMES_UNREACHABLE", "Hermes could not be reached to run the benchmark.")


def _start(params: dict, kind: str) -> dict:
    store.same_store(params.get("store"))
    request, prompt = params.get("request"), params.get("prompt")
    turns = params.get("turns", driver.DEFAULT_TURNS)
    name = prompt.get("name") if isinstance(prompt, dict) else None
    if (
        not isinstance(request, str)
        or not store.ID.fullmatch(request)
        or not isinstance(prompt, dict)
        or not store.is_text(prompt.get("text"), least=1, most=store.MAX_TEXT)
        or not prompt["text"].strip()
        or not (name is None or store.is_name(name))
        or not store.is_models(params.get("models"), least=1)
        or params.get("effort") not in store.EFFORTS
        or type(turns) is not int
        or not 1 <= turns <= driver.MAX_TURNS
    ):
        raise store.StoreError("INVALID_ARGUMENTS", "That is not a batch the benchmark can run.")
    try:
        batch = driver.start(
            request,
            {"name": name, "text": prompt["text"]},
            store.pairs(params["models"]),
            params["effort"],
            turns,
            kind,
            _Gateway(),
            _announce,
            params.get("store"),
        )
    except driver.GatewayError as error:
        raise _unreachable(error) from error
    return {"batch": batch}


def _stop(params: dict) -> dict:
    store.same_store(params.get("store"))
    try:
        return {"batch": driver.stop(params.get("batch"), _Gateway())}
    except driver.GatewayError as error:
        raise _unreachable(error) from error


def _runs(params: dict) -> dict:
    """Recovery is this read's alone (the page asks it every two seconds while a batch runs): one batch's results
    never wait on another batch's turn at Hermes."""
    store.same_store(params.get("store"))
    try:
        driver.recover(_Gateway())
    except driver.GatewayError as error:  # the batch stays as it is, for the next read
        logger.warning("benchmark: recovery: %s", error)
    removal.resume(_Gateway(), _announce)  # batches deleted and not yet gone (a chat Hermes refused)
    return {"batches": batches.listing()}


def _delete(params: dict) -> dict:
    store.same_store(params.get("store"))
    gateway = _Gateway()
    deleted = removal.begin(params.get("batches"), params.get("store"), gateway)
    _announce({"batches": deleted, "deleted": True})
    removal.resume(gateway, _announce)
    return {"deleted": deleted}


def _run(params: dict) -> dict:
    store.same_store(params.get("store"))
    return {"batch": results.view(params.get("batch"), usage=_Gateway().usage)}


def _cover(params: dict) -> dict:
    store.same_store(params.get("store"))
    batch, folder = params.get("batch"), params.get("run")
    if not any(run["folder"] == folder for run in batches.record(batch)["runs"]):
        raise store.StoreError("BATCH_UNKNOWN", "That benchmark run is not here.")
    return {"cover": results.cover(batch, folder)}


def _play(params: dict) -> dict:
    store.same_store(params.get("store"))
    return results.play(params.get("batch"), params.get("run"))


def _rate(params: dict) -> dict:
    store.same_store(params.get("store"))
    return results.rate(params.get("batch"), params.get("run"), params.get("stars"))


def _timeline(params: dict) -> dict:
    store.same_store(params.get("store"))
    return report.timeline(params.get("batch"), params.get("run"))


def _transcript(params: dict) -> dict:
    store.same_store(params.get("store"))
    batch, folder = params.get("batch"), params.get("run")
    return (
        transcript.call(batch, folder, params["call"])
        if "call" in params
        else transcript.read(batch, folder, params.get("from", 0))
    )


def _keep(params: dict) -> dict:
    store.same_store(params.get("store"))
    return results.keep(params.get("batch"), params.get("run"))


def _compare(params: dict) -> dict:
    store.same_store(params.get("store"))
    return report.compare(params.get("batches"))


def _export(params: dict) -> dict:
    store.same_store(params.get("store"))
    return report.export(params.get("batch"))


@rpc("benchmark_run_start")
def rpc_benchmark_run_start(ctx):
    return _switched_handler(ctx, lambda params, switched: _start(params, catalog.started_kind(switched)))


@rpc("benchmark_run_stop")
def rpc_benchmark_run_stop(ctx):
    return _handler(ctx, _stop)


@rpc("benchmark_runs")
def rpc_benchmark_runs(ctx):
    return _handler(ctx, _runs)


@rpc("benchmark_run")
def rpc_benchmark_run(ctx):
    return _handler(ctx, _run)


@rpc("benchmark_cover")
def rpc_benchmark_cover(ctx):
    return _handler(ctx, _cover)


@rpc("benchmark_play")
def rpc_benchmark_play(ctx):
    return _handler(ctx, _play)


@rpc("benchmark_rate")
def rpc_benchmark_rate(ctx):
    return _handler(ctx, _rate)


@rpc("benchmark_timeline")
def rpc_benchmark_timeline(ctx):
    return _handler(ctx, _timeline)


@rpc("benchmark_transcript")
def rpc_benchmark_transcript(ctx):
    return _handler(ctx, _transcript)


@rpc("benchmark_export")
def rpc_benchmark_export(ctx):
    return _handler(ctx, _export)


@rpc("benchmark_compare")
def rpc_benchmark_compare(ctx):
    return _handler(ctx, _compare)


@rpc("benchmark_keep")
def rpc_benchmark_keep(ctx):
    return _handler(ctx, _keep)


@rpc("benchmark_batch_delete")
def rpc_benchmark_batch_delete(ctx):
    return _handler(ctx, _delete)
