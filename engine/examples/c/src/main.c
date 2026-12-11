#include <gb/gb.h>
#include <gb/cgb.h>
#include <stdint.h>

/* One 8x8 tile, 2 bitplanes (16 bytes). Index 0 is transparent. */
static const uint8_t marker[] = {
    0x00,0x00, 0x18,0x00, 0x3c,0x00, 0x7e,0x00,
    0x7e,0x00, 0x3c,0x00, 0x18,0x00, 0x00,0x00
};
static const uint8_t blank[16] = {0};
static const palette_color_t backdrop[] = {
    RGB(2,4,8), RGB(9,12,16), RGB(16,19,23), RGB(31,31,31)
};
static const palette_color_t objects[] = {
    RGB(0,0,0), RGB(9,23,31),  RGB(20,26,31), RGB(31,31,31),
    RGB(0,0,0), RGB(31,23,8),  RGB(24,18,8),  RGB(31,31,31),
    RGB(0,0,0), RGB(10,31,16), RGB(15,24,17), RGB(31,31,31)
};

void main(void) {
    int16_t x = 24, y = 72;              /* screen coordinates, top-left */
    const int16_t tx = 121, ty = 72;
    uint8_t previous = 0, held, pressed, cleared = 0;
    int16_t dx, dy, nx, ny;

    DISPLAY_OFF;
    VBK_REG = 0;
    set_bkg_data(0, 1, blank);
    fill_bkg_rect(0, 0, 20, 18, 0);
    VBK_REG = 1;
    fill_bkg_rect(0, 0, 20, 18, 0);
    VBK_REG = 0;
    set_bkg_palette(0, 1, backdrop);
    set_sprite_palette(0, 3, objects);
    SPRITES_8x8;
    set_sprite_data(0, 1, marker);
    set_sprite_tile(0, 0);
    set_sprite_tile(1, 0);
    set_sprite_prop(0, 0);
    set_sprite_prop(1, 1);
    move_sprite(0, (uint8_t)(x + 8), (uint8_t)(y + 16));
    move_sprite(1, (uint8_t)(tx + 8), (uint8_t)(ty + 16));
    SHOW_BKG;
    SHOW_SPRITES;
    DISPLAY_ON;

    for (;;) {
        vsync();
        held = joypad();
        pressed = (uint8_t)(held & (uint8_t)~previous);
        previous = held;
        if (pressed & J_B) { x = 24; y = 72; cleared = 0; }
        if (!cleared) {
            nx = x; ny = y;
            if (held & J_LEFT)  --nx;
            if (held & J_RIGHT) ++nx;
            if (held & J_UP)    --ny;
            if (held & J_DOWN)  ++ny;
            if (nx >= 0 && nx <= 152) x = nx;
            if (ny >= 0 && ny <= 136) y = ny;
            dx = x - tx; dy = y - ty;
            if ((pressed & J_A) && dx >= -9 && dx <= 9 &&
                dy >= -9 && dy <= 9) cleared = 1;
        }
        set_sprite_prop(1, cleared ? 2 : 1);
        move_sprite(0, (uint8_t)(x + 8), (uint8_t)(y + 16));
    }
}
