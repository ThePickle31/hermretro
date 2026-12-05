// The page's pixel font (.agents/skills/hermretro-dev-testing/references/testing.md): the glyph file in
// page/shared/styles/, the TrueType font tools/bundle/pixel-font.mjs makes of it, and the headings that use it.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { registerAliases } from './aliases.mjs'
import { parseGlyphs, pixelFont, traceGlyph } from '../../tools/bundle/pixel-font.mjs'

registerAliases()

const GLYPHS = readFileSync(new URL('../../page/shared/styles/hermretro-pixel.glyphs', import.meta.url), 'utf8')
const { BASE_CSS } = await import('#shared/styles/base.css.js')
const { DISPLAY } = await import('#shared/styles/tokens.js')

const u16 = (bytes, at) => (bytes[at] << 8) | bytes[at + 1]
const u32 = (bytes, at) => ((u16(bytes, at) << 16) | u16(bytes, at + 2)) >>> 0
const tables = bytes =>
  Object.fromEntries(
    Array.from({ length: u16(bytes, 4) }, (_, i) => 12 + i * 16).map(at => [
      String.fromCharCode(...bytes.slice(at, at + 4)),
      { checksum: u32(bytes, at + 4), offset: u32(bytes, at + 8), length: u32(bytes, at + 12) }
    ])
  )
const sum = bytes => {
  let total = 0
  for (let i = 0; i < bytes.length; i += 4) total = (total + u32(Uint8Array.from([...bytes.slice(i, i + 4), 0, 0, 0]), 0)) >>> 0
  return total
}

test('the glyph file draws every letter and digit, each nine rows of one width', () => {
  const glyphs = parseGlyphs(GLYPHS)
  const chars = glyphs.map(([char]) => char)

  assert.equal(new Set(chars).size, chars.length, 'each character once')
  for (const char of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789?!.,:-') assert.ok(chars.includes(char), `${char} is drawn`)
  for (const [, rows] of glyphs) assert.equal(rows.length, 9)
})

test('parseGlyphs() refuses rows of different widths and stray lines', () => {
  assert.throws(() => parseGlyphs('= A\nXX\nX.\n= B\nXX\nX\n'), /B needs 2 rows of one width/)
  assert.throws(() => parseGlyphs('= A\nXO\n'), /unexpected line/)
})

test('traceGlyph() outlines a block clockwise and a hole the other way', () => {
  assert.deepEqual(traceGlyph(['XX', 'XX']), [[[0, 0], [0, 2], [2, 2], [2, 0]]])

  const [outer, hole] = traceGlyph(['XXX', 'X.X', 'XXX'])
  const area = points => points.reduce((total, [x, y], i) => total + x * points[(i + 1) % points.length][1] - points[(i + 1) % points.length][0] * y, 0) / 2
  assert.equal(area(outer), -9, 'clockwise, ink on the right')
  assert.equal(area(hole), 1, 'the hole turns the other way')
})

test('pixelFont() writes a TrueType font whose tables and checksums agree', () => {
  const font = pixelFont(GLYPHS)
  const found = tables(font)

  assert.deepEqual(Object.keys(found), ['OS/2', 'cmap', 'glyf', 'head', 'hhea', 'hmtx', 'loca', 'maxp', 'name', 'post'])
  for (const [tag, { checksum, offset, length }] of Object.entries(found)) {
    if (tag !== 'head') assert.equal(sum(font.slice(offset, offset + length)), checksum, `${tag} checksum`)
  }
  assert.equal(sum(font), 0xb1b0afba, 'the whole font sums to the magic number')
  assert.deepEqual(pixelFont(GLYPHS), font, 'the same file makes the same bytes')
})

test('the headings use the pixel font, declared with the font itself', () => {
  assert.match(DISPLAY, /^'Hermretro Pixel', /)
  assert.match(BASE_CSS, /@font-face \{[^}]*font-family: 'Hermretro Pixel';[^}]*src: url\(data:font\/ttf;base64,[A-Za-z0-9+/=]+\)/)
})
