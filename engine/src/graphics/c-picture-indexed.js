import { deflateSync } from "node:zlib";
import CrcCalculator from "pngjs/lib/crc.js";
import { PNG_SIGNATURE } from "../shared/bytes.js";
import { converterChannel } from "./c-limits.js";
import { readPixel } from "./graphics.js";

const ENTRIES = 4;
const rgbOf = (hex) => [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16));

function chunk(type, data) {
  const typed = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeInt32BE(CrcCalculator.crc32(typed));
  return Buffer.concat([length, typed, crc]);
}

/** Four entries a palette, at least one palette: a sprite's first entry is its transparency, and an entry no colour
 * takes is black. */
function paletteEntries(families, sprite) {
  return (families.length > 0 ? families : [new Map()]).flatMap((family) => {
    const entries = Array.from({ length: ENTRIES }, (_, index) => [0, 0, 0, sprite && index === 0 ? 0 : 255]);
    for (const [color, index] of family) entries[index] = [...rgbOf(color), 255];
    return entries;
  });
}

/** The picture as png2asset is to take it with -keep_palette_order: an indexed PNG holding the palettes the analysis
 * packed (`layout`), each tile's pixels in its own palette and a sprite's transparent ones at that palette's first entry. */
export function indexedForConverter(image, kind, layout) {
  const sprite = kind === "sprite";
  const entries = paletteEntries(layout.families, sprite);
  const rows = Buffer.alloc((image.width + 1) * image.height);
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      const family = Math.max(layout.tiles[(y >> 3) * (image.width >> 3) + (x >> 3)], 0);
      const pixel = readPixel(image, x, y, sprite, converterChannel);
      const index = pixel.transparent ? 0 : layout.families[family].get(pixel.quantized);
      rows[y * (image.width + 1) + 1 + x] = family * ENTRIES + index;
    }
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(image.width, 0);
  header.writeUInt32BE(image.height, 4);
  header.set([8, 3], 8);
  return Buffer.concat([
    PNG_SIGNATURE,
    chunk("IHDR", header),
    chunk("PLTE", Buffer.from(entries.flatMap(([red, green, blue]) => [red, green, blue]))),
    chunk("tRNS", Buffer.from(entries.map((entry) => entry[3]))),
    chunk("IDAT", deflateSync(rows)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}
