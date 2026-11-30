// The Install on Chromatic control's styles and its panel's, after the dialogs' own.
import { DIALOG_STYLES } from "./dialog-styles.js";
export const FLASH_STYLES =
  DIALOG_STYLES +
  `
.codex-game-view .cgv-install-button { display: flex; align-items: center; justify-content: center; gap: 6px; width: 100%; max-width: 100%; min-height: 44px; margin: 0; padding: 8px 10px; border: 0; border-radius: 8px; background: var(--cgv-ink); color: var(--cgv-background); font: inherit; font-size: 12px; line-height: 18px; font-weight: 550; white-space: nowrap; }
.codex-game-view .cgv-install-button span { overflow: hidden; text-overflow: ellipsis; }
.codex-game-view .cgv-install-button[hidden] { display: none; }
.cgv-flash-reference { color: #75757b; overflow-wrap: anywhere; white-space: pre-wrap; font-size: 12px; line-height: 18px; }
.cgv-flash a { width: fit-content; text-underline-offset: 3px; }
.cgv-flash #cgv-firmware-help { display: inline-flex; align-items: center; min-height: 36px; box-sizing: border-box; padding: 6px 10px; border-radius: 8px; background: #f1f1f3; color: #27272b; font-size: 13px; font-weight: 550; }
.codex-game-view .cgv-install-button:hover:not(:disabled) { filter: brightness(.92); }
.codex-game-view .cgv-install-button:disabled { opacity: 1; background: color-mix(in srgb, var(--cgv-ink) 12%, var(--cgv-background)); color: color-mix(in srgb, var(--cgv-ink) 60%, var(--cgv-background)); cursor: default; pointer-events: none; }
.codex-game-view .cgv-install-note { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.cgv-dialog.cgv-flash { height: min(340px, calc(100svh - 32px)); overflow: hidden; }
.cgv-dialog.cgv-flash[data-state="error"] { height: min(340px, calc(100svh - 32px)); }
.cgv-dialog.cgv-flash[open] { display: grid; grid-template-rows: auto minmax(0, 1fr) auto; gap: 14px; }
.cgv-flash-content { min-height: 0; overflow: auto; overscroll-behavior: contain; display: flex; flex-direction: column; gap: 12px; padding: 6px; margin: -6px; }
.cgv-flash .cgv-flash-game { color: #75757b; font-size: 13px; line-height: 20px; }
.cgv-flash .cgv-flash-warning { padding: 12px; border-radius: 10px; background: #faf6f4; color: #813d25; font-size: 14px; line-height: 21px; text-wrap: pretty; }
.cgv-flash-picker { display: flex; flex-direction: column; gap: 6px; }
.cgv-flash-picker label { color: #49494f; font-size: 12px; line-height: 18px; font-weight: 600; }
.cgv-dialog .cgv-flash-actions { gap: 4px; }
.cgv-dialog .cgv-flash-actions button { padding-inline: 6px; }
.cgv-flash-actions [data-action="copy-error-diagnostics"] { margin-right: auto; font-size: 12px; }
.cgv-flash select { width: 100%; margin: 0; }
.cgv-flash select[data-empty="true"] { color: #75757b; }
.cgv-flash-single-device { box-sizing: border-box; display: flex; align-items: center; min-height: 40px; padding: 8px 12px; border: 1px solid #dedee1; border-radius: 8px; background: #f8f8f9; color: #27272b; font-size: 13px; line-height: 20px; }
.cgv-flash .cgv-flash-status { color: #626268; font-size: 14px; line-height: 21px; white-space: pre-line; overflow-wrap: anywhere; }
.cgv-flash[data-state="error"] .cgv-dialog-status { border-color: #e5d8d2; background: #faf6f4; color: #813d25; }
.cgv-flash[data-state="running"] .cgv-flash-content, .cgv-flash[data-state="success"] .cgv-flash-content, .cgv-flash[data-state="error"] .cgv-flash-content { justify-content: safe center; }
.cgv-flash[data-state="running"] .cgv-dialog-status { padding: 0; border: 0; background: transparent; color: #27272b; font-size: 15px; font-weight: 600; }
.cgv-flash[data-state="success"] .cgv-dialog-status { display: flex; align-items: flex-start; gap: 10px; border-color: #cce4d2; background: #f1faf3; color: #28633b; }
.cgv-flash[data-state="success"] .cgv-dialog-status::before { content: ""; flex: none; width: 21px; height: 21px; border-radius: 50%; background: #d5efdb url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2328633b' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12 4 4L19 6'/%3E%3C/svg%3E") center/13px no-repeat; }
.cgv-flash[data-state="success"] .cgv-flash-actions [data-action="close-flash"][data-primary="true"] { background: #2c7042; color: #fff; }
.cgv-flash[data-state="success"] .cgv-flash-actions [data-action="close-flash"][data-primary="true"]:hover { background: #245c36; }
.cgv-flash-progress-track { position: relative; height: 6px; overflow: hidden; border-radius: 999px; background: #e1eee5; }
.cgv-flash-progress-track::after { content: ""; position: absolute; inset: 0 auto 0 0; width: 38%; border-radius: inherit; background: #398455; animation: cgv-flash-progress 1.5s ease-in-out infinite; }
.cgv-flash-progress-track progress { position: absolute; width: 1px; height: 1px; margin: 0; opacity: 0; }
@keyframes cgv-flash-progress { from { transform: translateX(-100%); } to { transform: translateX(263%); } }
@media(prefers-reduced-motion:reduce) { .cgv-flash-progress-track::after { animation: none; transform: translateX(80%); } }
.cgv-flash .cgv-flash-progress-note { color: #75757b; font-size: 12px; line-height: 18px; }
@media(max-height:320px) {
  .cgv-dialog.cgv-flash[open] { display: flex; overflow: auto; gap: 12px; padding: 12px; }
  .cgv-flash-content { flex: none; overflow: visible; padding: 0; margin: 0; }
  .cgv-flash-actions { flex: none; margin-top: auto; }
}

`;
