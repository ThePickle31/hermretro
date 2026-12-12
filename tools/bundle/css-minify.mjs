/**
 * The page's CSS is written readable in `*.css.js` template literals; the bundle carries it minified. Each `${...}`
 * is swapped for a placeholder esbuild's CSS printer keeps: a whole declaration where one stands between
 * declarations, a name anywhere else, and a quoted string that holds one is kept whole, quotes and all. esbuild prints
 * the CSS with `minifyWhitespace` alone (comments and spare whitespace go; it may reprint a string's quotes; colours,
 * rules and their order stay), and the placeholders are swapped back. A placeholder lost or repeated, one inside a
 * comment, placeholder spelling already in the CSS, or a warning from esbuild fails the build rather than ship CSS
 * that means something else.
 */
import { readFile } from 'node:fs/promises'
import path from 'node:path'

export const CSS_MODULE = /\.css\.js$/

const HOLE = '\0'
const RESERVED = /__hrp|--hrp|\0/
const AFTER_DECLARATION = /(?:^|[{;])[\s\0]*$/
const BEFORE_DECLARATION = /^(?![\s\0]*:)(?![^;{}]*\{)\0*(?:\s|[;}]|$)/
const escapeTemplate = text => text.replace(/[\\`]|\$(?=\{)/g, '\\$&')

function templatesOf(ts, file) {
  const found = []
  const visit = node => {
    if (ts.isTaggedTemplateExpression(node)) {
      return
    }

    if (ts.isNoSubstitutionTemplateLiteral(node) || ts.isTemplateExpression(node)) {
      found.push(node)

      return
    }

    ts.forEachChild(node, visit)
  }

  visit(file)

  return found
}

/** The template's CSS with comments blanked to spaces of the same length, and its quoted strings that hold an
 *  interpolation, as [start, end) spans. */
function scan(text, label) {
  const bare = text.split('')
  const strings = []

  for (let at = 0; at < text.length; at += 1) {
    if (text.startsWith('/*', at)) {
      const close = text.indexOf('*/', at + 2) < 0 ? text.length : text.indexOf('*/', at + 2) + 2

      if (text.slice(at, close).includes(HOLE)) {
        throw new Error(`${label}: an interpolation inside a CSS comment would be lost`)
      }

      bare.fill(' ', at, close)
      at = close - 1
    } else if (text[at] === '"' || text[at] === "'") {
      let end = at + 1

      while (end < text.length && text[end] !== text[at] && text[end] !== '\n') {
        end += text[end] === '\\' && text[end + 1] !== HOLE ? 2 : 1
      }

      if (text.slice(at, end).includes(HOLE)) {
        strings.push([at, end + 1])
      }

      at = end
    }
  }

  return { bare: bare.join(''), strings }
}

function placeholders(statics, label) {
  if (statics.some(text => RESERVED.test(text))) {
    throw new Error(`${label}: the CSS already holds placeholder spelling (__hrp, --hrp)`)
  }

  const text = statics.join(HOLE)
  const { bare, strings } = scan(text, label)
  const marks = []
  let css = ''
  let from = 0
  let expression = 0

  for (let at = text.indexOf(HOLE); at >= 0; at = text.indexOf(HOLE, at + 1)) {
    const string = strings.find(([start, end]) => start < at && at < end)
    const index = marks.length

    if (string && string[0] < from) {
      continue
    }

    if (string) {
      const pieces = text.slice(...string).split(HOLE)

      marks.push({ text: `__hrp${index}__`, pattern: `__hrp${index}__`, parts: pieces.flatMap((piece, i) => (i ? [expression + i - 1, piece] : [piece])) })
      css += text.slice(from, string[0]) + marks[index].text
      from = string[1]
      expression += pieces.length - 1
      continue
    }

    const lone = AFTER_DECLARATION.test(bare.slice(0, at)) && BEFORE_DECLARATION.test(bare.slice(at + 1))
    const separated = /^\s*;/.test(bare.slice(at + 1))
    const declaration = `--hrp${index}:0`

    marks.push(
      lone
        ? { text: separated ? declaration : `${declaration};`, pattern: separated ? declaration : `${declaration};?`, parts: [expression] }
        : { text: `__hrp${index}__`, pattern: `__hrp${index}__`, parts: [expression] }
    )
    css += text.slice(from, at) + marks[index].text
    from = at + 1
    expression += 1
  }

  return { marks, css: css + text.slice(from) }
}

/** Splits printed CSS back at its placeholders; null when one of them is not there exactly once. */
function restore(code, marks) {
  const pieces = code.split(new RegExp(`(${marks.map(mark => mark.pattern).join('|') || '(?!)'})`))
  const order = pieces.filter((_, index) => index % 2).map(piece => Number(/\d+/.exec(piece)[0]))

  return order.length === marks.length && new Set(order).size === marks.length ? { statics: pieces.filter((_, index) => index % 2 === 0), order } : null
}

export async function minifyTemplate(esbuild, statics, label) {
  const { marks, css } = placeholders(statics, label)
  const result = await esbuild.transform(css, { loader: 'css', minifyWhitespace: true, charset: 'utf8', lineLimit: 200, sourcefile: label, logLevel: 'silent' })

  if (result.warnings.length) {
    throw new Error(`${label}: the CSS minifier warns: ${result.warnings.map(warning => warning.text).join('; ')}`)
  }

  const restored = restore(result.code.trimEnd(), marks)

  if (!restored) {
    throw new Error(`${label}: an interpolation did not survive CSS minification exactly once; write it as a whole value, name or declaration`)
  }

  return { statics: restored.statics, marks: restored.order.map(index => marks[index]) }
}

/** The module's source with every untagged template literal's CSS minified. */
export async function minifyCssModule(esbuild, ts, text, label) {
  const file = ts.createSourceFile(label, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS)
  let out = text

  for (const node of templatesOf(ts, file).reverse()) {
    const spans = ts.isTemplateExpression(node) ? node.templateSpans : []
    const statics = ts.isTemplateExpression(node) ? [node.head.text, ...spans.map(span => span.literal.text)] : [node.text]
    const expressions = spans.map(span => span.expression.getText(file))
    const { statics: minified, marks } = await minifyTemplate(esbuild, statics, `${label}:${file.getLineAndCharacterOfPosition(node.getStart(file)).line + 1}`)
    const render = parts => parts.map(part => (typeof part === 'number' ? `\${${expressions[part]}}` : escapeTemplate(part))).join('')
    const body = minified.map((piece, index) => (index ? render(marks[index - 1].parts) : '') + escapeTemplate(piece)).join('')

    out = `${out.slice(0, node.getStart(file))}\`${body}\`${out.slice(node.end)}`
  }

  return out
}

export const cssMinify = ts => ({
  name: 'css-minify',
  setup(build) {
    build.onLoad({ filter: CSS_MODULE }, async ({ path: file }) => ({
      contents: await minifyCssModule(build.esbuild, ts, await readFile(file, 'utf8'), path.relative(process.cwd(), file)),
      loader: 'js'
    }))
  }
})
