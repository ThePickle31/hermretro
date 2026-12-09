// Inline style snippets and the two typefaces.
export const S = {
  row: { alignItems: 'center', display: 'flex', flexWrap: 'wrap', gap: 8 },
  code: {
    background: 'var(--ui-bg-quaternary)',
    borderRadius: 4,
    color: 'var(--ui-text-primary)',
    fontSize: 12,
    overflowWrap: 'anywhere',
    padding: '4px 8px',
    userSelect: 'text'
  }
}

// The page's own stylesheet. Runtime plugins are not seen by the app's Tailwind build, so the
// page carries plain CSS, scoped under `.cs-page`. Every colour is a theme variable, so light,
// dark and every skin repaint it. The monospace face is the app's; the display face is the page's
// own pixel font (hermretro-pixel.glyphs, declared in base.css.js).
export const MONO = "var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)"
export const DISPLAY = "'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif"
