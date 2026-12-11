"""Two power-ons of a ROM in PyBoy with its battery save kept beside it, as a cartridge keeps it between plays.

Usage: python pyboy-save-sessions.py <rom> <folder> <progress address> <loaded address> [button ...]
The ROM must already be in <folder>, which holds nothing else of the user's. The first power-on presses each button
once and saves the cartridge's RAM on the way out; the second only boots. Prints, as one JSON line, what the game's
`loaded` and the three bytes of `progress` hold at the end of each.
"""

import json
import sys
from pathlib import Path

from pyboy import PyBoy


def power_on(rom: Path, progress: int, loaded: int, presses: list[str], keep: bool) -> dict:
    pyboy = PyBoy(str(rom), window="null", sound_emulated=False)
    pyboy.tick(120, False)
    for button in presses:
        pyboy.button_press(button)
        pyboy.tick(3, False)
        pyboy.button_release(button)
        pyboy.tick(3, False)
    state = {"loaded": pyboy.memory[loaded], "progress": [pyboy.memory[progress + i] for i in range(3)]}
    pyboy.stop(save=keep)
    return state


def main() -> None:
    rom, folder = Path(sys.argv[1]), Path(sys.argv[2])
    if rom.parent.resolve() != folder.resolve():
        raise SystemExit("the ROM must be in the folder")
    progress, loaded = int(sys.argv[3], 16), int(sys.argv[4], 16)
    first = power_on(rom, progress, loaded, sys.argv[5:], keep=True)
    second = power_on(rom, progress, loaded, [], keep=False)
    print(json.dumps([first, second]))


if __name__ == "__main__":
    main()
