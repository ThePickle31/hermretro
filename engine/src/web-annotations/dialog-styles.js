/// <reference lib="dom" />
/** Neutral overlay styling shared with the compact capture settings. */
export const DIALOG_STYLES = `
.cgv-dialog { box-sizing: border-box; position: fixed; inset: 0; margin: auto; width: min(420px, calc(100vw - 32px)); height: fit-content; max-height: calc(100svh - 32px); overflow: auto; overscroll-behavior: contain; padding: 20px; border: 0; border-radius: 16px; background: #fff; color: #27272b; box-shadow: 0 18px 60px #0003; font: 14px/21px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; text-align: left; }
.cgv-dialog[open] { display: flex; flex-direction: column; gap: 16px; }
.cgv-dialog:not([open]), .cgv-dialog [hidden] { display: none !important; }
.cgv-dialog::backdrop { background: #17171a55; }
.cgv-dialog h2 { margin: 0; font-size: 18px; line-height: 24px; font-weight: 600; letter-spacing: -.02em; }
.cgv-dialog p { margin: 0; overflow-wrap: anywhere; }
.cgv-dialog h2:focus { outline: none; }
.cgv-dialog :is(button, input, select, summary):focus-visible { outline: 2px solid #27272b; outline-offset: 3px; }
.cgv-dialog button { appearance: none; min-height: 44px; padding: 10px 12px; border: 1px solid transparent; border-radius: 8px; background: transparent; color: #626268; font: inherit; font-size: 13px; line-height: 20px; font-weight: 550; cursor: pointer; }
.cgv-dialog button:hover:not(:disabled) { background: #f1f1f3; color: #27272b; }
.cgv-dialog button[data-primary="true"] { background: #27272b; border-color: #27272b; color: #fff; }
.cgv-dialog button[data-primary="true"]:hover:not(:disabled) { background: #3e3e43; color: #fff; }
.cgv-dialog button:disabled { opacity: .4; cursor: default; }
.cgv-dialog select, .cgv-dialog input[type="number"], .cgv-dialog input[type="password"] { box-sizing: border-box; min-width: 0; height: 40px; padding: 8px 12px; border: 1px solid #dedee1; border-radius: 8px; background-color: #fff; color: #27272b; font: inherit; font-size: 13px; }
.cgv-dialog select { appearance: none; padding-right: 36px; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23626668' stroke-width='1.7' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m7 10 5 5 5-5'/%3E%3C/svg%3E"); background-position: right 12px center; background-size: 16px; background-repeat: no-repeat; }
.cgv-dialog-actions { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 6px; padding-top: 12px; border-top: 1px solid #e5e5e7; }
.cgv-dialog-support { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
.cgv-dialog-support button { padding: 8px 10px; background: #f1f1f3; color: #626268; font-size: 12px; }
.cgv-dialog .cgv-dialog-note { color: #75757b; font-size: 12px; line-height: 18px; }
.cgv-dialog details { margin: 0; color: #626268; font-size: 12px; line-height: 18px; }
.cgv-dialog summary { width: fit-content; max-width: 100%; cursor: pointer; font-weight: 550; }
.cgv-dialog details p { margin-top: 8px; }
.cgv-dialog pre { max-height: 180px; overflow: auto; margin: 8px 0 0; padding: 10px 12px; border: 1px solid #e5e5e7; border-radius: 8px; background: #f7f7f8; color: #626268; font: 11px/17px ui-monospace, SFMono-Regular, Menlo, monospace; white-space: pre-wrap; overflow-wrap: anywhere; user-select: text; -webkit-user-select: text; }
.cgv-dialog-status { padding: 12px; border: 1px solid #e5e5e7; border-radius: 10px; background: #f7f7f8; }
.cgv-dialog-status .cgv-dialog-status-title { margin-bottom: 4px; color: #27272b; font-size: 13px; line-height: 20px; font-weight: 600; }
.cgv-dialog-status p { font-size: 14px; line-height: 21px; color: #626268; }
.cgv-dialog progress { display: block; width: 100%; height: 4px; margin: 10px 0 0; border: 0; border-radius: 4px; overflow: hidden; accent-color: #27272b; }
@media(max-width: 360px) { .cgv-dialog { padding: 16px; } }
`;
