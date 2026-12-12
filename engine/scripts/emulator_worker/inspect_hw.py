"""Hardware state inspection (OAM, memory regions, cartridge RAM, APU audio) for EmulatorWorker."""

from __future__ import annotations

from typing import Any

from .protocol import (
    APU_CHANNELS,
    CARTRIDGE_RAM_KIB,
    MAX_INSPECTION_BYTES,
    MAX_OAM_OBJECTS,
    MEMORY_REGIONS,
    RequestValidationError,
)

def inspect_oam(self, params: dict[str, Any]) -> dict[str, Any]:
    emulator = self.require_emulator()
    visible_only = params.get("visibleOnly", False)
    include_scanlines = params.get("includeScanlineSummary", False)
    limit = params.get("limit", MAX_OAM_OBJECTS)
    if not isinstance(visible_only, bool) or not isinstance(include_scanlines, bool):
        raise ValueError("OAM inspection flags must be boolean values")
    if isinstance(limit, bool) or not isinstance(limit, int) or not 1 <= limit <= MAX_OAM_OBJECTS:
        raise ValueError(f"OAM inspection limits must be between 1 and {MAX_OAM_OBJECTS}")

    objects: list[dict[str, Any]] = []
    visible_objects = 0
    scanline_counts = [0] * 144
    for index in range(MAX_OAM_OBJECTS):
        sprite = emulator.get_sprite(index)
        visible = bool(sprite.on_screen)
        if visible:
            visible_objects += 1

        if include_scanlines:
            start_line = max(0, sprite.y)
            stop_line = min(144, sprite.y + sprite.shape[1])
            for scanline in range(start_line, stop_line):
                scanline_counts[scanline] += 1

        if visible_only and not visible:
            continue
        objects.append(
            {
                "index": index,
                "x": sprite.x,
                "y": sprite.y,
                "tile": sprite.tile_identifier,
                "attributes": int(emulator.memory[0xFE00 + index * 4 + 3]),
                "width": sprite.shape[0],
                "height": sprite.shape[1],
                "visible": visible,
            }
        )

    matched_objects = len(objects)
    sampled_objects = objects[:limit]
    result: dict[str, Any] = {
        "view": "oam",
        "frame": self.frame,
        "totalObjects": MAX_OAM_OBJECTS,
        "visibleObjects": visible_objects,
        "matchedObjects": matched_objects,
        "returnedObjects": len(sampled_objects),
        "truncated": matched_objects > len(sampled_objects),
        "objects": sampled_objects,
    }

    if include_scanlines:
        peak_objects = max(scanline_counts, default=0)
        result["scanlineSummary"] = {
            "peakObjects": peak_objects,
            "hardwareLimit": 10,
            "overLimitScanlines": sum(count > 10 for count in scanline_counts),
            "peakScanlines": [
                index
                for index, count in enumerate(scanline_counts)
                if count == peak_objects and peak_objects > 0
            ],
        }
    return result

def inspect_memory(self, params: dict[str, Any]) -> dict[str, Any]:
    emulator = self.require_emulator()
    region = params.get("region")
    view = params.get("view")
    if region not in MEMORY_REGIONS or (view == "vram" and region != "vram"):
        raise ValueError("Memory inspection requires a named VRAM, WRAM, OAM, or HRAM region")
    cartridge_ram = params.get("cartridgeRam")
    if cartridge_ram is not None and (cartridge_ram is not True or region != "sram"):
        raise ValueError("cartridgeRam is true, with the sram region")
    work_ram_bank = params.get("workRamBank")
    if work_ram_bank is not None and (work_ram_bank is not True or region != "wram"):
        raise ValueError("workRamBank is true, with the wram region")

    offset = params.get("offset")
    length = params.get("length")
    if isinstance(offset, bool) or not isinstance(offset, int) or offset < 0:
        raise ValueError("Memory inspection offsets must be non-negative integers")
    if (
        isinstance(length, bool)
        or not isinstance(length, int)
        or not 1 <= length <= MAX_INSPECTION_BYTES
    ):
        raise ValueError(
            f"Memory inspection length must be between 1 and {MAX_INSPECTION_BYTES} bytes"
        )

    base_address, region_size = MEMORY_REGIONS[region]
    if offset + length > region_size:
        raise ValueError(f"The requested byte range exceeds the {region} region")

    bank = params.get("bank")
    if bank is not None:
        if isinstance(bank, bool) or not isinstance(bank, int) or bank < 0:
            raise ValueError("Memory bank selections must be non-negative integers")
        if region not in {"vram", "wram"}:
            raise ValueError("Only VRAM and WRAM regions support bank selection")
        maximum_bank = 1 if region == "vram" else 7
        if bank > maximum_bank:
            raise ValueError(f"The {region} bank must be between 0 and {maximum_bank}")
        if bank > 0 and not self.cgb:
            raise ValueError("Nonzero VRAM or WRAM bank selection requires Game Boy Color mode")
        if region == "wram":
            if offset + length > 0x1000:
                raise ValueError("A banked WRAM inspection must remain inside one 4 KiB bank")
            base_address = 0xC000 if bank == 0 else 0xD000

    address = base_address + offset
    if bank is None:
        values = [int(emulator.memory[address + index]) for index in range(length)]
    else:
        values = [int(emulator.memory[bank, address + index]) for index in range(length)]

    result: dict[str, Any] = {
        "view": view,
        "frame": self.frame,
        "region": region,
        "offset": offset,
        "length": length,
        "address": f"0x{address:04x}",
        "hex": bytes(values).hex(),
    }
    if bank is not None:
        result["bank"] = bank
    if cartridge_ram:
        result["cartridgeRam"] = self.cartridge_ram(emulator)
    if work_ram_bank:
        result["workRamBank"] = (int(emulator.memory[0xFF70]) & 0b111 or 1) if self.cgb else 1
    return result

def cartridge_ram(self, emulator: Any) -> dict[str, Any]:
    """The cartridge's RAM by its header, and whether the game has it enabled on this frame. PyBoy keeps the
    mapper's enable flag to itself, and RAM switched off reads 0xFF in every byte of its window: a window of
    nothing else reads as disabled, as an enabled bank holding nothing else would."""
    rom = self.rom_bytes or b""
    kib = CARTRIDGE_RAM_KIB.get(rom[0x149], 0) if len(rom) > 0x149 else 0
    window = emulator.memory[0xA000:0xC000]
    return {"kib": kib, "enabled": kib > 0 and any(value != 0xFF for value in window)}

def inspect(self, params: dict[str, Any]) -> dict[str, Any]:
    view = params.get("view")
    if view == "oam":
        return self.inspect_oam(params)
    if view in {"memory", "vram"}:
        return self.inspect_memory(params)
    raise ValueError(f"Unsupported emulator inspection view: {view!r}")

def audio(self, params: dict[str, Any]) -> dict[str, Any]:
    """Which sound channels the game is driving on the current frame, from the APU's registers, without advancing.

    The registers hold a channel's settings, not its output: a pulse or noise channel stays enabled after its
    envelope fades to zero, so an active channel may be silent. A channel goes inactive when the game cuts it,
    its length runs out or its DAC is turned off."""
    if not isinstance(params, dict) or params:
        raise RequestValidationError("Audio inspection accepts an empty object")
    emulator = self.require_emulator()
    if not self.runtime["soundEmulated"]:
        raise RuntimeError("This session replays an attempt recorded without sound emulation, so its sound "
                         "registers are not emulated; open the ROM with emulator_run to check its audio")
    registers = [int(emulator.memory[0xFF10 + offset]) for offset in range(0x17)]
    nr50, nr51, nr52 = registers[0x14:0x17]
    power = bool(nr52 & 0x80)
    channels = []
    for name, bit, envelope_register in APU_CHANNELS:
        value = registers[envelope_register]
        enabled, panned = bool(nr52 & (1 << bit)), bool(nr51 & (0x11 << bit))
        if name == "wave":
            level = ("mute", "full", "half", "quarter")[(value >> 5) & 0x03]
            dac, sound = bool(registers[0x0A] & 0x80), {"outputLevel": level}
            active = power and enabled and dac and panned and level != "mute"
        else:
            dac, sound = bool(value & 0xF8), {"startVolume": value >> 4}
            active = power and enabled and dac and panned
        channels.append({"channel": name, "active": active, "enabled": enabled, "dac": dac, "panned": panned, **sound})
    return {
        "frame": self.frame,
        "active": any(channel["active"] for channel in channels),
        "power": power,
        "masterVolume": {"left": (nr50 >> 4) & 0x07, "right": nr50 & 0x07},
        "channels": channels,
        "registers": bytes(registers).hex(),
    }
