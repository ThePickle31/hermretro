"""The Benchmark page's RPCs: its saved prompts, saved lineups and remembered setup (store.py). Each answers only in the studio
profile (``NOT_STUDIO`` elsewhere: the prompts are the studio's, and its runs will be), and ``FLAG_OFF`` while the
``benchmark`` flag is off, before it opens anything. Declared with @rpc."""

from __future__ import annotations

from ..hermes import host
from ..hermes.declare import rpc
from ..system import flags
from . import store

FLAG = "benchmark"

logger = host.logger


def _handler(ctx, run):
    """``run(params)`` as an RPC handler: the studio profile and the flag first, then the store's refusals as
    ``{ok: false, code, error}``."""

    def handler(params, **_kwargs):
        if not host.serves_studio(ctx):
            return {"ok": False, "code": "NOT_STUDIO", "error": "The benchmark runs in the hermretro profile only."}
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
