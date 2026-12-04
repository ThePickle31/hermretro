// The status glyphs (glyph.js): the dashed ring turns while a step runs.
export const GLYPH_CSS = `
.cs-glyph .cs-dash { animation: cs-dash 1s linear infinite; }
@keyframes cs-dash { to { stroke-dashoffset: -10; } }
`
