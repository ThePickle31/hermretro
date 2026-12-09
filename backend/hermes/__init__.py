"""The Hermes layer. Importing it hands Hermes's own answer for the Hermes home to backend.system, before anything
reads a location.

Front door: ``backend.hermes.host``, ``backend.hermes.declare`` and ``backend.hermes.tool_args``.
"""

from ..system import hermes_home as _hermes_home
from . import api as _api

_hermes_home.provide(_api.default_hermes_root)

__all__: list[str] = []
