# Music and sound

`chromatic_music_compose` writes a song into the game. Song and sound files made elsewhere (`.uge`, `.mod`, `.wav`,
`.vgm`, `.vgz`) are registered with `chromatic_asset_import` ([its card](art.md)), and `chromatic_emulator_audio`
([its card](emulator.md)) reads the sound hardware of a running build to check that something plays.

## `chromatic_music_compose`

Writes a song from note lists, or one of the bundled tracks, as a hUGETracker `.uge` under `assets/music/`, and
registers it with an ID that stays the same. Songs loop. The result gives the song's `id`, its `loopSeconds`, its
compiled `romBytes` and a `playEvent` (`EVENT_MUSIC_PLAY`) to add to a script.

- **Inputs:** `assetPath`: a `.uge` under `assets/music/` (for a bundled track, defaults to
  `assets/music/<track>.uge`). `name`. Either `bundled` (`bright-start`, `meadow-walk`, `cave-echo`, `victory-lap`)
  alone, or `sections` (up to 16, each a `name` and rows for `pulse1`, `pulse2`, `wave` and `noise`) with `order`
  (section names, repeats allowed), `ticksPerRow` (frames per row; 7 by default) and `instruments` per channel.
  `overwrite: true` replaces the song already at `assetPath`, keeping its ID and every event that plays it.
- **Use it:** add the result's `playEvent` to a script (a scene's start script; leave its `id` out, the engine gives the event its own) through
  `chromatic_script_edit`, build, then step the emulator past that point and call `chromatic_emulator_audio`.
- **Refusals:** `INVALID_SONG`: a note is out of its channel's range, the rows cannot be read, `bundled` was mixed
  with `sections`, `order` or `instruments`, or the song does not fit one 16 KiB ROM bank (repeat sections through
  `order` instead of writing new ones); the message says which. `ASSET_ALREADY_EXISTS`: a file is at `assetPath`;
  pass `overwrite: true` to replace it, or choose a new path. `INVALID_ASSET_PATH`: not a `.uge` under
  `assets/music/`.
- **Example:** `chromatic_music_compose {"assetPath": "assets/music/village.uge", "name": "Village", "ticksPerRow": 8, "sections": [{"name": "A", "pulse1": "B4:4 D5:4 G5:6 F#5:2", "wave": "G2:6 G2:2 D3:8", "noise": "kick:4 hat:2 hat:2 snare:4 hat:4"}, {"name": "B", "pulse1": "E5:4 G5:4 C6:8", "wave": "C3:8 G2:8"}], "order": ["A", "A", "B", "A"]}`
- **More:** [write a song from notes](../music-and-sound.md#write-a-song-from-notes),
  [bundled tracks](../music-and-sound.md#bundled-tracks), [play it](../music-and-sound.md#play-it),
  [check that it plays](../music-and-sound.md#check-that-it-plays).
