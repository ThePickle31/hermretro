import { DISPLAY, MONO } from '#shared/styles/tokens.js'

const CHECKER = 'repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0'

export const VIEWER_CSS = `
.cs-b-dim { align-items: center; animation: cs-b-fade .15s ease-out; background: color-mix(in srgb, var(--ui-bg-editor) 78%, transparent); backdrop-filter: blur(3px); box-sizing: border-box; display: flex; inset: 0; justify-content: center; padding: 20px; position: absolute; z-index: 20; }
@keyframes cs-b-fade { from { opacity: 0; } }
.cs-b-x { align-items: center; appearance: none; background: none; border: 0; border-radius: 4px; color: var(--ui-text-tertiary); cursor: pointer; display: inline-flex; padding: 3px; }
.cs-b-x:hover { background: var(--ui-bg-quaternary); color: var(--ui-text-primary); }
.cs-v { animation: cs-b-in .18s ease-out; background: var(--ui-bg-editor); box-shadow: 0 0 0 2px var(--ui-accent), 0 30px 80px color-mix(in srgb, black 50%, transparent); display: flex; flex-direction: column; height: min(700px, 100%); container: cs-v / inline-size; outline: none; overflow: hidden; width: min(1000px, 100%); }
.cs-v-top { align-items: center; border-bottom: 1px solid var(--ui-stroke-secondary); display: flex; flex: none; gap: 12px; min-width: 0; padding: 12px 16px; }
.cs-v-crumb { color: var(--ui-accent); flex: none; font: 700 10px/1 ${MONO}; letter-spacing: .14em; text-transform: uppercase; white-space: nowrap; }
.cs-v-name { font: 400 21px/1 ${DISPLAY}; letter-spacing: .02em; margin: 0; min-width: 0; overflow: hidden; text-overflow: ellipsis; text-transform: uppercase; white-space: nowrap; }
.cs-v-cols { display: grid; flex: 1; grid-template-columns: 230px minmax(0, 1fr); min-height: 0; }
.cs-v-list { border-right: 1px solid var(--ui-stroke-secondary); display: flex; flex-direction: column; min-height: 0; overflow-y: auto; padding: 6px 0; }
.cs-v-list small { color: var(--ui-text-tertiary); display: block; font: 700 9.5px/1 ${MONO}; letter-spacing: .14em; padding: 12px 12px 6px; text-transform: uppercase; }
.cs-v-row { align-items: center; appearance: none; background: none; border: 0; color: var(--ui-text-secondary); cursor: pointer; display: flex; flex: none; font: inherit; font-size: 13px; gap: 8px; padding: 4px 12px 4px 8px; text-align: left; }
.cs-v-row:hover { color: var(--ui-text-primary); }
.cs-v-row > .codicon { color: var(--ui-text-tertiary); flex: none; }
.cs-v-row.sub { font-size: 12.5px; padding-left: 30px; }
.cs-v-row.on { background: color-mix(in srgb, var(--ui-accent) 14%, transparent); box-shadow: inset 2px 0 0 var(--ui-accent); color: var(--ui-text-primary); }
.cs-v-row-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-v-row > i { color: var(--ui-text-tertiary); flex: none; font: 600 10px/1 ${MONO}; font-style: normal; }
.cs-v-row > em { background: var(--ui-yellow); flex: none; height: 6px; width: 6px; }
.cs-v-th { align-items: center; background: ${CHECKER} / 6px 6px; box-shadow: inset 0 0 0 1px var(--ui-stroke-tertiary); display: flex; flex: none; height: 30px; justify-content: center; overflow: hidden; width: 30px; }
.cs-v-th.small { height: 24px; width: 24px; }
.cs-v-th.wide { width: 36px; }
.cs-v-th img, .cs-v-th canvas { height: 100%; image-rendering: pixelated; object-fit: contain; width: 100%; }
.cs-v-main { display: flex; flex-direction: column; min-height: 0; min-width: 0; }
.cs-v-views { align-items: center; border-bottom: 1px solid var(--ui-stroke-secondary); display: flex; flex: none; flex-wrap: wrap; gap: 8px; padding: 10px 14px; }
.cs-v-states { display: none; }
.cs-v-seg { display: inline-flex; flex-wrap: wrap; }
.cs-v-seg .cs-v-b + .cs-v-b { margin-left: -1px; }
.cs-v-b { align-items: center; appearance: none; background: var(--ui-bg-editor); border: 0; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); cursor: pointer; display: inline-flex; flex: none; font: 700 10.5px/1 ${MONO}; gap: 6px; height: 30px; justify-content: center; letter-spacing: .1em; min-width: 30px; padding: 0 10px; text-transform: uppercase; white-space: nowrap; }
.cs-v-b:hover { color: var(--ui-text-primary); }
.cs-v-b.on { background: color-mix(in srgb, var(--ui-accent) 16%, var(--ui-bg-editor)); box-shadow: inset 0 0 0 1px var(--ui-accent); color: var(--ui-text-primary); position: relative; }
.cs-v-b.wide { min-width: 52px; }
.cs-v-b.go { background: var(--ui-accent); box-shadow: none; color: var(--ui-bg-editor); font: 400 14px/1 ${DISPLAY}; letter-spacing: .03em; padding: 0 12px; }
.cs-v-b:disabled { cursor: default; opacity: .45; }
.cs-v-stage { background: ${CHECKER} / 16px 16px; flex: 1; min-height: 0; overflow: hidden; position: relative; }
.cs-v-stage.dark { background: color-mix(in srgb, black 80%, var(--ui-bg-editor)); }
.cs-v-scroll { inset: 0; overflow: auto; position: absolute; }
.cs-v-scroll:active { cursor: grabbing; }
.cs-v-stage-in { align-items: center; box-sizing: border-box; display: flex; justify-content: center; min-height: 100%; min-width: 100%; padding: 24px 60px; width: max-content; }
.cs-v-canvas { flex: none; }
.cs-v-canvas canvas, .cs-v-px { display: block; image-rendering: pixelated; }
.cs-v-arrow { align-items: center; appearance: none; background: color-mix(in srgb, var(--ui-bg-editor) 85%, transparent); border: 0; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); cursor: pointer; display: flex; height: 48px; justify-content: center; position: absolute; top: calc(50% - 24px); width: 36px; z-index: 2; }
.cs-v-arrow:hover { box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-v-arrow.left { left: 12px; }
.cs-v-arrow.right { right: 12px; }
.cs-v-float { position: absolute; z-index: 2; }
.cs-v-float.tl { left: 12px; top: 12px; }
.cs-v-float.br { bottom: 12px; right: 12px; }
.cs-v-tag { background: var(--ui-bg-editor); box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); font: 700 10px/1 ${MONO}; letter-spacing: .1em; padding: 7px 8px; text-transform: uppercase; }
.cs-v-screen { box-shadow: 0 0 0 6px color-mix(in srgb, black 70%, var(--ui-bg-secondary)), 0 0 0 7px var(--ui-stroke-secondary); flex: none; }
.cs-v-bar { align-items: center; border-top: 1px solid var(--ui-stroke-secondary); display: flex; flex: none; flex-wrap: wrap; gap: 10px; margin: 0; padding: 10px 16px; }
.cs-v-time { cursor: pointer; flex: 1; min-width: 120px; padding: 8px 0; touch-action: none; }
.cs-v-time > div { background: var(--ui-stroke-secondary); height: 4px; position: relative; }
.cs-v-time i { background: var(--ui-accent); inset: 0 auto 0 0; position: absolute; }
.cs-v-time b { background: var(--ui-text-primary); height: 12px; margin-left: -2px; position: absolute; top: -4px; width: 4px; }
.cs-v-input { background: var(--ui-bg-secondary); border: 0; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-primary); flex: 1; font: inherit; font-size: 13.5px; height: 36px; min-width: 0; outline: none; padding: 0 12px; }
.cs-v-input:focus { box-shadow: inset 0 0 0 1px var(--ui-accent); }
.cs-v-bar .cs-v-b.go { height: 30px; }
.cs-v-keys { align-items: center; border-top: 1px solid var(--ui-stroke-secondary); color: var(--ui-text-tertiary); display: flex; flex: none; flex-wrap: wrap; font-size: 11.5px; gap: 6px 14px; padding: 8px 14px; }
.cs-v-keys kbd { background: var(--ui-bg-secondary); box-shadow: inset 0 -2px 0 var(--ui-stroke-secondary), inset 0 0 0 1px var(--ui-stroke-secondary); color: var(--ui-text-secondary); font: 700 9.5px/1 ${MONO}; margin-right: 5px; padding: 3px 5px; }
.cs-v-bgs { align-items: center; border-top: 1px solid var(--ui-stroke-secondary); display: flex; flex: none; gap: 8px; overflow-x: auto; padding: 8px 14px; }
.cs-v-bgs .cs-v-crumb { color: var(--ui-text-tertiary); margin-right: 4px; }
.cs-v-bg { align-items: center; appearance: none; background: none; border: 0; color: var(--ui-text-tertiary); cursor: pointer; display: flex; flex: none; flex-direction: column; gap: 5px; padding: 0; }
.cs-v-bg .cs-v-th { height: 56px; width: 70px; }
.cs-v-bg > span:last-child { font: 600 9.5px/1 ${MONO}; letter-spacing: .08em; max-width: 70px; overflow: hidden; text-overflow: ellipsis; text-transform: uppercase; white-space: nowrap; }
.cs-v-bg.on .cs-v-th { box-shadow: inset 0 0 0 2px var(--ui-accent); }
.cs-v-bg.on > span:last-child { color: var(--ui-text-primary); }
.cs-v-working { align-items: center; background: var(--ui-bg-secondary); bottom: 16px; box-shadow: 0 0 0 1px var(--ui-accent), 0 8px 24px color-mix(in srgb, black 35%, transparent); display: flex; gap: 10px; left: 50%; padding: 8px 14px; position: absolute; transform: translateX(-50%); white-space: nowrap; z-index: 3; }
.cs-v-ph { background: var(--ui-bg-quaternary); display: block; height: 100%; width: 100%; }
.cs-v-ingame { align-items: center; display: flex; flex-wrap: wrap; gap: 36px; justify-content: center; }
.cs-v-ingame figure { align-items: center; display: flex; flex-direction: column; gap: 8px; margin: 0; }
.cs-v-ingame figcaption { color: var(--ui-text-tertiary); font-size: 12px; }
.cs-v-gcard { background: var(--ui-bg-secondary); border-radius: 12px; box-shadow: 0 0 0 1px var(--ui-stroke-secondary); overflow: hidden; width: 230px; }
.cs-v-gcard img, .cs-v-gcard .cs-v-ph { aspect-ratio: 160 / 144; display: block; height: auto; image-rendering: pixelated; width: 100%; }
.cs-v-device { background: linear-gradient(color-mix(in srgb, var(--ui-accent) 62%, black), color-mix(in srgb, var(--ui-accent) 40%, black)); border-radius: 20px 20px 52px 20px; box-shadow: inset 0 0 0 3px color-mix(in srgb, white 8%, transparent); display: flex; flex-direction: column; height: 350px; padding: 24px 26px; width: 240px; }
.cs-v-device-screen { aspect-ratio: 160 / 144; background: color-mix(in srgb, black 88%, white); border-radius: 9px; box-sizing: content-box; padding: 12px; }
.cs-v-device-screen img { display: block; height: 100%; image-rendering: pixelated; width: 100%; }
.cs-v-device-name { color: color-mix(in srgb, white 82%, var(--ui-accent)); font: 700 12px/1 system-ui, sans-serif; letter-spacing: .18em; margin-top: 12px; text-align: center; }
.cs-v-device-pad { align-items: center; display: flex; justify-content: space-between; margin-top: auto; padding: 0 4px 6px; }
.cs-v-device-pad .dpad { background: linear-gradient(var(--cs-v-dpad), var(--cs-v-dpad)) center / 20px 62px no-repeat, linear-gradient(var(--cs-v-dpad), var(--cs-v-dpad)) center / 62px 20px no-repeat; --cs-v-dpad: color-mix(in srgb, black 86%, white); display: block; height: 62px; width: 62px; }
.cs-v-device-pad span { display: flex; gap: 9px; }
.cs-v-device-pad span i { background: var(--ui-red); border-radius: 50%; display: block; height: 27px; width: 27px; }
.cs-v-device-pad span i:last-child { margin-top: -24px; }
@container cs-v (max-width: 640px) {
  .cs-v-cols { grid-template-columns: minmax(0, 1fr); }
  .cs-v-list, .cs-v-keys { display: none; }
  .cs-v-states { display: inline-flex; }
}
@media (prefers-reduced-motion: reduce) { .cs-v { animation: none; } }
`
