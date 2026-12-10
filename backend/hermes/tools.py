"""The engine's tools, each handled by sending the call to the broker. Their step words live on the page."""

from __future__ import annotations

from . import contracts, host, picture_source
from .declare import Tool


def _handler(ctx, tool: dict):
    handler = host.make_tool_handler(ctx, tool)
    return picture_source.bringing_in(handler) if tool["name"] == picture_source.TOOL else handler


def TOOLS() -> list[Tool]:  # the name every feature's tools.py uses
    return [
        Tool(contracts.hermes_schema(tool), make=lambda ctx, tool=tool: _handler(ctx, tool))
        for tool in contracts.agent_tools()
    ]
