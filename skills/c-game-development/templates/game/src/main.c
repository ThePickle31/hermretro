/* Glimmer Hedge: a spark lights the lanterns of a hedge garden wider than the screen, while moths that touch it put
   it out. Light all eight to win; lose three sparks and the lights go out. The fastest time is saved.
   Made from the skill's pieces: input, body, sprites, hud, fade, scroll, far, save, sound, tune and random. */
#include <gb/gb.h>
#include <gb/cgb.h>
#include <gb/metasprites.h>
#include <stdint.h>
#include "art.h"
#include "body.h"
#include "fade.h"
#include "far.h"
#include "garden.h"
#include "hud.h"
#include "input.h"
#include "random.h"
#include "save.h"
#include "scroll.h"
#include "sound.h"
#include "sprites.h"
#include "tune.h"

enum { STATE_TITLE, STATE_PLAY, STATE_PAUSE, STATE_OVER, STATE_WON, STATE_NONE };

#define SPARKS 3
#define ACCELERATION 4
#define DRAG 6
#define TOP_SPEED 20      /* 1.25 pixels a frame */
#define SAFE_FRAMES 90    /* after a moth's touch, the spark blinks and cannot be touched again */
#define REACH 14          /* how near a lantern's centre the spark's centre must be to light it */
#define START_X 16
#define START_Y 64
#define SPRITE_PALETTE_MOTH 1

typedef struct {
    int16_t x, y;
    int8_t direction;
    uint8_t pace;  /* frames a pixel: 1 or 2 */
    uint8_t clock;
    uint16_t travelled;
} moth_t;

typedef struct {
    uint16_t best_seconds;
} record_t;

uint8_t state, pending = STATE_NONE;
body_t spark;
uint8_t lit, lanterns, sparks, safe_frames, facing_left, frame_count;
uint16_t seconds;
uint8_t second_frames;
int16_t camera_x;
moth_t moths[MOTHS];
lane_t lanes[MOTHS];
record_t record;
uint8_t has_record, new_best;
uint8_t garden[GARDEN_WIDTH * GARDEN_HEIGHT];
uint8_t garden_palettes[GARDEN_WIDTH * GARDEN_HEIGHT];

static uint8_t solid(uint8_t tx, uint8_t ty) {
    if (tx >= GARDEN_WIDTH || ty >= GARDEN_HEIGHT) return 1;
    return garden[ty * GARDEN_WIDTH + tx] != TILE_GRASS;
}

static int16_t spark_centre_x(void) {
    return (int16_t)(BODY_LEFT(&spark) + (spark.w >> 1));
}

static int16_t spark_centre_y(void) {
    return (int16_t)(BODY_TOP(&spark) + (spark.h >> 1));
}

static void show_status(void) {
    hud_number(4, 0, lit, 1);
    hud_number(14, 0, sparks, 1);
}

static void place_spark(void) {
    spark.x = BODY_PX(START_X);
    spark.y = BODY_PX(START_Y);
    spark.vx = spark.vy = 0;
}

static void new_round(void) {
    uint8_t i;
    lanterns = garden_load(garden, garden_palettes);
    far_copy(lanes, BANK(garden), garden_lanes, sizeof lanes);
    for (i = 0; i < MOTHS; i++) {
        moths[i].travelled = random_below(lanes[i].length);
        moths[i].x = (int16_t)(lanes[i].x + (lanes[i].down ? 0 : moths[i].travelled));
        moths[i].y = (int16_t)(lanes[i].y + (lanes[i].down ? moths[i].travelled : 0));
        moths[i].direction = random_below(2) ? 1 : -1;
        moths[i].pace = 1 + random_below(2);
        moths[i].clock = 0;
    }
    spark.w = spark.h = 10;
    place_spark();
    lit = 0;
    sparks = SPARKS;
    safe_frames = 0;
    seconds = 0;
    second_frames = 0;
    camera_x = 0;
    scroll_map(CURRENT_BANK, garden, garden_palettes, GARDEN_WIDTH, GARDEN_HEIGHT);
    hud_init(1);
    hud_text(0, 0, "LIT 0/");
    hud_number(6, 0, lanterns, 1);
    hud_text(8, 0, "SPARK");
    hud_number(16, 0, 0, 3);
    show_status();
}

static void title_screen(void) {
    hud_init(18);
    hud_text(3, 5, "GLIMMER HEDGE");
    hud_text(2, 9, "LIGHT EVERY LAMP");
    hud_text(4, 13, "PRESS START");
    if (has_record) {
        hud_text(5, 15, "BEST");
        hud_number(10, 15, record.best_seconds, 3);
    }
}

static void ending_screen(void) {
    hud_init(18);
    if (state == STATE_WON) {
        hud_text(6, 4, "ALL LIT!");
        hud_text(5, 7, "TIME");
        hud_number(10, 7, seconds, 3);
        hud_text(5, 9, "BEST");
        hud_number(10, 9, record.best_seconds, 3);
        if (new_best) hud_text(5, 11, "NEW BEST!");
        hud_text(3, 14, "A: PLAY AGAIN");
    } else {
        hud_text(1, 5, "THE LIGHTS WENT OUT");
        hud_text(6, 8, "LIT");
        hud_number(10, 8, lit, 1);
        hud_text(3, 14, "A: TRY AGAIN");
    }
}

static void hide_sprites(void) {
    sprites_begin(0);
    sprites_end();
}

static void enter(uint8_t next) {
    uint8_t from = state;
    state = next;
    input_clear();
    if (next == STATE_PLAY) {
        if (from != STATE_PAUSE) new_round();
        else hud_text(8, 0, "SPARK");
        music_play(tune);
    } else if (next == STATE_PAUSE) {
        music_stop();
        hud_text(8, 0, "PAUSE");
    } else {
        music_stop();
        hide_sprites();
        if (next == STATE_TITLE) title_screen();
        else ending_screen();
    }
}

/* Leaving a screen fades to black first; enter() runs once the screen is dark. */
static void change_to(uint8_t next) {
    pending = next;
    fade_out();
}

static void win(void) {
    new_best = !has_record || seconds < record.best_seconds;
    if (new_best) {
        record.best_seconds = seconds;
        save_store(&record, sizeof record);
        has_record = 1;
    }
    change_to(STATE_WON);
}

static void steer(void) {
    int16_t target_x = 0, target_y = 0;
    if (input_held & J_LEFT) target_x = -TOP_SPEED;
    if (input_held & J_RIGHT) target_x = TOP_SPEED;
    if (input_held & J_UP) target_y = -TOP_SPEED;
    if (input_held & J_DOWN) target_y = TOP_SPEED;
    spark.vx = approach(spark.vx, target_x, target_x ? ACCELERATION : DRAG);
    spark.vy = approach(spark.vy, target_y, target_y ? ACCELERATION : DRAG);
    if (target_x) facing_left = target_x < 0;
    body_move(&spark, solid);
}

/* A lantern is lit in RAM, where scrolling redraws it from, and on the screen, where it is in view. */
static void light_nearby(void) {
    uint8_t tx, ty;
    uint8_t cx = (uint8_t)(spark_centre_x() >> 3), cy = (uint8_t)(spark_centre_y() >> 3);
    int16_t dx, dy;
    uint16_t at;
    for (ty = cy - 2; ty != (uint8_t)(cy + 3); ty++) {
        for (tx = cx - 2; tx != (uint8_t)(cx + 3); tx++) {
            if (tx >= GARDEN_WIDTH || ty >= GARDEN_HEIGHT) continue;
            at = ty * GARDEN_WIDTH + tx;
            if (garden[at] != TILE_LANTERN) continue;
            dx = (int16_t)(tx * 8 + 4) - spark_centre_x();
            dy = (int16_t)(ty * 8 + 4) - spark_centre_y();
            if (dx < -REACH || dx > REACH || dy < -REACH || dy > REACH) continue;
            garden[at] = TILE_LIT;
            garden_palettes[at] = PALETTE_LIT;
            VBK_REG = VBK_BANK_1;
            set_bkg_tile_xy(tx & 31, ty & 31, PALETTE_LIT);
            VBK_REG = VBK_BANK_0;
            set_bkg_tile_xy(tx & 31, ty & 31, TILE_LIT);
            sfx_play(0, sfx_chime);
            lit++;
            show_status();
        }
    }
}

static void move_moths(void) {
    uint8_t i;
    moth_t *moth = moths;
    for (i = 0; i < MOTHS; i++, moth++) {
        if (++moth->clock < moth->pace) continue;
        moth->clock = 0;
        if ((moth->direction > 0 && moth->travelled == lanes[i].length) || (moth->direction < 0 && moth->travelled == 0)) {
            moth->direction = (int8_t)-moth->direction;
        }
        moth->travelled += moth->direction;
        if (lanes[i].down) moth->y += moth->direction;
        else moth->x += moth->direction;
    }
}

static uint8_t touched(void) {
    uint8_t i;
    int16_t dx, dy;
    for (i = 0; i < MOTHS; i++) {
        dx = moths[i].x - spark_centre_x();
        dy = moths[i].y - spark_centre_y();
        if (dx > -8 && dx < 8 && dy > -8 && dy < 8) return 1;
    }
    return 0;
}

static void tick_clock(void) {
    if (++second_frames < 60) return;
    second_frames = 0;
    if (seconds < 999) seconds++;
    hud_number(16, 0, seconds, 3);
}

static void play(void) {
    if (input_pressed & J_START) {
        enter(STATE_PAUSE);
        return;
    }
    steer();
    if (input_pressed & J_A) light_nearby();
    move_moths();
    tick_clock();
    if (safe_frames) safe_frames--;
    else if (touched()) {
        sfx_play(3, sfx_thud);
        if (--sparks == 0) {
            change_to(STATE_OVER);
            return;
        }
        show_status();
        place_spark();
        safe_frames = SAFE_FRAMES;
    }
    if (lit == lanterns) win();
}

/* Sprites are drawn where the camera will be when they show: the next frame, after scroll_to. */
static void draw(void) {
    uint8_t i;
    int16_t left;
    camera_x = spark_centre_x() - DEVICE_SCREEN_PX_WIDTH / 2;
    if (camera_x < 0) camera_x = 0;
    if (camera_x > GARDEN_WIDTH * 8 - DEVICE_SCREEN_PX_WIDTH) camera_x = GARDEN_WIDTH * 8 - DEVICE_SCREEN_PX_WIDTH;
    left = camera_x;
    sprites_begin(0);
    if (!(safe_frames & 4)) {
        const metasprite_t *frame = spark_frames[(frame_count >> 3) & 1];
        if (facing_left) sprites_draw_flipped(frame, 0, 0, spark_centre_x() - left, spark_centre_y());
        else sprites_draw(frame, 0, 0, spark_centre_x() - left, spark_centre_y());
    }
    for (i = 0; i < MOTHS; i++) {
        sprites_draw(moth_frames[(frame_count >> 2) & 1], 0, SPRITE_PALETTE_MOTH, moths[i].x - left, moths[i].y);
    }
    sprites_end();
}

static void update(void) {
    switch (state) {
    case STATE_TITLE:
        random_tick();
        if (input_pressed & J_START) {
            random_seed();
            change_to(STATE_PLAY);
        }
        break;
    case STATE_PLAY:
        play();
        if (state == STATE_PLAY) draw();
        break;
    case STATE_PAUSE:
        if (input_pressed & J_START) enter(STATE_PLAY);
        break;
    case STATE_OVER:
    case STATE_WON:
        if (input_pressed & (J_A | J_START)) change_to(STATE_PLAY);
        break;
    }
}

void main(void) {
    DISPLAY_OFF;
    SPRITES_8x8;
    set_bkg_data(0, TILE_COUNT, garden_tiles_data);
    set_sprite_data(0, 8, creature_tiles);
    fade_colors(background_colors, 8, creature_colors, 2);
    fade_set(0);
    sound_init();
    has_record = save_load(&record, sizeof record);
    enter(STATE_TITLE);
    SHOW_BKG;
    SHOW_SPRITES;
    DISPLAY_ON;
    fade_in();
    for (;;) {
        vsync();
        scroll_to(camera_x, 0);
        input_update();
        sound_update();
        frame_count++;
        if (fade_update() && pending != STATE_NONE) continue;
        if (pending != STATE_NONE) {
            enter(pending);
            pending = STATE_NONE;
            fade_in();
            continue;
        }
        update();
    }
}
