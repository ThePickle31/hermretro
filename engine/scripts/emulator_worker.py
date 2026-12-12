#!/usr/bin/env python3
"""Drive an independently installed PyBoy emulator over newline-delimited JSON.

Thin launcher and re-export shim for ``engine/scripts/emulator_worker/`` so both
``python -I scripts/emulator_worker.py`` and direct ``spec_from_file_location`` test imports work.
"""

from __future__ import annotations

import sys
from pathlib import Path

_SCRIPT_DIR = str(Path(__file__).resolve().parent)
if _SCRIPT_DIR not in sys.path:
    sys.path.insert(0, _SCRIPT_DIR)

from emulator_worker.protocol import *  # noqa: F403
from emulator_worker.recording import *  # noqa: F403
from emulator_worker.watch import *  # noqa: F403
from emulator_worker.worker import EmulatorWorker, main, respond  # noqa: F401

if __name__ == "__main__":
    raise SystemExit(main())
