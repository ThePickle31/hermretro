// The player view's styles: its own, and its source switch's (the emulator or the device).
export const STYLES = `
body.codex-game-view-mounted {
  margin: 0;
  padding: 0;
  overflow: auto !important;
  background: var(--cgv-background, #ffffff);
  color: var(--cgv-ink, #27272b);
  touch-action: pan-y pinch-zoom;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-weight: 400;
}
body.codex-game-view-mounted #controller { display: none !important; }
.codex-game-view, .codex-game-view * { box-sizing: border-box; }
.codex-game-view {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: safe center;
  min-height: 100svh;
  padding: 12px 14px;
  background: var(--cgv-background, #ffffff);
  color: var(--cgv-ink, #27272b);
  touch-action: pan-y pinch-zoom;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-synthesis: none;
}
.codex-game-view:fullscreen {
  width: 100%;
  height: 100%;
  overflow: auto;
  align-items: safe center;
}
.codex-game-view .cgv-player {
  width: min(420px, max(280px, calc((100svh - 250px) * 850 / 1440)));
  max-width: 100%;
  flex: none;
}
.codex-game-view .cgv-mode-views{position:relative;display:grid;grid-template-columns:minmax(0,1fr);width:min(420px,max(0px,calc((100svh - 195px)*850/1440)));max-width:calc(100vw - 80px)}
.codex-game-view .cgv-header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 4px 8px;
  flex: none;
  width: min(420px, 100%);
  max-width: calc(100vw - 28px);
  padding: 4px 0 8px;
  margin-bottom: 8px;
  background: transparent;
}
.codex-game-view .cgv-mode-views .cgv-source-modes { position: absolute; z-index: 3; left: calc(100% + 4px); top: calc(38% - 44px); width: 36px; height: 40px; margin: 0; padding: 0; background: transparent; }
.codex-game-view .cgv-mode-views .cgv-source-modes button { display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 40px; padding: 0; border: 0; border-radius: 8px; color: var(--cgv-ink); }
.codex-game-view .cgv-mode-views .cgv-source-modes button[aria-pressed="true"] { background: var(--cgv-ink); color: var(--cgv-background); box-shadow: none; }
.codex-game-view .cgv-header-actions { display: grid; flex: none; justify-items: center; }
.codex-game-view .cgv-header-actions > * { grid-area: 1 / 1; }
.codex-game-view .cgv-device-actions { visibility: hidden; pointer-events: none; }
.codex-game-view[data-source=device] .cgv-device-actions { visibility: visible; pointer-events: auto; }
.codex-game-view[data-source=device] .cgv-toolbar { visibility: hidden; pointer-events: none; }
.codex-game-view .cgv-views-stage{position:relative;display:grid;grid-area:1/1;min-width:0}
.codex-game-view .cgv-views-stage>.cgv-player{width:100%;grid-area:1/1}
.codex-game-view .cgv-shared-footer{grid-area:2/1;position:relative;justify-self:center;width:min(340px,calc(100vw - 28px));min-width:0;margin-top:10px}
.codex-game-view .cgv-hint-area{display:grid}
.codex-game-view .cgv-hint-area>*{grid-area:1/1}
.codex-game-view[data-source=device] .cgv-keyboard-hints{visibility:hidden}
.codex-game-view[data-source=device] .cgv-views-stage>.cgv-player{visibility:hidden;pointer-events:none}
.codex-game-view .cgv-device-view{grid-area:1/1;min-height:0;min-width:0;visibility:hidden;pointer-events:none}
.codex-game-view[data-source=device] .cgv-device-view{visibility:visible;pointer-events:auto}
.codex-game-view button {
  appearance: none;
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.codex-game-view button:disabled { opacity: .38; cursor: default; }
.codex-game-view .cgv-tooltip {
  position: fixed;
  z-index: 100;
  width: max-content;
  max-width: min(240px, calc(100vw - 16px));
  padding: 6px 9px;
  border-radius: 6px;
  background: #292a2d;
  color: #fff;
  box-shadow: 0 2px 8px #0002;
  font: 12px/1.4 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  text-align: center;
  overflow-wrap: anywhere;
}
.codex-game-view .cgv-tooltip[hidden] { display: none; }
.codex-game-view button:focus-visible,
.codex-game-view .cgv-install-slot:focus-visible,
.codex-game-view summary:focus-visible {
  outline: 2px solid var(--cgv-ink);
  outline-offset: 4px;
}
.codex-game-view svg {
  display: block;
  width: 18px;
  height: 18px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.65;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.codex-game-view .cgv-toolbar {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0;
  justify-content: center;
  min-height: 44px;
  margin: 0;
}
.codex-game-view .cgv-title {
  position: absolute;
  z-index: 1;
  top: 45.9%;
  left: 13%;
  width: 74%;
  min-width: 0;
  margin: 0;
  text-align: center;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #fff;
  font-size: clamp(6px, min(2.6vw, calc((100svh - 195px) * .023)), 12px);
  font-weight: 600;
  line-height: 1.4;
  letter-spacing: -.01em;
  pointer-events: none;
}
.codex-game-view .cgv-icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  flex: none;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: color-mix(in srgb, var(--cgv-ink) 72%, transparent);
}
.codex-game-view .cgv-icon-button:hover:not(:disabled),
.codex-game-view .cgv-action:hover:not(:disabled) {
  background: color-mix(in srgb, var(--cgv-ink) 6%, transparent);
  color: var(--cgv-ink);
}
.codex-game-view .cgv-icon-button[aria-expanded="true"],
.codex-game-view .cgv-icon-button[aria-pressed="true"],
.codex-game-view .cgv-action[aria-pressed="true"] {
  background: color-mix(in srgb, var(--cgv-ink) 10%, transparent);
  color: var(--cgv-ink);
}
.codex-game-view .cgv-more { flex: none; }
.codex-game-view .cgv-more-toggle {
  list-style: none;
  cursor: pointer;
  font: inherit;
  font-size: 24px;
  line-height: 1;
  -webkit-tap-highlight-color: transparent;
}
.codex-game-view .cgv-more-panel {
  position: absolute;
  z-index: 9;
  top: calc(100% + 8px);
  right: 0;
  width: min(200px, calc(100vw - 28px));
  padding: 6px;
  border: 1px solid color-mix(in srgb, var(--cgv-ink) 18%, transparent);
  border-radius: 12px;
  background: var(--cgv-background);
  box-shadow: 0 12px 32px #0002, 0 2px 5px #0001;
}
.codex-game-view .cgv-more-panel .cgv-action {
  justify-content: flex-start;
  width: 100%;
  gap: 10px;
  font-size: 12px;
  text-align: left;
}
.codex-game-view .cgv-history {
  position: absolute;
  z-index: 10;
  top: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
  width: min(280px, calc(100vw - 28px));
  max-height: min(400px, 60svh);
  overflow: auto;
  overscroll-behavior: contain;
  padding: 6px;
  border: 1px solid #c7cebe;
  border-radius: 12px;
  background: #f5f5ef;
  color: #353d30;
  box-shadow: 0 12px 32px #28332126, 0 2px 5px #2833210d;
}
.codex-game-view .cgv-history-heading {
  margin: 0;
  padding: 9px 10px 8px;
  color: #66705e;
  font-size: 11px;
  font-weight: 600;
}
.codex-game-view .cgv-history-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  width: 100%;
  min-height: 48px;
  padding: 9px 10px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: #3a4832;
  text-align: left;
}
.codex-game-view .cgv-history-item:hover,
.codex-game-view .cgv-history-item:focus { background: #e3e8d9; }
.codex-game-view .cgv-history-item:focus-visible { outline-offset: -2px; }
.codex-game-view .cgv-history-item time { font-size: 12px; font-weight: 550; line-height: 1.5; }
.codex-game-view .cgv-history-empty {
  margin: 0;
  padding: 12px 10px 15px;
  color: #66705e;
  font-size: 12px;
  line-height: 1.5;
}
.codex-game-view .cgv-device-stage { position: relative; }
.codex-game-view .cgv-handheld {
  position: relative;
  width: 100%;
  aspect-ratio: 850 / 1440;
  overflow: clip;
  overflow-clip-margin: 12px;
  filter: drop-shadow(0 10px 16px #0005);
  user-select: none;
}
.codex-game-view .cgv-shell {
  position: absolute;
  top: -5.20833%;
  left: -44.7059%;
  width: 188.235%;
  max-width: none;
  height: 111.111%;
  pointer-events: none;
}
.codex-game-view[data-device-color^="transparent-"] .cgv-screen { top: 10.75%; }
.codex-game-view .cgv-screen {
  position: absolute;
  top: 11.5278%;
  left: 18.3529%;
  width: 62.1177%;
  aspect-ratio: 10 / 9;
  overflow: hidden;
  background: #101922;
  line-height: 0;
}
body.codex-game-view-mounted .codex-game-view #game {
  position: absolute !important;
  inset: 0 !important;
  display: block !important;
  width: 100% !important;
  height: 100% !important;
  margin: 0 !important;
  padding: 0 !important;
}
body.codex-game-view-mounted .codex-game-view #game canvas {
  display: block !important;
  width: 100% !important;
  height: 100% !important;
  max-width: none !important;
  max-height: none !important;
  margin: 0 !important;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  object-fit: contain;
  image-rendering: pixelated;
}
.codex-game-view .cgv-device-controls { position: absolute; inset: 0; pointer-events: none; }
.codex-game-view .cgv-game-button {
  position: absolute;
  padding: 0;
  border: 0;
  background: transparent;
  pointer-events: auto;
  touch-action: none;
  -webkit-touch-callout: none;
}
.codex-game-view .cgv-game-button:focus-visible {
  outline: 3px solid #e7d6ff;
  outline-offset: 3px;
  box-shadow: 0 0 0 5px #2d203e;
}
.codex-game-view .cgv-game-button:active,
.codex-game-view .cgv-game-button.pressed {
  background: #17102165;
  box-shadow: inset 1px 3px 5px #100b1680;
}
.codex-game-view [data-game-button="a"] { left: 76.24%; top: 61.39%; width: 13.29%; height: 7.85%; border-radius: 50%; }
.codex-game-view [data-game-button="b"] { left: 59.06%; top: 66.04%; width: 13.29%; height: 7.85%; border-radius: 50%; }
.codex-game-view [data-game-button="up"] { left: 19.29%; top: 59.31%; width: 9.88%; height: 6.18%; border-radius: 18% 18% 0 0; }
.codex-game-view [data-game-button="down"] { left: 19.29%; top: 69.31%; width: 9.88%; height: 6.18%; border-radius: 0 0 18% 18%; }
.codex-game-view [data-game-button="left"] { left: 10%; top: 65%; width: 10.47%; height: 5.97%; border-radius: 18% 0 0 18%; }
.codex-game-view [data-game-button="right"] { left: 29.18%; top: 65%; width: 10.47%; height: 5.97%; border-radius: 0 18% 18% 0; }
.codex-game-view [data-game-button="select"],
.codex-game-view [data-game-button="start"] { top: 82.04%; width: 14.94%; height: 2.71%; border-radius: 999px; transform: rotate(-26deg); }
.codex-game-view [data-game-button="select"] { left: 32.29%; }
.codex-game-view [data-game-button="start"] { left: 51.18%; }
.codex-game-view [data-game-button="select"]::before,
.codex-game-view [data-game-button="start"]::before { content: ""; position: absolute; inset: -14px -2px; }
.codex-game-view .cgv-colors {
  position: absolute;
  right: calc(100% + 4px);
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  flex-direction: column;
  width: 36px;
}
.codex-game-view .cgv-color {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: clamp(20px, calc((100svh - 275px) / 13), 40px);
  flex: none;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
}
.codex-game-view .cgv-color-chip {
  width: 20px;
  height: 20px;
  border: 1px solid color-mix(in srgb, var(--cgv-ink) 28%, transparent);
  border-radius: 50%;
}
.codex-game-view .cgv-color[aria-pressed="true"] .cgv-color-chip {
  outline: 2px solid var(--cgv-ink);
  outline-offset: 3px;
}
.codex-game-view .cgv-codex-chip { border: 0; }
.codex-game-view .cgv-codex-chip svg {
  width: 20px;
  height: 20px;
  fill: currentColor;
  stroke: none;
}
@media (max-height: 355px) {
  .codex-game-view .cgv-colors { display: grid; grid-template-columns: repeat(2, 28px); width: 56px; }
  .codex-game-view .cgv-color { width: 28px; height: clamp(24px, calc((100svh - 195px) / 4), 28px); }
}
@media (max-width: 360px) {
  .codex-game-view .cgv-toolbar .cgv-icon-button { width: 36px; }
}
@media (hover: hover) {
  .codex-game-view .cgv-color:hover { background: color-mix(in srgb, var(--cgv-ink) 6%, transparent); }
  .codex-game-view .cgv-game-button:hover:not(.pressed):not(:disabled) { background: #e1c8ff16; }
}
.codex-game-view .cgv-keyboard-hints {
  container: keyboard-hints / inline-size;
  display: grid;
  justify-items: center;
  gap: 5px;
  width: 100%;
  margin: 0;
  color: color-mix(in srgb, var(--cgv-ink) 68%, transparent);
  font-size: 10px;
  font-weight: 500;
  line-height: 1.4;
}
.codex-game-view .cgv-keyboard-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.codex-game-view .cgv-keyboard-hint {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}
.codex-game-view .cgv-keycaps { display: inline-flex; align-items: center; gap: 3px; }
.codex-game-view .cgv-keycaps kbd {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 19px;
  height: 19px;
  padding: 2px 5px;
  border: 1px solid color-mix(in srgb, var(--cgv-ink) 10%, transparent);
  border-radius: 5px;
  background: color-mix(in srgb, var(--cgv-ink) 4%, transparent);
  color: var(--cgv-ink);
  font: 10px/1 ui-monospace, SFMono-Regular, Menlo, monospace;
}
.codex-game-view .cgv-keyboard-movement .cgv-keycaps {
  gap: 0;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--cgv-ink) 10%, transparent);
  border-radius: 5px;
  background: color-mix(in srgb, var(--cgv-ink) 4%, transparent);
}
.codex-game-view .cgv-keyboard-movement kbd { min-width: 16px; padding-inline: 2px; border: 0; border-radius: 0; background: transparent; }
.codex-game-view .cgv-keyboard-movement kbd + kbd { border-left: 1px solid color-mix(in srgb, var(--cgv-ink) 10%, transparent); }
@container keyboard-hints (max-width: 310px) {
  .codex-game-view .cgv-keyboard-row { gap: 4px; font-size: 9px; }
  .codex-game-view .cgv-keycaps kbd { min-width: 18px; padding-inline: 3px; font-size: 9px; }
  .codex-game-view .cgv-keyboard-movement kbd { min-width: 15px; padding-inline: 2px; }
}
.codex-game-view .cgv-actions {
  display: flex;
  justify-content: center;
  margin-top: 8px;
}
.codex-game-view .cgv-keyboard-hints[hidden] + .cgv-actions { margin-top: 16px; }
.codex-game-view .cgv-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-width: 0;
  min-height: 44px;
  padding: 8px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: color-mix(in srgb, var(--cgv-ink) 72%, transparent);
  font-size: 11.5px;
  line-height: 1.25;
  white-space: nowrap;
}
.codex-game-view .cgv-action svg { width: 16px; height: 16px; }
.codex-game-view .cgv-recording {
  position: absolute;
  left: calc(100% + 4px);
  top: 38%;
  width: 36px;
}
.codex-game-view .cgv-capture-actions { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.codex-game-view .cgv-recording .cgv-capture-button {
  width: 36px;
  height: 40px;
  min-height: 40px;
  flex: none;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: color-mix(in srgb, var(--cgv-ink) 70%, transparent);
}
.codex-game-view .cgv-recording .cgv-capture-button svg { width: 15px; height: 15px; }
.codex-game-view .cgv-recording .cgv-capture-button:hover:not(:disabled),
.codex-game-view .cgv-recording .cgv-record-button[data-recording="true"] {
  background: color-mix(in srgb, var(--cgv-ink) 6%, transparent);
  color: var(--cgv-ink);
}
.codex-game-view .cgv-record-indicator {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  max-width: 100%;
}
.codex-game-view .cgv-record-stop { color: #b72434; }
.codex-game-view .cgv-recording .cgv-record-stop svg { width: 12px; height: 12px; }
.codex-game-view .cgv-record-time {
  width: 6ch;
  max-width: 100%;
  overflow: hidden;
  font: 10px/1.2 ui-monospace, SFMono-Regular, Menlo, monospace;
  font-variant-numeric: tabular-nums;
  text-align: center;
  text-overflow: ellipsis;
}
.codex-game-view .cgv-capture-toast {
  position: fixed;
  z-index: 30;
  bottom: max(14px, env(safe-area-inset-bottom));
  left: 50%;
  transform: translateX(-50%);
  width: min(360px, calc(100vw - 28px));
  padding: 10px 12px;
  border: 1px solid color-mix(in srgb, var(--cgv-ink) 18%, transparent);
  border-radius: 11px;
  background: var(--cgv-background);
  color: var(--cgv-ink);
  box-shadow: 0 5px 24px #0002;
  overflow-wrap: anywhere;
}
.codex-game-view .cgv-toast-heading { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.codex-game-view .cgv-capture-status { font-size: 12px; font-weight: 600; line-height: 1.4; }
.codex-game-view .cgv-recording .cgv-toast-dismiss {
  flex: none;
  width: 28px;
  min-height: 28px;
  padding: 0;
  margin: -4px -5px -4px 0;
}
.codex-game-view .cgv-toast-dismiss svg { width: 13px; height: 13px; }
.codex-game-view .cgv-toast-detail { margin: 3px 0 0; font-size: 10.5px; line-height: 1.45; opacity: .76; }
.codex-game-view .cgv-toast-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 5px 13px; margin-top: 6px; }
.codex-game-view .cgv-capture-link { color: var(--cgv-ink); font-size: 11px; line-height: 1.5; text-underline-offset: 3px; }
.codex-game-view .cgv-capture-link:focus-visible { outline: 2px solid var(--cgv-ink); outline-offset: 3px; }
.codex-game-view .cgv-recording .cgv-toast-action { min-height: 26px; padding: 3px 0; font-size: 11px; }
.codex-game-view .cgv-copy-path {
  display: block;
  width: 100%;
  min-width: 0;
  margin-top: 7px;
  padding: 5px;
  border: 1px solid color-mix(in srgb, var(--cgv-ink) 25%, transparent);
  border-radius: 4px;
  background: transparent;
  color: var(--cgv-ink);
  font: 10px/1.4 ui-monospace, SFMono-Regular, Menlo, monospace;
}
.codex-game-view .cgv-install-slot { display: flex; justify-content: center; width: min(280px, 100%); min-width: 0; margin: 10px auto 0; }
.codex-game-view .cgv-install-slot:empty { display: none; }
.codex-game-view .cgv-notice-stack { position: absolute; z-index: 12; bottom: 50px; left: 50%; transform: translateX(-50%); display: grid; gap: 6px; width: min(280px, 100%); }
.codex-game-view[data-source=device] .cgv-notice-stack > :is(.cgv-capture-toast,.cgv-color-feedback,.cgv-status) { display: none; }
.codex-game-view .cgv-notice-stack .cgv-capture-toast { position: static; transform: none; width: 100%; box-sizing: border-box; }
.codex-game-view .cgv-notice-stack .cgv-toast-dismiss { flex: none; width: 28px; min-height: 28px; padding: 0; margin: -4px -5px -4px 0; }
.codex-game-view .cgv-notice-stack .cgv-toast-action { min-height: 26px; padding: 3px 0; font-size: 11px; }
.codex-game-view .cgv-color-feedback,
.codex-game-view .cgv-status { margin: 0; padding: 8px 10px; border-radius: 8px; background: var(--cgv-ink); color: var(--cgv-background); box-shadow: 0 4px 16px #0002; font-size: 11px; line-height: 1.4; text-align: center; overflow-wrap: anywhere; cursor: pointer; }
.codex-game-view .cgv-color-feedback:empty,
.codex-game-view .cgv-status:empty { display: none; }
.codex-game-view [hidden] { display: none !important; }
@media (prefers-reduced-motion: no-preference) {
  .codex-game-view .cgv-icon-button, .codex-game-view .cgv-action {
    transition: background .15s ease, color .15s ease;
  }
}
`;
export const SOURCE_MODE_STYLES = `
.cgv-source-modes{display:flex;flex:none;justify-content:center;gap:3px;width:max-content;max-width:100%;height:36px;margin:0 auto 16px;padding:3px;border-radius:10px;background:#f1f1f3}
.cgv-source-modes button{appearance:none;border:0;border-radius:7px;background:transparent;color:#69696e;padding:4px 16px;font:12px/24px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;cursor:pointer}
.cgv-source-modes button[aria-pressed=true]{background:#fff;color:#27272b;box-shadow:0 1px 3px #0001}
.cgv-source-modes button:disabled{opacity:.5;cursor:default}
.cgv-source-modes .cgv-device-choice{display:inline-flex;border-radius:7px}
.cgv-source-modes .cgv-device-choice[data-unavailable] button{pointer-events:none}
`;
