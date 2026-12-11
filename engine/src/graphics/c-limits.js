// A game written in C sets its own palettes (raw 15-bit colours, no colour correction), and one tile map names at most
// 256 tiles of one VRAM bank: what graphics_to_c addresses. png2asset counts a tile's colours as the PNG holds them
// and keeps a channel's top five bits (GBDK's RGB8), so a C game's colours are counted, and given to png2asset, at
// that level; an 8×16 sprite's two tiles share one palette.
export const C_TILE_LIMIT = 256;
export const converterChannel = (channel) => Math.round(((channel >> 3) * 255) / 31);
export const C_ANALYSIS = {
  colorMode: "color",
  tileLimit: C_TILE_LIMIT,
  spriteMode: "8x8",
  channel: converterChannel,
  objectPalettes: true,
};
