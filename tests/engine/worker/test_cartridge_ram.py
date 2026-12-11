from __future__ import annotations

import importlib.util
import tempfile
import unittest
from pathlib import Path

WORKER_PATH = Path(__file__).resolve().parents[3] / "engine" / "scripts" / "emulator_worker.py"
spec = importlib.util.spec_from_file_location("emulator_worker_cartridge_ram", WORKER_PATH)
worker_module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(worker_module)


class StandInCartridge:
    """The CPU's view of cartridge RAM as PyBoy gives it: the bank's bytes when enabled, 0xFF in each when not."""

    def __init__(self, ram: bytes, *, enabled: bool) -> None:
        self.ram = ram
        self.enabled = enabled
        self.memory = self

    def __getitem__(self, key):
        if isinstance(key, slice):
            return [self[address] for address in range(key.start, key.stop)]
        return self.ram[key - 0xA000] if self.enabled else 0xFF


def rom(ram_size_code: int) -> bytes:
    header = bytearray(0x150)
    header[0x147] = 0x1B if ram_size_code else 0x19
    header[0x149] = ram_size_code
    return bytes(header)


class CartridgeRamTests(unittest.TestCase):
    def setUp(self) -> None:
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.folder = folder.name

    def inspect(self, ram_size_code: int, cartridge: StandInCartridge, **params) -> dict:
        worker = worker_module.EmulatorWorker(Path(self.folder))
        worker.emulator = cartridge
        worker.cgb = True
        worker.rom_bytes = rom(ram_size_code)
        return worker.inspect_memory({"view": "memory", "region": "sram", "offset": 0x10, "length": 1, **params})

    def test_a_read_that_asks_is_told_the_cartridge_ram_by_the_header_and_whether_it_is_enabled(self):
        saved = bytes(0x10) + b"\x5a" + bytes(0x1FEF)
        enabled = self.inspect(2, StandInCartridge(saved, enabled=True), cartridgeRam=True)
        self.assertEqual((enabled["hex"], enabled["cartridgeRam"]), ("5a", {"kib": 8, "enabled": True}))
        disabled = self.inspect(4, StandInCartridge(saved, enabled=False), cartridgeRam=True)
        self.assertEqual((disabled["hex"], disabled["cartridgeRam"]), ("ff", {"kib": 128, "enabled": False}))
        none = self.inspect(0, StandInCartridge(saved, enabled=True), cartridgeRam=True)
        self.assertEqual(none["cartridgeRam"], {"kib": 0, "enabled": False})
        self.assertNotIn("cartridgeRam", self.inspect(2, StandInCartridge(saved, enabled=True)))

    def test_only_an_sram_read_asks_and_only_with_true(self):
        cartridge = StandInCartridge(bytes(0x2000), enabled=True)
        for params in ({"cartridgeRam": 1}, {"cartridgeRam": True, "region": "wram"}):
            with self.assertRaisesRegex(ValueError, "cartridgeRam is true, with the sram region"):
                self.inspect(2, cartridge, **params)


if __name__ == "__main__":
    unittest.main()
