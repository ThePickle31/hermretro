"""The broker process (`python -m backend.broker`) and its client. Stdlib only, no Hermes imports.

Front door: the client side other features use to reach the broker.
"""

from .client import (
    BrokerNotRunning,
    BrokerRestarting,
    BrokerUnavailable,
    OtherCopyBusy,
    ensure_broker,
    game_hold,
    page_flash_request,
    request_shutdown,
    test_build,
    try_connect,
)

LOG_FILES = ("broker.stderr.log", "broker.stderr.log.1", "trace.jsonl", "trace.jsonl.1")

__all__ = [
    "BrokerNotRunning",
    "BrokerRestarting",
    "BrokerUnavailable",
    "LOG_FILES",
    "OtherCopyBusy",
    "ensure_broker",
    "game_hold",
    "page_flash_request",
    "request_shutdown",
    "test_build",
    "try_connect",
]

EVENTS: dict[str, str] = {}
