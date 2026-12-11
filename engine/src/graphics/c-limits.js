// A game written in C sets its own palettes (raw 15-bit colours, no colour correction), and one tile map names at most
// 256 tiles of one VRAM bank: what graphics_to_c addresses.
export const C_TILE_LIMIT = 256;
export const C_ANALYSIS = { colorMode: "color", tileLimit: C_TILE_LIMIT, spriteMode: "8x8" };
