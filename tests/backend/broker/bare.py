"""A Broker with no sockets and no engine: only the coordination state its tests drive. A missing attribute fails
loudly in the test that forgot it."""

from pathlib import Path

from backend.broker.broker import Broker


def bare_broker(
    *,
    state_dir=Path("/nonexistent-hermretro-run"),
    device_dir=None,
    games=None,
    tools=(),
    read_only=(),
    pinned_hash=None,
    generation=None,
    new_engine=None,
    install_busy=None,
    writer_handoff_idle=45,
    lane_idle=300,
    broker_idle=600,
    connections=0,
    last_activity=0,
):
    broker = Broker.__new__(Broker)
    broker.state_dir = state_dir
    broker.games = games
    broker.tools = tools
    broker.read_only = read_only
    broker.pinned_hash = pinned_hash
    broker.generation = generation
    broker.events = []
    broker.trace = lambda **record: broker.events.append(record)
    broker._compose(device_dir or state_dir / "device")
    broker.lanes.writer_handoff_idle = writer_handoff_idle
    broker.controller.lane_idle = lane_idle
    broker.controller.pressure_idle = 60
    broker.controller.preview_idle = 7200
    broker.controller.broker_idle = broker_idle
    broker.lifecycle.connections = connections
    broker.lifecycle.last_activity = last_activity
    if new_engine is not None:
        broker.lanes.new_engine = new_engine
    if install_busy is not None:
        broker.installer.install_busy = install_busy
    return broker


class EngineStub:
    def __init__(self, root):
        self.root, self.calls = root, []
        self.closed = False

    def close(self, grace=None):
        self.closed = True

    def call_tool(self, tool, arguments, timeout=None):
        self.calls.append((tool, arguments))
        if tool == "session_status":
            return {"structuredContent": {"projectRoot": str(self.root), "projectPath": arguments}}
        if tool == "project_select":
            return {"structuredContent": {"projectRoot": str(self.root), "projectPath": arguments["projectPath"]}}
        return {"content": [], "structuredContent": {"success": True, "projectRoot": str(self.root)}}
