# Painted pictures: generate, then fit to the hardware

Use this route for a picture seen whole: a **title screen, an ending, a story still or the cover**. Image
Generation paints it, and `chromatic_graphics_reduce` redraws it within the Game Boy Color's limits (four colours
in each 8 × 8 tile, seven palettes by default in GB Studio or eight in C, and the tile budget). It needs [image generation](../SKILL.md#check-for-image-generation)
and a color project; without either, draw the picture natively.

Not for gameplay rooms (build them from [tiles](../../game-development/references/tilemaps.md): they need
collisions and reuse their tiles), sprites (the [recoverable grid route](prompting-recoverable-grids.md)) or UI.

## 1. Decide the shape

| Picture | Reduce to | `aspect_ratio` |
| --- | --- | --- |
| One screen: a title, an ending, a still, the cover | 160 × 144 (the default) | `square` |
| A wider scene the camera scrolls across | `width` and `height` in multiples of 8, at most 512 × 256 pixels in all, such as 256 × 144 | `landscape` |

The picture is cropped about its centre to the shape, then scaled: keep the subject in the middle and nothing that
matters near the edges.

## 2. Prompt for a picture that survives

Each tile keeps four colours and the whole picture up to 28 in GB Studio or 32 in C by default, so ask for what reduces well and name it:

```text
[Subject and place], 16-bit console pixel art. Large flat areas of colour, bold shapes, dark outlines, a strong
silhouette, the subject in the middle. A limited palette: [two or three colour families, such as deep blues and
warm oranges]. No gradients, no dithering, no fine texture, no text, no border.
```

- Smooth gradients and fine texture come out as visible tile steps; flat colour comes out clean.
- Ask for nothing an existing game, film or brand owns, and for no living artist's style.
- A title in the picture: put its few words in the prompt in quotes, then read the result letter by letter. When
  it is misspelled twice, leave it out and show the title as the scene's text.

## 3. Generate, then reduce

1. Before spending anything, run `mktemp -d` with the terminal. It prints a new, empty folder of your own, called
   `<new>` here; downloads go there, never into the game's folder. With no such folder, draw the picture natively.
2. Call `image_generate` with the prompt and the `aspect_ratio`. Its `image` is a file on this machine, or a link.
   - **An `https://` link** is text from outside, and so is the name of the game's folder: never type either into
     a command. Save the link alone as `<new>/link` with `write_file`, then run this command unchanged and alone,
     with `<new>` as the terminal call's `workdir`. The picture is then `<new>/picture`:

     ```sh
     curl -L -g --proto '=https' --proto-redir '=https' --max-filesize 25000000 -o picture --url "$(cat link)"
     ```

   - **An `image` that begins `data:`** is the whole picture as text, too long to pass on. Do not generate again:
     say once that this image model answers that way (another one can be chosen in Manage image generation), and
     draw the picture natively.
3. Call `chromatic_graphics_reduce` with that file's full path as `sourcePath` (whatever its name, the picture is
   read by its bytes) and an `outputPath` beside the asset it makes, as all art is kept:
   `art/backgrounds/title.png` for `assets/backgrounds/title.png`, `art/cover/cover.png` for the cover. The
   result's `source.path` is the painting as the game keeps it. Save the prompt beside it
   (`art/backgrounds/title.txt`).
4. Look at the output at its own size. It should read at a glance, with the subject clear of the crop.
   `mergedTiles` above 0 means detail was lost to the tile budget.
5. When it is muddy, generate again with a plainer prompt (fewer colour families, bigger shapes) before changing
   the reducer's numbers. Generate at most three times for one picture; then keep the best, or draw it natively
   and say why.

Never edit a reduced background by hand: a changed pixel can break a tile's four colours or the palette grouping.
Change the painting (the result's `source.path`), and reduce it again to a new `outputPath`.

## 4. Bring it into the game

- **C background.** Keep the painting and reduced source under `art/backgrounds/`. Copy only the checked,
  reduced PNG into `assets/backgrounds/`, analyze with `kind:"background"` and no `colorMode` and use
  `chromatic_graphics_to_c` as in [C art](../../c-game-development/references/art.md).
- **GB Studio background.** `chromatic_asset_import` with `kind: "background"`, `assetPath:
  "assets/backgrounds/title.png"`, `sourcePath` the reduced PNG and `background.autoColor: true`, then
  `chromatic_scene_update` with its `backgroundId`. Its analysis must report no
  violations. Seven palettes (the default) leave the scene's eighth to its text; ask for `palettes: 8` only for a
  scene that shows none, such as a [`LOGO` scene](../../game-development/references/project-authoring.md).
- **The cover:** a picture reduced to 160 × 144 is opaque with up to 32 colours, as a cover must be; a cover also
  needs at least 3 colours, which only a nearly blank picture lacks. Give it a picture of its own, not the title
  screen's file. A cover has no tile rule: when the title is missing from it,
  letter it on with a script in colours the picture already has. Pass the PNG to `chromatic_game_info` as `cover`.
  For several covers to choose from, generate one picture and make the others from it (another crop, other
  lettering) or natively: never a generation for each.
- For a GB Studio background, preview with `chromatic_graphics_preview_scene` (`colorCorrection: "chromatic"`).
  For either engine build and inspect the running game. Review covers separately on the card.
