import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { ALIASES, artDataUrl, EXTERNAL } from '../../tools/bundle/bundle.mjs'
import { cssMinify, minifyCssModule } from '../../tools/bundle/css-minify.mjs'
import { findModules, MISSING_HINT } from '../../tools/bundle/node-modules.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const modules = findModules(['esbuild', 'typescript'])
if (!modules) throw new Error(`esbuild or typescript is missing. FIX: ${MISSING_HINT}`)
const require = createRequire(path.join(modules, 'package.json'))
const esbuild = require('esbuild')
const ts = require('typescript')

const minified = text => minifyCssModule(esbuild, ts, text, 'test.css.js')
const evaluate = async code => import(`data:text/javascript,${encodeURIComponent(code)}`)
const canonical = async css => (await esbuild.transform(css, { loader: 'css', minify: true, charset: 'utf8' })).code
const sameCss = async source => {
  const [before, after] = await Promise.all([source, await minified(source)].map(evaluate))

  assert.equal(await canonical(after.CSS), await canonical(before.CSS))
}
const alias = Object.fromEntries(Object.entries(ALIASES).map(([name, target]) => [name, `./${target}`]))

test('a template is minified and each interpolation kept, as a value, a name or a whole declaration', async () => {
  const source = [
    "const MONO = \"'JetBrains Mono', monospace\"",
    "const PAD = 'padding: 4px; margin: 0;'",
    'const H = 50',
    "const KIND = 'tag'",
    "const PROP = 'color'",
    'export const CSS = `',
    '.a { font: 700 12px ${MONO}; height: ${H}px; }',
    '.b-${KIND} > .c { ${PAD} border: 0; }',
    '.d { ${PROP}: red !important; -webkit-user-select: none; user-select: none; }',
    '.e { ${PAD} }',
    '`'
  ].join('\n')
  const out = await minified(source)

  assert.match(out, /`\.a\{font:700 12px \$\{MONO\};height:\$\{H\}px\}/)
  assert.match(out, /\.b-\$\{KIND\}>\.c\{\$\{PAD\}border:0\}/)
  assert.match(out, /\.d\{\$\{PROP\}:red!important;-webkit-user-select:none;user-select:none\}/)
  assert.match(out, /\.e\{\$\{PAD\}\}`/)
  assert.equal(await canonical((await evaluate(out)).CSS), await canonical((await evaluate(source)).CSS))
})

test('an interpolation in a quoted string or url keeps its quotes', async () => {
  await sameCss([
    'const IMAGE = "/art/cover image.png"',
    'const LABEL = \'Press "A"\'',
    'export const CSS = `.a { background-image: url("${IMAGE}"); } .b::before { content: \'${LABEL} or ${LABEL}\'; }`'
  ].join('\n'))
})

test('an interpolated declaration keeps the semicolon after it, and a comment before it changes nothing', async () => {
  await sameCss([
    "const BORDER = 'border: 0'",
    "const GLASS = 'background: red; opacity: .5;'",
    'export const CSS = `.a { ${BORDER} ; color: red; } .b { /* glass */ ${GLASS} border-radius: 2px; }`'
  ].join('\n'))
})

test('declaration interpolations side by side stay declarations', async () => {
  await sameCss([
    "const GLASS = 'background: red; opacity: .5;'",
    "const PAD = 'padding: 4px; margin: 0;'",
    'export const CSS = `.a { ${GLASS} ${PAD} } .b { ${GLASS}${PAD} color: red; }`'
  ].join('\n'))
})

test('interpolations side by side in a selector stay one name', async () => {
  await sameCss([
    "const PREFIX = 'cs-'",
    "const KIND = 'tile'",
    'export const CSS = `${PREFIX}${KIND} { color: red; } @media (min-width: 1px) { .${PREFIX}${KIND} .x { color: blue; } ${PREFIX}${KIND} { margin: 0; } }`'
  ].join('\n'))
})

test('a comment with an emoji before a declaration interpolation changes nothing', async () => {
  await sameCss("const GLASS = 'background: red; opacity: .5;'\nexport const CSS = `.c { /* \u{1f579} */ ${GLASS} }`")
})

test('an interpolation the minifier would lose fails instead of shipping', async () => {
  await assert.rejects(minified("const X = 'a'\nexport const CSS = `.a { color: red; } ${X}`"), /CSS minifier warns/)
  await assert.rejects(minified("const X = 'a'\nexport const CSS = `.a {} .b { color: x }/* ${X} */`"), /inside a CSS comment/)
  await assert.rejects(minified("const X = 'a'\nexport const CSS = `.a::before { content: '__hrp0__'; } .b { color: ${X} }`"), /placeholder spelling/)
})

test('backslashes, backticks and dollar signs in the CSS stay as written', async () => {
  const source = "export const CSS = `.a::before { content: '\\\\2014 \\` $\\{x}'; }`"
  const out = await minified(source)

  assert.equal(await canonical((await evaluate(out)).CSS), await canonical((await evaluate(source)).CSS))
})

test('every CSS module the bundle loads means the same once minified', async () => {
  const loaded = await esbuild.build({ absWorkingDir: root, entryPoints: ['page/index.js'], bundle: true, format: 'esm', external: EXTERNAL, write: false, metafile: true, logLevel: 'silent', alias, plugins: [artDataUrl] })
  const files = Object.keys(loaded.metafile.inputs).filter(file => file.endsWith('.css.js'))
  const contents = files.map((file, index) => `export * as m${index} from './${file}'`).join('\n')
  const build = plugins =>
    esbuild.build({
      absWorkingDir: root,
      stdin: { contents, resolveDir: root, loader: 'js' },
      bundle: true,
      format: 'esm',
      write: false,
      logLevel: 'silent',
      alias,
      plugins: [artDataUrl, ...plugins]
    })
  const [before, after] = await Promise.all([build([]), build([cssMinify(ts)])])
  const [original, small] = await Promise.all([before, after].map(result => evaluate(result.outputFiles[0].text)))
  let strings = 0

  for (const [index, file] of files.entries()) {
    for (const [name, value] of Object.entries(original[`m${index}`]).filter(([, value]) => typeof value === 'string')) {
      strings += 1
      assert.equal(await canonical(small[`m${index}`][name]), await canonical(value), `${file} ${name}`)
      assert.ok(small[`m${index}`][name].length < value.length, `${file} ${name} is not smaller`)
    }
  }

  assert.ok(strings >= files.length)
})

test('the built bundle carries minified CSS', () => {
  const bundle = readFileSync(path.join(root, 'desktop/plugin.js'), 'utf8')

  assert.match(bundle, /\.cs-mono\{font-family:\$\{/)
  assert.doesNotMatch(bundle, /\.cs-mono \{ font-family: /)
  assert.doesNotMatch(bundle, /\.cs-fr \{ color:var\(--ui-text-primary\); /)
})
