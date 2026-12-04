"""The Benchmark page's RPCs: its saved prompts and remembered setup (store.py). Each answers ``FLAG_OFF`` before it
opens anything while the ``benchmark`` flag is off. Declared with @rpc."""

from __future__ import annotations

from ..hermes import host
from ..hermes.declare import rpc
from ..system import flags
from . import store

FLAG = "benchmark"

logger = host.logger


def _handler(ctx, run):
    """``run(params)`` as an RPC handler: the flag first, then the store's refusals as ``{ok: false, code, error}``."""

    def handler(params, **_kwargs):
        if FLAG not in flags.enabled(ctx.get_config):
            return {"ok": False, "code": "FLAG_OFF", "error": "The benchmark is not turned on."}
        try:
            return {"ok": True, **run(params if isinstance(params, dict) else {})}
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
    return _handler(ctx, lambda _params: store.read())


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
    return _handler(ctx, lambda params: store.save_setup(params.get("store"), params.get("prompt"), params.get("text")))
