import { DISPLAY, MONO } from '#shared/styles/tokens.js'

const CHECKER = 'repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px'

export const ART_CARD_CSS = `
.cs-b-pm-artcard { container-type: inline-size; }
.cs-b-pm-art { display: grid; gap: 14px; grid-template-columns: 150px minmax(0, 1fr); height: 420px; }
.cs-b-pm-rail { border-right: 1px solid var(--ui-stroke-tertiary); display: flex; flex-direction: column; gap: 2px; min-height: 0; overflow-y: auto; padding-right: 12px; }
.cs-b-pm-rail button { align-items: center; appearance: none; background: none; border: 0; color: var(--ui-text-secondary); cursor: pointer; display: flex; flex: none; font: inherit; font-size: 13px; gap: 8px; padding: 7px 8px; text-align: left; }
.cs-b-pm-rail button:hover { color: var(--ui-text-primary); }
.cs-b-pm-rail button i { color: var(--ui-text-tertiary); font: 600 10px/1 ${MONO}; font-style: normal; margin-left: auto; }
.cs-b-pm-rail button.on { background: color-mix(in srgb, var(--ui-accent) 14%, transparent); box-shadow: inset 2px 0 0 var(--ui-accent); color: var(--ui-text-primary); }
.cs-b-pm-rail button:disabled { cursor: default; opacity: .45; }
.cs-b-pm-rail hr { border: 0; border-top: 1px solid var(--ui-stroke-tertiary); flex: none; margin: 6px 0; width: 100%; }
.cs-b-pm-art-scroll { align-content: start; display: grid; gap: 10px 8px; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); min-height: 0; overflow-y: auto; padding-right: 4px; }
.cs-b-pm-art-scroll > small { color: var(--ui-text-tertiary); font: 700 9.5px/1 ${MONO}; grid-column: 1 / -1; letter-spacing: .14em; padding: 6px 0 2px; text-transform: uppercase; }
.cs-b-pm-art-scroll > small:first-child { padding-top: 0; }
.cs-b-pm-tile { appearance: none; background: none; border: 0; color: inherit; cursor: pointer; display: flex; flex-direction: column; font: inherit; gap: 5px; min-width: 0; padding: 0; text-align: left; }
.cs-b-pm-pic { align-items: center; aspect-ratio: 1; background: ${CHECKER}; box-shadow: inset 0 0 0 1px var(--ui-stroke-secondary); display: flex; justify-content: center; overflow: hidden; position: relative; }
.cs-b-pm-tile.background .cs-b-pm-pic { aspect-ratio: 160 / 144; }
.cs-b-pm-pic img, .cs-b-pm-pic canvas { height: 100%; image-rendering: pixelated; object-fit: contain; width: 100%; }
.cs-b-pm-tile.pose .cs-b-pm-pic canvas { height: auto; max-height: 100%; max-width: 100%; width: auto; }
.cs-b-pm-tile:hover .cs-b-pm-pic, .cs-b-pm-tile:focus-visible .cs-b-pm-pic { box-shadow: inset 0 0 0 2px var(--ui-accent); }
.cs-b-pm-tile:focus-visible { outline: none; }
.cs-b-pm-name { color: var(--ui-text-secondary); font-size: 11.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cs-b-pm-pic > i, .cs-b-pm-set b > i { background: var(--ui-accent); color: var(--ui-bg-editor); font: 700 8.5px/1 ${MONO}; font-style: normal; letter-spacing: .1em; padding: 3px 4px; text-transform: uppercase; }
.cs-b-pm-pic > i { left: 4px; position: absolute; top: 4px; }
.cs-b-pm-pic > em { background: var(--ui-yellow); height: 7px; position: absolute; right: 5px; top: 5px; width: 7px; }
.cs-b-pm-set { border-top: 1px solid var(--ui-stroke-tertiary); display: grid; gap: 12px; grid-column: 1 / -1; grid-template-columns: 104px minmax(0, 1fr); padding: 8px 0; }
.cs-b-pm-art-scroll > small + .cs-b-pm-set, .cs-b-pm-art-scroll > .cs-b-pm-set:first-child { border-top: 0; }
.cs-b-pm-set > b:only-child { min-height: 96px; }
.cs-b-pm-set b { align-items: flex-start; align-self: start; display: flex; flex-wrap: wrap; font: 400 14px/1.2 ${DISPLAY}; gap: 4px 6px; letter-spacing: .02em; min-width: 0; overflow-wrap: anywhere; padding-top: 4px; text-transform: uppercase; }
.cs-b-pm-set b > em { background: var(--ui-yellow); flex: none; height: 7px; margin-top: 4px; width: 7px; }
.cs-b-pm-set b > small { color: var(--ui-text-tertiary); flex-basis: 100%; font: 600 10px/1 ${MONO}; letter-spacing: .1em; }
.cs-b-pm-states { display: flex; flex-wrap: wrap; gap: 8px; }
.cs-b-pm-states .cs-b-pm-tile { width: 80px; }
.cs-b-pm-states .cs-b-pm-pic { height: 80px; }
@container (max-width: 520px) {
  .cs-b-pm-art { grid-template-columns: minmax(0, 1fr); grid-template-rows: auto minmax(0, 1fr); }
  .cs-b-pm-rail { border-bottom: 1px solid var(--ui-stroke-tertiary); border-right: 0; flex-flow: row wrap; padding: 0 0 8px; }
  .cs-b-pm-rail hr { display: none; }
  .cs-b-pm-set { display: flex; flex-direction: column; }
}
`
