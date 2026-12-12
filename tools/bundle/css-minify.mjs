/**
 * The page's CSS is written readable in `*.css.js` template literals; the bundle carries it minified. Each `${...}`
 * is swapped for a placeholder esbuild's CSS printer keeps (a whole declaration where one stands, a name anywhere
 * else), the static text loses its comments and spare whitespace (every token stays as written), and the
 * placeholders are swapped back. A placeholder lost or repeated, or a warning from esbuild, fails the build rather
 * than ship CSS that means something else.
 */
import { readFile } from 'node:fs/promises'
import path from 'node:path'

export const CSS_MODULE = /\.css\.js$/

const name = index => `__hrp${index}__`
const declaration = index => `--hrp${index}:0;`
const AFTER_DECLARATION = /(?:^|[{;])\s*$/
const BEFORE_DECLARATION = /^(?!\s*:)(?:\s|}|$)/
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

function placeholders(statics) {
  const marks = statics.slice(1).map((_, index) => (AFTER_DECLARATION.test(statics[index]) && BEFORE_DECLARATION.test(statics[index + 1]) ? { text: declaration(index), lone: true } : { text: name(index), lone: false }))
  const css = statics.map((text, index) => (index ? marks[index - 1].text : '') + text).join('')

  return { marks, css }
}

/** Splits minified CSS back at its placeholders; null when one of them is not there exactly once. */
function restore(code, marks) {
  const patterns = marks.map((mark, index) => (mark.lone ? `--hrp${index}:0;?` : name(index)))
  const pieces = code.split(new RegExp(`(${patterns.join('|') || '(?!)'})`))
  const order = pieces.filter((_, index) => index % 2).map(piece => Number(/\d+/.exec(piece)[0]))

  return order.length === marks.length && new Set(order).size === marks.length ? { statics: pieces.filter((_, index) => index % 2 === 0), order } : null
}

export async function minifyTemplate(esbuild, statics, label) {
  const { marks, css } = placeholders(statics)
  const result = await esbuild.transform(css, { loader: 'css', minifyWhitespace: true, charset: 'utf8', lineLimit: 200, sourcefile: label, logLevel: 'silent' })

  if (result.warnings.length) {
    throw new Error(`${label}: the CSS minifier warns: ${result.warnings.map(warning => warning.text).join('; ')}`)
  }

  const restored = restore(result.code.trimEnd(), marks)

  if (!restored) {
    throw new Error(`${label}: an interpolation did not survive CSS minification exactly once; write it as a whole value, name or declaration`)
  }

  return restored
}

/** The module's source with every untagged template literal's CSS minified. */
export async function minifyCssModule(esbuild, ts, text, label) {
  const file = ts.createSourceFile(label, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS)
  let out = text

  for (const node of templatesOf(ts, file).reverse()) {
    const spans = ts.isTemplateExpression(node) ? node.templateSpans : []
    const statics = ts.isTemplateExpression(node) ? [node.head.text, ...spans.map(span => span.literal.text)] : [node.text]
    const expressions = spans.map(span => span.expression.getText(file))
    const { statics: minified, order } = await minifyTemplate(esbuild, statics, `${label}:${file.getLineAndCharacterOfPosition(node.getStart(file)).line + 1}`)
    const body = minified.map((piece, index) => (index ? `\${${expressions[order[index - 1]]}}` : '') + escapeTemplate(piece)).join('')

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
