import { chromaticDisplayColor } from "./palettes.js";
const TILE_SIZE = 8;
const TILE_PIXELS = TILE_SIZE * TILE_SIZE;
const PALETTE_COLORS = 4;
const FIT_ROUNDS = 12;
const SETTLE_ROUNDS = 4;

function toLinear(channel) {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}
function toChannel(linear) {
  const value = linear <= 0.0031308 ? linear * 12.92 : 1.055 * linear ** (1 / 2.4) - 0.055;
  return Math.min(255, Math.max(0, Math.round(value * 255)));
}
function oklab(red, green, blue) {
  const l = Math.cbrt(0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue);
  const m = Math.cbrt(0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue);
  const s = Math.cbrt(0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
function linearFromOklab(lightness, a, b) {
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}
const RAW = {
  display: (red, green, blue) => [red, green, blue].map((channel) => Math.round((channel * 255) / 31)),
  guess: (red, green, blue) => [red, green, blue].map((channel) => (channel * 31) / 255),
};
// GB Studio's default colour correction reads a picture's colours as the screen shows them: each raw colour's shown
// one is (13r + 2g + b) / 2, 2(3g + b), (3r + 2g + 11b) / 2, and `guess` is that matrix inverted.
const SHOWN = {
  display: (red, green, blue) => chromaticDisplayColor(red << 3, green << 3, blue << 3),
  guess: (red, green, blue) => [
    (31 * red - 5 * green - blue) / 200,
    (3 * red + 35 * green - 13 * blue) / 200,
    (-9 * red - 5 * green + 39 * blue) / 200,
  ],
};
/** The colour of the gamut nearest an Oklab colour: its 8-bit RGB, its Oklab and a key that names it. */
function gamutColor(gamut, lightness, a, b) {
  const guess = gamut.guess(...linearFromOklab(lightness, a, b).map(toChannel));
  let best;
  for (let corner = 0; corner < 8; corner += 1) {
    const raw = guess.map((channel, index) =>
      Math.min(31, Math.max(0, (corner >> index) & 1 ? Math.ceil(channel) : Math.floor(channel))),
    );
    const rgb = gamut.display(...raw);
    const lab = oklab(toLinear(rgb[0]), toLinear(rgb[1]), toLinear(rgb[2]));
    const error = (lab[0] - lightness) ** 2 + (lab[1] - a) ** 2 + (lab[2] - b) ** 2;
    if (best === undefined || error < best.error) {
      best = { rgb, lab, key: rgb.join(","), error };
    }
  }
  return best;
}

/** The centred part of the source with the target's shape. */
export function coverCrop(sourceWidth, sourceHeight, width, height) {
  const scale = Math.min(sourceWidth / width, sourceHeight / height);
  const cropWidth = width * scale;
  const cropHeight = height * scale;
  return { x: (sourceWidth - cropWidth) / 2, y: (sourceHeight - cropHeight) / 2, width: cropWidth, height: cropHeight };
}
function coverage(start, size, count) {
  const spans = [];
  for (let index = 0; index < count; index += 1) {
    const from = start + (index * size) / count;
    const to = start + ((index + 1) * size) / count;
    const cells = [];
    for (let cell = Math.floor(from); cell < to; cell += 1) {
      cells.push([cell, Math.min(to, cell + 1) - Math.max(from, cell)]);
    }
    spans.push(cells);
  }
  return spans;
}
/** The cropped source averaged down in linear light, as Oklab triples. */
function resample(image, crop, width, height) {
  const linear = new Float32Array(image.width * image.height * 3);
  for (let index = 0; index < image.width * image.height; index += 1) {
    for (let channel = 0; channel < 3; channel += 1) {
      linear[index * 3 + channel] = toLinear(image.data[index * 4 + channel]);
    }
  }
  const columns = coverage(crop.x, crop.width, width);
  const rows = coverage(crop.y, crop.height, height);
  const pixels = new Float32Array(width * height * 3);
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const sum = [0, 0, 0];
      let weight = 0;
      for (const [sourceY, rowWeight] of rows[y]) {
        for (const [sourceX, columnWeight] of columns[x]) {
          const share = rowWeight * columnWeight;
          const offset = (Math.min(sourceY, image.height - 1) * image.width + Math.min(sourceX, image.width - 1)) * 3;
          sum[0] += linear[offset] * share;
          sum[1] += linear[offset + 1] * share;
          sum[2] += linear[offset + 2] * share;
          weight += share;
        }
      }
      pixels.set(oklab(sum[0] / weight, sum[1] / weight, sum[2] / weight), (y * width + x) * 3);
    }
  }
  return pixels;
}

function distance(pixels, offset, lab) {
  const lightness = pixels[offset] - lab[0];
  const a = pixels[offset + 1] - lab[1];
  const b = pixels[offset + 2] - lab[2];
  return lightness * lightness + a * a + b * b;
}
function nearest(pixels, offset, palette) {
  let best = 0;
  let bestDistance = Number.POSITIVE_INFINITY;
  for (let index = 0; index < palette.length; index += 1) {
    const candidate = distance(pixels, offset, palette[index].lab);
    if (candidate < bestDistance) {
      bestDistance = candidate;
      best = index;
    }
  }
  return [best, bestDistance];
}
function tileOffsets(tile, tilesWide, width) {
  const left = (tile % tilesWide) * TILE_SIZE;
  const top = Math.floor(tile / tilesWide) * TILE_SIZE;
  const offsets = [];
  for (let y = 0; y < TILE_SIZE; y += 1) {
    for (let x = 0; x < TILE_SIZE; x += 1) {
      offsets.push(((top + y) * width + left + x) * 3);
    }
  }
  return offsets;
}
function tileError(pixels, offsets, palette) {
  let error = 0;
  for (const offset of offsets) {
    error += nearest(pixels, offset, palette)[1];
  }
  return error;
}
/** Four colours of the gamut for these pixels: the mean, then the pixel worst served, refined as k-means. */
function fitPalette(gamut, pixels, offsets, seed) {
  let palette = seed;
  if (palette === undefined) {
    const mean = [0, 0, 0];
    for (const offset of offsets) {
      mean[0] += pixels[offset] / offsets.length;
      mean[1] += pixels[offset + 1] / offsets.length;
      mean[2] += pixels[offset + 2] / offsets.length;
    }
    palette = [gamutColor(gamut, ...mean)];
    while (palette.length < PALETTE_COLORS) {
      let worst = offsets[0];
      let worstDistance = -1;
      for (const offset of offsets) {
        const candidate = nearest(pixels, offset, palette)[1];
        if (candidate > worstDistance) {
          worstDistance = candidate;
          worst = offset;
        }
      }
      palette.push(gamutColor(gamut, pixels[worst], pixels[worst + 1], pixels[worst + 2]));
    }
  }
  for (let round = 0; round < FIT_ROUNDS; round += 1) {
    const sums = palette.map(() => [0, 0, 0, 0]);
    for (const offset of offsets) {
      const sum = sums[nearest(pixels, offset, palette)[0]];
      sum[0] += pixels[offset];
      sum[1] += pixels[offset + 1];
      sum[2] += pixels[offset + 2];
      sum[3] += 1;
    }
    palette = palette.map((color, index) => {
      const sum = sums[index];
      return sum[3] === 0 ? color : gamutColor(gamut, sum[0] / sum[3], sum[1] / sum[3], sum[2] / sum[3]);
    });
  }
  return palette;
}
function bestPalette(pixels, offsets, palettes, allowed) {
  const errors = palettes.map((palette, index) =>
    allowed === undefined || allowed.has(index) ? tileError(pixels, offsets, palette) : Number.POSITIVE_INFINITY,
  );
  const best = errors.indexOf(Math.min(...errors));
  return [best, errors[best]];
}
/** Each palette fitted again to the pixels of the tiles that draw with it. */
function refit(gamut, pixels, tiles, palettes, assigned) {
  return palettes.map((palette, index) => {
    const offsets = tiles.filter((_, tile) => assigned[tile] === index).flat();
    return offsets.length === 0 ? palette : fitPalette(gamut, pixels, offsets, palette);
  });
}
/** `count` palettes, grown one at a time from the tile worst served. */
function fitPalettes(gamut, pixels, tiles, count) {
  let palettes = [fitPalette(gamut, pixels, tiles.flat())];
  for (;;) {
    let assigned;
    let worstTile;
    for (let round = 0; round <= FIT_ROUNDS; round += 1) {
      const before = assigned;
      const choices = tiles.map((offsets) => bestPalette(pixels, offsets, palettes));
      assigned = choices.map(([palette]) => palette);
      worstTile = choices.reduce((worst, [, error], tile) => (error > choices[worst][1] ? tile : worst), 0);
      if (before?.every((palette, tile) => palette === assigned[tile])) {
        break;
      }
      palettes = refit(gamut, pixels, tiles, palettes, assigned);
    }
    if (palettes.length === count) {
      return palettes;
    }
    palettes.push(fitPalette(gamut, pixels, tiles[worstTile]));
  }
}
function colorKeys(colors) {
  return new Set(colors.map((color) => color.key));
}
/** A tile's 64 colours from a palette and their error; `whole` puts each colour the tile lacks on the pixel that loses least by it. */
function drawTile(pixels, offsets, palette, whole) {
  const picks = offsets.map((offset) => nearest(pixels, offset, palette));
  const colors = picks.map(([index]) => palette[index]);
  let error = picks.reduce((total, [, miss]) => total + miss, 0);
  if (whole) {
    const shown = new Map();
    for (const color of colors) {
      shown.set(color.key, (shown.get(color.key) ?? 0) + 1);
    }
    for (const color of palette) {
      if (shown.has(color.key)) {
        continue;
      }
      let pixel;
      let cost = Number.POSITIVE_INFINITY;
      offsets.forEach((offset, index) => {
        const candidate = distance(pixels, offset, color.lab) - picks[index][1];
        if (shown.get(colors[index].key) > 1 && candidate < cost) {
          pixel = index;
          cost = candidate;
        }
      });
      shown.set(colors[pixel].key, shown.get(colors[pixel].key) - 1);
      shown.set(color.key, 1);
      colors[pixel] = color;
      error += cost;
    }
  }
  return { colors, error };
}
/**
 * Each tile's palette and 64 colours. GB Studio groups tiles into palettes in reading order, and a group that
 * starts with fewer than four colours takes in other palettes' tiles: so the first tile drawn with a palette
 * `opens` it by showing all its colours. A tile that would lose by that draws with a palette already open, until
 * what the waiting tiles have lost is more.
 */
function drawTiles(pixels, tiles, palettes) {
  const open = new Set();
  const waited = palettes.map(() => 0);
  return tiles.map((offsets) => {
    const [wanted, wantedError] = bestPalette(pixels, offsets, palettes);
    if (open.has(wanted)) {
      return { palette: wanted, colors: drawTile(pixels, offsets, palettes[wanted]).colors };
    }
    const whole = drawTile(pixels, offsets, palettes[wanted], true);
    const [other, otherError] = bestPalette(pixels, offsets, palettes, open);
    if (whole.error <= waited[wanted] + otherError) {
      open.add(wanted);
      return { palette: wanted, colors: whole.colors, opens: true };
    }
    waited[wanted] += otherError - wantedError;
    return { palette: other, colors: drawTile(pixels, offsets, palettes[other]).colors };
  });
}
/** How many palettes GB Studio makes of these tiles (compressPalettes in its shared/lib/tiles/autoColor.ts). */
export function studioPalettes(tileColors) {
  const groups = Array.from(new Map(tileColors.map((keys) => [Array.from(keys).sort().join("|"), keys])).values());
  for (let index = 0; index < groups.length; index += 1) {
    for (let other = index + 1; other < groups.length; other += 1) {
      const joined = new Set([...groups[index], ...groups[other]]);
      if (joined.size <= PALETTE_COLORS) {
        groups[index] = joined;
        groups.splice(other, 1);
        other = index;
      }
    }
  }
  return groups.length;
}

/**
 * The tiles cheapest to lose redrawn as their nearest neighbours of the same palette until `limit` different tiles
 * remain: how many were. A tile that opens a palette stays.
 */
function mergeTiles(cells, limit) {
  const distinct = new Map();
  for (const cell of cells) {
    const key = `${cell.palette} ${cell.colors.map((color) => color.key).join(" ")}`;
    const tile = distinct.get(key) ?? { palette: cell.palette, colors: cell.colors, cells: [] };
    tile.cells.push(cell);
    tile.kept ||= cell.opens;
    distinct.set(key, tile);
  }
  const tiles = Array.from(distinct.values());
  const between = (left, right) => {
    let total = 0;
    for (let pixel = 0; pixel < TILE_PIXELS; pixel += 1) {
      const from = left.colors[pixel].lab;
      const to = right.colors[pixel].lab;
      total += (from[0] - to[0]) ** 2 + (from[1] - to[1]) ** 2 + (from[2] - to[2]) ** 2;
    }
    return total;
  };
  const closest = (tile) => {
    tile.cost = Number.POSITIVE_INFINITY;
    for (const other of tiles) {
      if (other === tile || other.merged || other.palette !== tile.palette) {
        continue;
      }
      const cost = between(tile, other) * tile.cells.length;
      if (cost < tile.cost) {
        tile.cost = cost;
        tile.nearest = other;
      }
    }
  };
  const loose = tiles.filter((tile) => !tile.kept);
  loose.forEach(closest);
  let remaining = tiles.length;
  while (remaining > limit) {
    const cheapest = loose.reduce(
      (best, tile) => (!tile.merged && !(best?.cost <= tile.cost) ? tile : best),
      undefined,
    );
    const into = cheapest.nearest;
    cheapest.merged = true;
    for (const cell of cheapest.cells) {
      cell.colors = into.colors;
    }
    into.cells.push(...cheapest.cells);
    remaining -= 1;
    for (const tile of loose) {
      if (!tile.merged && (tile.nearest === cheapest || tile === into)) {
        closest(tile);
      }
    }
  }
  return tiles.length - remaining;
}

/**
 * A picture as a Game Boy Color background: `width` by `height`, every 8 x 8 tile in at most four colours, tiles
 * GB Studio groups into at most `palettes` palettes, and at most `maxTiles` different tiles. `shown` says the
 * project reads a picture's colours as the screen shows them (GB Studio's default colour correction). The same
 * input always gives the same output.
 */
export function reducePicture(image, { width, height, palettes: paletteLimit, maxTiles, shown }) {
  const gamut = shown ? SHOWN : RAW;
  const crop = coverCrop(image.width, image.height, width, height);
  const pixels = resample(image, crop, width, height);
  const tilesWide = width / TILE_SIZE;
  const tiles = Array.from({ length: tilesWide * (height / TILE_SIZE) }, (_, tile) =>
    tileOffsets(tile, tilesWide, width),
  );
  let palettes = fitPalettes(gamut, pixels, tiles, paletteLimit);
  let drawn = drawTiles(pixels, tiles, palettes);
  for (let round = 0; round < SETTLE_ROUNDS; round += 1) {
    palettes = refit(
      gamut,
      pixels,
      tiles,
      palettes,
      drawn.map((tile) => tile.palette),
    );
    drawn = drawTiles(pixels, tiles, palettes);
  }
  const cells = drawn.map((tile, index) => ({ ...tile, offsets: tiles[index] }));
  const mergedTiles = mergeTiles(cells, maxTiles);
  const data = Buffer.alloc(width * height * 4, 255);
  for (const cell of cells) {
    cell.offsets.forEach((offset, pixel) => {
      data.set(cell.colors[pixel].rgb, (offset / 3) * 4);
    });
  }
  return {
    image: { width, height, data },
    crop: {
      x: Math.round(crop.x),
      y: Math.round(crop.y),
      width: Math.round(crop.width),
      height: Math.round(crop.height),
    },
    palettes: studioPalettes(cells.map((cell) => colorKeys(cell.colors))),
    mergedTiles,
  };
}
