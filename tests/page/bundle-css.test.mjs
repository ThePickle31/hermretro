import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { ALIASES, artDataUrl } from '../../tools/bundle/bundle.mjs'
import { cssMinify, minifyCssModule } from '../../tools/bundle/css-minify.mjs'
import { sourceFiles } from '../../tools/bundle/lint.mjs'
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

test('an interpolation the minifier would lose fails instead of shipping', async () => {
  await assert.rejects(minified("const X = 'a'\nexport const CSS = `.a { color: red; } ${X}`"), /CSS minifier warns/)
  await assert.rejects(minified("const X = 'a'\nexport const CSS = `.a {} .b { color: x }/* ${X} */`"), /did not survive/)
})

test('backslashes, backticks and dollar signs in the CSS stay as written', async () => {
  const source = "export const CSS = `.a::before { content: '\\\\2014 \\` $\\{x}'; }`"
  const out = await minified(source)

  assert.equal(await canonical((await evaluate(out)).CSS), await canonical((await evaluate(source)).CSS))
})

test('every CSS module of the page means the same once minified', async () => {
  const files = sourceFiles(path.join(root, 'page')).filter(file => file.endsWith('.css.js'))
  const contents = files.map((file, index) => `export * as m${index} from './page/${file}'`).join('\n')
  const build = plugins =>
    esbuild.build({
      absWorkingDir: root,
      stdin: { contents, resolveDir: root, loader: 'js' },
      bundle: true,
      format: 'esm',
      write: false,
      logLevel: 'silent',
      alias: Object.fromEntries(Object.entries(ALIASES).map(([alias, target]) => [alias, `./${target}`])),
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
