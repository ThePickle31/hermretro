#include <gb/gb.h>
#include <stdint.h>
#include "scroll.h"

/* The view covers 21 x 19 tiles when it is not on a tile boundary: one more than the screen each way. */
#define VIEW_COLUMNS (DEVICE_SCREEN_WIDTH + 1)
#define VIEW_ROWS (DEVICE_SCREEN_HEIGHT + 1)

uint16_t scroll_x, scroll_y;

static const uint8_t *map_tiles;
static const uint8_t *map_attributes;
static uint8_t map_bank, map_width, map_height;
static uint8_t drawn_column, drawn_row; /* the top-left tile of the view drawn last */

/* A map without attributes draws each row with attribute 0 (palette 0, the tile from VRAM bank 0, no flips): a cell
   keeps the last attribute written to it, another map's included. */
static const uint8_t plain_row[VIEW_COLUMNS] = {0};

static uint8_t smaller(uint8_t a, uint8_t b) {
    return a < b ? a : b;
}

/* set_bkg_submap takes map coordinates and writes each at the same place, modulo 32, in the hardware's ring;
   set_bkg_attributes takes the ring's own and wraps past 31. */
static void draw(uint8_t x, uint8_t y, uint8_t width, uint8_t height) {
    uint8_t caller = CURRENT_BANK, row;
    if (x >= map_width || y >= map_height) return;
    width = smaller(width, (uint8_t)(map_width - x));
    height = smaller(height, (uint8_t)(map_height - y));
    SWITCH_ROM(map_bank);
    if (map_attributes) {
        set_bkg_submap_attributes(x, y, width, height, map_attributes, map_width);
    } else {
        for (row = 0; row < height; row++) set_bkg_attributes(x & 31, (uint8_t)(y + row) & 31, width, 1, plain_row);
    }
    set_bkg_submap(x, y, width, height, map_tiles, map_width);
    SWITCH_ROM(caller);
}

void scroll_map(uint8_t bank, const uint8_t *map, const uint8_t *attributes, uint8_t width, uint8_t height) {
    map_bank = bank;
    map_tiles = map;
    map_attributes = attributes;
    map_width = width;
    map_height = height;
    scroll_x = scroll_y = 0;
    drawn_column = drawn_row = 0;
    draw(0, 0, VIEW_COLUMNS, VIEW_ROWS);
    move_bkg(0, 0);
}

static int16_t clamped(int16_t value, uint8_t tiles, uint8_t screen) {
    int16_t largest = (int16_t)tiles * 8 - (int16_t)screen * 8;
    if (value > largest) value = largest;
    return value < 0 ? 0 : value;
}

void scroll_to(int16_t x, int16_t y) {
    uint8_t column, row;
    scroll_x = (uint16_t)clamped(x, map_width, DEVICE_SCREEN_WIDTH);
    scroll_y = (uint16_t)clamped(y, map_height, DEVICE_SCREEN_HEIGHT);
    column = (uint8_t)(scroll_x >> 3);
    row = (uint8_t)(scroll_y >> 3);
    while (drawn_column < column) draw(++drawn_column + DEVICE_SCREEN_WIDTH, drawn_row, 1, VIEW_ROWS);
    while (drawn_column > column) draw(--drawn_column, drawn_row, 1, VIEW_ROWS);
    while (drawn_row < row) draw(drawn_column, ++drawn_row + DEVICE_SCREEN_HEIGHT, VIEW_COLUMNS, 1);
    while (drawn_row > row) draw(drawn_column, --drawn_row, VIEW_COLUMNS, 1);
    move_bkg((uint8_t)scroll_x, (uint8_t)scroll_y);
}
