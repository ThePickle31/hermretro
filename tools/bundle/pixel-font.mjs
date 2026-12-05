/**
 * Turns a pixel glyph file (page/shared/styles/hermretro-pixel.glyphs) into a TrueType font. Each pixel is a
 * square of PIXEL font units; the outline of every glyph is traced around its pixels, so the letters stay sharp at
 * any size. The output depends only on the glyph file, so the bundle that embeds it stays byte-for-byte stable.
 */
const PIXEL = 80
const EM = 1000
const ASCENT = 800
const DESCENT = 200
const SPACE = 3
const FAMILY = 'Hermretro Pixel'

/** The glyph file as [character, rows] pairs; throws on a glyph whose rows are not one width or not nine. */
export function parseGlyphs(text) {
  const glyphs = []

  for (const line of text.split('\n')) {
    if (line.startsWith('//') || !line.trim()) continue
    if (line.startsWith('= ')) {
      glyphs.push([line.slice(2), []])
    } else if (/^[X.]+$/.test(line) && glyphs.length) {
      glyphs.at(-1)[1].push(line)
    } else {
      throw new Error(`pixel font: unexpected line ${JSON.stringify(line)}`)
    }
  }

  const height = glyphs[0]?.[1].length
  for (const [char, rows] of glyphs) {
    if ([...char].length !== 1) throw new Error(`pixel font: "= ${char}" names more than one character`)
    if (rows.length !== height || rows.some(row => row.length !== rows[0].length)) {
      throw new Error(`pixel font: ${char} needs ${height} rows of one width`)
    }
  }

  return glyphs
}

/** Contours around the lit pixels, clockwise with the ink on their right (holes come out counter-clockwise). */
export function traceGlyph(rows) {
  const lit = (x, y) => rows[y]?.[x] === 'X'
  const top = rows.length
  const edges = new Map()
  const add = (from, to) => edges.set(from.join(), [...(edges.get(from.join()) ?? []), to])

  rows.forEach((row, y) => [...row].forEach((_, x) => {
    if (!lit(x, y)) return
    const [l, r, t, b] = [x, x + 1, top - y, top - y - 1]
    if (!lit(x, y - 1)) add([l, t], [r, t])
    if (!lit(x + 1, y)) add([r, t], [r, b])
    if (!lit(x, y + 1)) add([r, b], [l, b])
    if (!lit(x - 1, y)) add([l, b], [l, t])
  }))

  const contours = []
  for (const key of [...edges.keys()].sort()) {
    while (edges.get(key)?.length) {
      const start = key.split(',').map(Number)
      const points = [start]
      let at = start
      for (;;) {
        const next = edges.get(at.join()).shift()
        if (next[0] === start[0] && next[1] === start[1]) break
        points.push(next)
        at = next
      }
      contours.push(points.filter((p, i) => !straight(points.at(i - 1), p, points[(i + 1) % points.length])))
    }
  }

  return contours
}

const straight = (a, b, c) => (a[0] === b[0] && b[0] === c[0]) || (a[1] === b[1] && b[1] === c[1])

/** The TrueType bytes of the glyph file's text. */
export function pixelFont(text) {
  const glyphs = parseGlyphs(text)
  const outlines = [{ contours: [], advance: SPACE * PIXEL }, { contours: [], advance: SPACE * PIXEL }]
  const codes = new Map([[32, 1]])

  for (const [char, rows] of glyphs) {
    const id = outlines.length
    outlines.push({ contours: traceGlyph(rows).map(c => c.map(([x, y]) => [x * PIXEL, y * PIXEL])), advance: (rows[0].length + 1) * PIXEL })
    codes.set(char.codePointAt(0), id)
    const lower = char.toLowerCase()
    if (lower !== char) codes.set(lower.codePointAt(0), id)
  }

  const glyf = outlines.map(glyphBytes)
  const boxes = outlines.map(box)
  const all = boxes.filter(Boolean)
  const font = {
    xMin: Math.min(...all.map(b => b[0])),
    yMin: Math.min(...all.map(b => b[1])),
    xMax: Math.max(...all.map(b => b[2])),
    yMax: Math.max(...all.map(b => b[3]))
  }
  const loca = new Bytes()
  let offset = 0
  for (const bytes of glyf) {
    loca.u32(offset)
    offset += bytes.length
  }
  loca.u32(offset)

  return sfnt({
    'OS/2': os2(font, outlines, codes),
    cmap: cmap(codes),
    glyf: concat(glyf),
    head: head(font),
    hhea: hhea(font, outlines, boxes),
    hmtx: hmtx(outlines, boxes),
    loca: loca.done(),
    maxp: maxp(outlines),
    name: names(),
    post: post()
  })
}

/** The font as a data URL, for an @font-face `src`. */
export const pixelFontDataUrl = text => `data:font/ttf;base64,${Buffer.from(pixelFont(text)).toString('base64')}`

class Bytes {
  constructor() {
    this.parts = []
  }
  u8(v) { this.parts.push(v & 0xff) }
  u16(v) { this.u8(v >> 8); this.u8(v) }
  i16(v) { this.u16(v < 0 ? v + 0x10000 : v) }
  u32(v) { this.u16(Math.floor(v / 0x10000)); this.u16(v % 0x10000) }
  raw(bytes) { for (const b of bytes) this.u8(b) }
  done() { return Uint8Array.from(this.parts) }
}

const concat = list => Uint8Array.from(list.flatMap(bytes => [...bytes]))
const box = ({ contours }) => {
  const points = contours.flat()
  if (!points.length) return null
  const xs = points.map(p => p[0])
  const ys = points.map(p => p[1])
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]
}

function glyphBytes(outline) {
  const b = box(outline)
  if (!b) return new Uint8Array()
  const out = new Bytes()
  out.i16(outline.contours.length)
  b.forEach(v => out.i16(v))
  let end = -1
  for (const contour of outline.contours) out.u16((end += contour.length))
  out.u16(0)

  // Every point is on the curve; a coordinate that does not move takes no bytes, a short move one byte.
  const flags = new Bytes()
  const xs = new Bytes()
  const ys = new Bytes()
  let [px, py] = [0, 0]
  for (const [x, y] of outline.contours.flat()) {
    let flag = 1
    flag |= coordinate(x - px, xs, 0x02, 0x10)
    flag |= coordinate(y - py, ys, 0x04, 0x20)
    flags.u8(flag)
    ;[px, py] = [x, y]
  }
  out.raw(flags.done())
  out.raw(xs.done())
  out.raw(ys.done())
  if (out.parts.length % 2) out.u8(0)
  return out.done()
}

function coordinate(delta, bytes, short, same) {
  if (delta === 0) return same
  if (Math.abs(delta) < 256) {
    bytes.u8(Math.abs(delta))
    return short | (delta > 0 ? same : 0)
  }
  bytes.i16(delta)
  return 0
}

function head(font) {
  const out = new Bytes()
  out.u32(0x10000)
  out.u32(0x10000)
  out.u32(0) // checkSumAdjustment, set once the whole font is known
  out.u32(0x5f0f3cf5)
  out.u16(0b1011)
  out.u16(EM)
  for (let i = 0; i < 4; i++) out.u32(0) // created and modified: none, so the bytes never change
  out.i16(font.xMin)
  out.i16(font.yMin)
  out.i16(font.xMax)
  out.i16(font.yMax)
  out.u16(1) // bold
  out.u16(8)
  out.i16(2)
  out.i16(1) // long loca offsets
  out.i16(0)
  return out.done()
}

function hhea(font, outlines, boxes) {
  const out = new Bytes()
  out.u32(0x10000)
  out.i16(ASCENT)
  out.i16(-DESCENT)
  out.i16(0)
  out.u16(Math.max(...outlines.map(o => o.advance)))
  out.i16(0)
  out.i16(Math.min(...outlines.map((o, i) => (boxes[i] ? o.advance - boxes[i][2] : o.advance))))
  out.i16(font.xMax)
  out.i16(1)
  out.i16(0)
  for (let i = 0; i < 5; i++) out.i16(0)
  out.i16(0)
  out.u16(outlines.length)
  return out.done()
}

function hmtx(outlines, boxes) {
  const out = new Bytes()
  outlines.forEach((o, i) => {
    out.u16(o.advance)
    out.i16(boxes[i]?.[0] ?? 0)
  })
  return out.done()
}

function maxp(outlines) {
  const out = new Bytes()
  out.u32(0x10000)
  out.u16(outlines.length)
  out.u16(Math.max(...outlines.map(o => o.contours.flat().length)))
  out.u16(Math.max(...outlines.map(o => o.contours.length)))
  out.u16(0)
  out.u16(0)
  out.u16(2)
  for (let i = 0; i < 8; i++) out.u16(0)
  return out.done()
}

function os2(font, outlines, codes) {
  const out = new Bytes()
  const sorted = [...codes.keys()].sort((a, b) => a - b)
  const cap = Math.max(...outlines.flatMap(o => o.contours.flat().map(p => p[1])))
  out.u16(4)
  out.i16(Math.round(outlines.reduce((sum, o) => sum + o.advance, 0) / outlines.length))
  out.u16(700)
  out.u16(5)
  out.u16(0)
  for (const v of [500, 500, 0, 75, 500, 500, 0, 350, PIXEL, Math.round(cap / 2), 0]) out.i16(v)
  out.raw(new Uint8Array(10))
  out.u32(1) // Basic Latin
  out.u32(0)
  out.u32(0)
  out.u32(0)
  out.raw([...'NONE'].map(c => c.charCodeAt(0)))
  out.u16(0x20) // bold
  out.u16(sorted[0])
  out.u16(sorted.at(-1))
  out.i16(ASCENT)
  out.i16(-DESCENT)
  out.i16(0)
  out.u16(Math.max(ASCENT, font.yMax))
  out.u16(Math.max(DESCENT, -font.yMin))
  out.u32(1) // Latin 1
  out.u32(0)
  out.i16(cap)
  out.i16(cap)
  out.u16(0)
  out.u16(32)
  out.u16(1)
  return out.done()
}

function cmap(codes) {
  const sorted = [...codes].sort((a, b) => a[0] - b[0])
  const segments = []
  for (const [code, id] of sorted) {
    const last = segments.at(-1)
    if (last && code === last.end + 1 && id - code === last.delta) last.end = code
    else segments.push({ start: code, end: code, delta: id - code })
  }
  segments.push({ start: 0xffff, end: 0xffff, delta: 1 })

  const count = segments.length
  const range = 2 ** Math.floor(Math.log2(count)) * 2
  const table = new Bytes()
  table.u16(4)
  table.u16(16 + count * 8)
  table.u16(0)
  table.u16(count * 2)
  table.u16(range)
  table.u16(Math.log2(range / 2))
  table.u16(count * 2 - range)
  segments.forEach(s => table.u16(s.end))
  table.u16(0)
  segments.forEach(s => table.u16(s.start))
  segments.forEach(s => table.u16((s.delta + 0x10000) % 0x10000))
  segments.forEach(() => table.u16(0))

  const out = new Bytes()
  out.u16(0)
  out.u16(1)
  out.u16(3)
  out.u16(1)
  out.u32(12)
  out.raw(table.done())
  return out.done()
}

function names() {
  const records = [[1, FAMILY], [2, 'Regular'], [3, FAMILY], [4, FAMILY], [6, FAMILY.replace(' ', '')]]
  const strings = records.map(([, text]) => {
    const b = new Bytes()
    for (const c of text) b.u16(c.charCodeAt(0))
    return b.done()
  })
  const out = new Bytes()
  out.u16(0)
  out.u16(records.length)
  out.u16(6 + records.length * 12)
  let offset = 0
  records.forEach(([id], i) => {
    for (const v of [3, 1, 0x409, id, strings[i].length, offset]) out.u16(v)
    offset += strings[i].length
  })
  strings.forEach(s => out.raw(s))
  return out.done()
}

function post() {
  const out = new Bytes()
  out.u32(0x30000)
  out.u32(0)
  out.i16(-PIXEL)
  out.i16(PIXEL)
  for (let i = 0; i < 5; i++) out.u32(0)
  return out.done()
}

const padded = bytes => concat([bytes, new Uint8Array((4 - (bytes.length % 4)) % 4)])
function checksum(bytes) {
  const p = padded(bytes)
  let sum = 0
  for (let i = 0; i < p.length; i += 4) sum = (sum + ((p[i] << 24) | (p[i + 1] << 16) | (p[i + 2] << 8) | p[i + 3])) >>> 0
  return sum
}

function sfnt(tables) {
  const tags = Object.keys(tables).sort()
  const range = 2 ** Math.floor(Math.log2(tags.length)) * 16
  const out = new Bytes()
  out.u32(0x10000)
  out.u16(tags.length)
  out.u16(range)
  out.u16(Math.log2(range / 16))
  out.u16(tags.length * 16 - range)
  let offset = 12 + tags.length * 16
  let headAt = 0
  for (const tag of tags) {
    out.raw([...tag].map(c => c.charCodeAt(0)))
    out.u32(checksum(tables[tag]))
    out.u32(offset)
    out.u32(tables[tag].length)
    if (tag === 'head') headAt = offset
    offset += padded(tables[tag]).length
  }
  const bytes = concat([out.done(), ...tags.map(tag => padded(tables[tag]))])
  new DataView(bytes.buffer).setUint32(headAt + 8, (0xb1b0afba - checksum(bytes) + 0x100000000) % 0x100000000)
  return bytes
}
