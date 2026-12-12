# Which cartridge the player uses

C games always play `build/game.gbc`. Installed games also play a cartridge directly.
For authored GB Studio games read the build's `player` and `nextStep`. If automatic preparation
is off and the player needs an export, use `chromatic_web_preview`. Report `player.ready:false`
and its cause. Never claim a player holds a new build before it does.

Use the current native build for `finishRun`, replay bindings and report evidence. Compare the web and
native cartridge hashes. When batteryless saves or a different web build makes the hashes differ, check
both versions. The web-only recording cannot satisfy the native report.

- Playtest the ROM the user will play when you test right before presenting, and pass its path to
  `chromatic_emulator_run`. Which file that is:
  - A game installed from a link with its source: its own `build/game.gbc` or `build/game.gb`, the newer one when
    both exist.
  - A game installed from a link without its source, or the copy of one kept through an update: the cartridge its
    install checked (its `build/game.gbc` or `build/game.gb`); the emulator refuses another path for it.
  - An authored GB Studio game when the build's result says `player.mode: "direct"`: the `outputPath` returned by that
    build. Desktop plays this exact cartridge with GB Studio's stock browser runtime.
  - An authored GB Studio game using the web export: once the export is ready, use `build/web/<rom>`, where `rom` comes
    from `build/web/gbstudio.json`. The export plays the current cartridge unless the project uses batteryless
    saves, in which case GB Studio compiles the web cartridge without them.
- The player saves the user's screenshots and recordings under `<project>/captures/`. **Ask Hermes** and
  marked annotations put a message with `Screenshot: <path>` into this game's chat: open that file.
- Each chat has its own engine worker for one project. After a long idle period it is shut down; the next
  call restores the selection, and its `notice` says the emulator, preview and held buttons were reset.
- An emulator lease left on a game by a worker that was killed (a Hermes restart, a crash) is cleared by
  hermretro itself once it proves the owning process is gone: `chromatic_emulator_run` then just works, and
  its `notice` names the lease it cleared. If `chromatic_emulator_run` is still refused with "Recording access
  is live or unresolved", the lease may still be held by another chat's emulator on this game, or another app
  using the same project. Tell the user which game it is and that its emulator is open elsewhere. Do not
  delete the lease, kill a process or ask the user to restart Hermes.
- Links into `../<skill>/` are sibling hermretro skills: open them with
  `skill_view("hermretro:<skill>", file_path="references/<file>")`.
