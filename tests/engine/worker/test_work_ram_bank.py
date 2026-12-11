from __future__ import annotations

import importlib.util
import tempfile
import unittest
from pathlib import Path

WORKER_PATH = Path(__file__).resolve().parents[3] / "engine" / "scripts" / "emulator_worker.py"
spec = importlib.util.spec_from_file_location("emulator_worker_work_ram_bank", WORKER_PATH)
worker_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(worker_module)


class StandInMemory:
    """The CPU's view of memory as PyBoy gives it, holding `svbk` at 0xFF70."""

    def __init__(self, svbk: int) -> None:
        self.memory = self
        self.svbk = svbk

    def __getitem__(self, address):
        return self.svbk if address == 0xFF70 else 0x5A


class WorkRamBankTests(unittest.TestCase):
    def setUp(self) -> None:
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.folder = folder.name

    def inspect(self, svbk: int, *, cgb: bool = True, **params) -> dict:
        worker = worker_module.EmulatorWorker(Path(self.folder))
        worker.emulator = StandInMemory(svbk)
        worker.cgb = cgb
        return worker.inspect_memory({"view": "memory", "region": "wram", "offset": 0x1010, "length": 1, **params})

    def test_a_read_that_asks_is_told_the_bank_the_window_at_0xd000_shows(self):
        for svbk, bank in ((0, 1), (1, 1), (2, 2), (0xFF, 7)):
            self.assertEqual(self.inspect(svbk, workRamBank=True)["workRamBank"], bank, svbk)
        self.assertEqual(self.inspect(2, cgb=False, workRamBank=True)["workRamBank"], 1)
        self.assertNotIn("workRamBank", self.inspect(2))

    def test_only_a_wram_read_asks_and_only_with_true(self):
        for params in ({"workRamBank": 1}, {"workRamBank": True, "region": "sram"}):
            with self.assertRaisesRegex(ValueError, "workRamBank is true, with the wram region"):
                self.inspect(2, **params)


if __name__ == "__main__":
    unittest.main()
