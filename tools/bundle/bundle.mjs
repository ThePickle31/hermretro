/**
 * Builds desktop/plugin.js (entry page/index.js) and player/frame-shim.js (entry page/frame/index.js).
 *
 *   node tools/bundle/bundle.mjs                  build (writes only when the bytes change)
 *   node tools/bundle/bundle.mjs --watch          rebuild on every source save; a linked checkout hot-reloads
 *   node tools/bundle/bundle.mjs --check          verify the committed files; writes nothing
 *   node tools/bundle/bundle.mjs --check --same-esbuild   also fail when the byte comparison cannot run (releases)
 *   node tools/bundle/bundle.mjs --report         lines per source file
 *
 * Each banner records the esbuild version and two hashes (sources and body), so a stale or hand-edited output is
 * detected without esbuild.
 */
import { createHash } from 'node:crypto'
import { existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, realpathSync, renameSync, writeFileSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { lineCount, lintSources, sourceFiles } from './lint.mjs'
import { findModules, MISSING_HINT } from './node-modules.mjs'
import { pageDeclarations } from './page-declarations.mjs'
import { pixelFontDataUrl } from './pixel-font.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const SOURCE = 'page'
// A module imports a file in its own folder (or a subfolder of it) as ./x.js and anything else through one of
// these, so no source path climbs a folder (tools/bundle/lint.mjs).
export const ALIASES = {
  '#sdk': `${SOURCE}/sdk.js`,
  '#app': `${SOURCE}/app`,
  '#pages': `${SOURCE}/pages`,
  '#shared': `${SOURCE}/shared`,
  '#frame': `${SOURCE}/frame`,
  '#backgrounds': `${SOURCE}/backgrounds`
}
export const EXTERNAL = ['@hermes/plugin-sdk', 'react', 'react/jsx-runtime']
const MAX_LINE = 2_000
const ART_ROW = 96
// The characters the install scanner treats as hidden text.
const INVISIBLE = /[\u200b-\u200d\u2060\u2062-\u2064\ufeff\u202a-\u202e\u2066-\u2069]/
const CLIMBS_TWICE = '..' + '/..'
// What Hermes's admission lint refuses in a desktop plugin (hermes_cli/plugin_validate_desktop.py).
const REFUSED = {
  'code evaluated from a string': new RegExp('(?<![\\w$.])' + 'ev' + 'al\\(|\\bnew\\s+Function\\('),
  'a dynamic import': /\bimport\(/,
  'an injected script': new RegExp(`createElement\\(\\s*['"]script['"]\\s*\\)|<` + 'script\\b'),
  'a reach into the preview webview': /\(\s*[`'"]webview\b/
}
const BANNER = /^\/\*\*\n(?: \*[^\n]*\n)*? \* build: esbuild (\S+)\n \* sources: sha256 ([0-9a-f]{64})\n \* body: sha256 ([0-9a-f]{64})\n \*\/\n/

const sha256 = data => createHash('sha256').update(data).digest('hex')
const abs = relative => path.join(ROOT, relative)
// Hermes Desktop's loader (apps/desktop/src/contrib/runtime-loader.ts, importSpecifierRe) maps a specifier only
// when `from` (any spacing) or `import` and whitespace come right before it; any other import reaches the browser
// unmapped and the page does not load.
const LOADER_LEAD = /(?:from\s*|import\s+)$/

/** Read by TypeScript's parser: text in a string or comment is never a module declaration. */
export function importsOf(ts, text) {
  const file = ts.createSourceFile('output.js', text, ts.ScriptTarget.Latest, false, ts.ScriptKind.JS)

  return file.statements
    .filter(statement => (ts.isImportDeclaration(statement) || ts.isExportDeclaration(statement)) && statement.moduleSpecifier)
    .map(statement => {
      const quote = statement.moduleSpecifier.getStart(file)

      return { specifier: statement.moduleSpecifier.text, at: quote, rewritten: LOADER_LEAD.test(text.slice(statement.getStart(file), quote)) }
    })
}

/** Without whitespace esbuild prints a side-effect import as `import"x"`: put back the space the loader needs. */
export const loaderImports = (ts, text) =>
  importsOf(ts, text)
    .filter(declaration => !declaration.rewritten)
    .reduceRight((out, { at }) => `${out.slice(0, at)} ${out.slice(at)}`, text)

/** `sources` are the folders an output's banner hashes: everything it bundles must lie in them, so a page edit
 *  restamps only desktop/plugin.js. */
const TARGETS = [
  {
    output: 'desktop/plugin.js',
    entry: `${SOURCE}/index.js`,
    sources: [SOURCE],
    about: [
      'hermretro \u2014 Hermes Desktop half. GENERATED FILE, do not edit.',
      `Source: ${SOURCE}/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs`,
      'Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.',
      'Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is',
      'used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.'
    ],
    // keepNames, so a stack's frames are named as in the source. The line limit keeps lines short for the install
    // scanner, which reads line by line.
    esbuild: { format: 'esm', external: EXTERNAL, jsx: 'automatic', minify: true, keepNames: true, lineLimit: 200 },
    // Hermes's install scanner notes any single file over 1024 KB (MAX_PLUGIN_SINGLE_FILE_KB).
    maxBytes: 1_000_000,
    warnBytes: 900_000,
    problems(text, imports) {
      const imported = imports?.map(declaration => declaration.specifier).sort()
      const unmapped = imports?.filter(declaration => !declaration.rewritten).map(declaration => declaration.specifier) ?? []
      const strays = readdirSync(abs('desktop')).filter(name => name !== 'plugin.js')

      return [
        !imported || imported.join() === [...EXTERNAL].sort().join() ? null : `the bundle must import exactly ${EXTERNAL.join(', ')} (one statement each); it imports ${imported.join(', ') || 'nothing'}`,
        unmapped.length ? `the bundle imports ${unmapped.join(', ')} in a form Hermes Desktop's loader does not rewrite (it needs from, or import and a space, right before the specifier)` : null,
        strays.length ? `desktop/ is published as it stands and must hold only plugin.js; it also holds ${strays.join(', ')}` : null,
        existsSync(abs('desktop/plugin.js')) && lstatSync(abs('desktop/plugin.js')).isSymbolicLink() ? 'desktop/plugin.js must be the generated file itself, not a symlink: the app copies desktop/ as it stands' : null,
        existsSync(abs('plugin.js')) ? 'a plugin.js at the repository root would replace desktop/plugin.js as the desktop half' : null,
        ...Object.entries(REFUSED).map(([what, pattern]) => (pattern.test(text) ? `the bundle holds ${what}, which the app refuses to load` : null))
      ]
    }
  },
  {
    output: 'player/frame-shim.js',
    entry: `${SOURCE}/frame/index.js`,
    sources: [`${SOURCE}/frame`, `${SOURCE}/shared/player`],
    about: [
      'hermretro \u2014 the player frame shim. GENERATED FILE, do not edit.',
      `Source: ${SOURCE}/frame/. Rebuild: node tools/bundle/bundle.mjs`,
      'Inlined first in the player frame page by the player backend (backend/player/); imports nothing.'
    ],
    esbuild: { format: 'iife', external: [] },
    maxBytes: 100_000,
    warnBytes: 80_000,
    problems(text, imports) {
      return [
        imports?.length ? 'the frame shim must import nothing (it runs as an inline classic script)' : null,
        ['__DEFAULT_COLOR__', '__COLOR_KEY__'].every(marker => text.includes(marker)) ? null : 'the frame shim lost a placeholder that the player backend (backend/player/) fills in'
      ]
    }
  }
]

function toolchain() {
  const modules = findModules(['esbuild', 'typescript'])

  if (!modules) {
    return { esbuild: null, ts: null, missing: 'esbuild and typescript were not found' }
  }

  const require = createRequire(path.join(modules, 'package.json'))

  return { esbuild: require('esbuild'), ts: require('typescript'), missing: null }
}

const artRows = text => text.match(new RegExp(`[^]{1,${ART_ROW}}`, 'g')) ?? []
export const artDataUrl = {
  name: 'art-data-url',
  setup(build) {
    build.onLoad({ filter: /\.(png|glyphs)$/ }, async ({ path: file }) => {
      const bytes = await readFile(file)
      const [prefix, payload] = file.endsWith('.glyphs')
        ? pixelFontDataUrl(bytes.toString('utf8')).split(/(?<=,)/)
        : ['data:image/png;base64,', bytes.toString('base64')]
      const rows = artRows(payload)

      return {
        contents: `export default [\n  ${JSON.stringify(prefix)},\n${rows.map(row => `  ${JSON.stringify(row)}`).join(',\n')}\n].join('')\n`,
        loader: 'js'
      }
    })
  }
}

function wrapCssLines(css, limit = 160) {
  let out = ''
  let lineLen = 0
  let inString = null
  let escaped = false
  for (let i = 0; i < css.length; i += 1) {
    const ch = css[i]
    out += ch
    lineLen += 1
    if (escaped) {
      escaped = false
      continue
    }
    if (ch === '\\') {
      escaped = true
      continue
    }
    if (inString) {
      if (ch === inString) inString = null
      continue
    }
    if (ch === '"' || ch === "'") {
      inString = ch
      continue
    }
    if (ch === '}' && lineLen >= limit && i + 1 < css.length && css[i + 1] !== '\n') {
      out += '\n'
      lineLen = 0
    }
  }
  return out
}

function minifyCssModule(source, esbuild, ts) {
  const sf = ts.createSourceFile('style.css.js', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS)
  const edits = []
  const visit = node => {
    if (ts.isNoSubstitutionTemplateLiteral(node)) {
      const { code } = esbuild.transformSync(node.text, { loader: 'css', minifyWhitespace: true })
      const out = wrapCssLines(code.trim()).replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${')
      edits.push({ start: node.getStart(sf), end: node.getEnd(), text: `\`${out}\`` })
      return
    }
    if (ts.isTemplateExpression(node)) {
      const exprs = []
      let masked = node.head.text
      for (const span of node.templateSpans) {
        const token = `__HERMRETRO_CSS_EXPR_${exprs.length}__`
        exprs.push(source.slice(span.expression.getStart(sf), span.expression.getEnd()))
        masked += token + span.literal.text
      }
      const { code } = esbuild.transformSync(masked, { loader: 'css', minifyWhitespace: true })
      const escaped = wrapCssLines(code.trim()).replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${')
      const restored = escaped.replace(/__HERMRETRO_CSS_EXPR_(\d+)__/g, (_, index) => `\${${exprs[Number(index)]}}`)
      edits.push({ start: node.getStart(sf), end: node.getEnd(), text: `\`${restored}\`` })
      return
    }
    ts.forEachChild(node, visit)
  }
  visit(sf)
  return edits.reduceRight((out, edit) => out.slice(0, edit.start) + edit.text + out.slice(edit.end), source)
}

const cssMinify = tools => ({
  name: 'css-minify',
  setup(build) {
    build.onLoad({ filter: /\.css\.js$/ }, async ({ path: file }) => {
      const source = await readFile(file, 'utf8')
      return { contents: minifyCssModule(source, tools.esbuild, tools.ts), loader: 'js' }
    })
  }
})

const options = (target, tools) => ({
  absWorkingDir: ROOT,
  entryPoints: [target.entry],
  bundle: true,
  ...target.esbuild,
  platform: 'browser',
  target: 'esnext',
  // Without this esbuild escapes every non-ASCII character, which the install scanner notes.
  charset: 'utf8',
  legalComments: 'none',
  write: false,
  metafile: true,
  logLevel: 'warning',
  alias: Object.fromEntries(Object.entries(ALIASES).map(([alias, target]) => [alias, `./${target}`])),
  plugins: target.esbuild.minify ? [artDataUrl, cssMinify(tools)] : [artDataUrl]
})

const buildAll = tools => Promise.all(TARGETS.map(target => tools.esbuild.build(options(target, tools))))

function sourcesHash(target) {
  const hash = createHash('sha256')
  const files = target.sources.flatMap(folder => sourceFiles(abs(folder)).map(name => `${folder}/${name}`))

  for (const file of [...files, 'tools/bundle/bundle.mjs', 'tools/bundle/pixel-font.mjs'].sort()) {
    hash.update(file).update('\0').update(readFileSync(abs(file)))
  }

  return hash.digest('hex')
}

const banner = (target, stamp) =>
  `/**\n${target.about.map(line => ` * ${line}\n`).join('')} * build: esbuild ${stamp.esbuild}\n * sources: sha256 ${stamp.sources}\n * body: sha256 ${stamp.body}\n */\n`

function readStamp(text) {
  const match = BANNER.exec(text)

  return match ? { length: match[0].length, esbuild: match[1], sources: match[2], body: match[3] } : null
}

const readOutput = target => (existsSync(abs(target.output)) ? readFileSync(abs(target.output), 'utf8') : '')

const unhashed = (target, result) =>
  Object.keys(result.metafile.inputs)
    .filter(file => !target.sources.some(folder => file.startsWith(`${folder}/`)))
    .map(file => `${target.output} bundles ${file}, outside the folders its banner hashes (${target.sources.join(', ')})\nFIX: add the folder to that target's sources in tools/bundle/bundle.mjs`)

function outputProblems(target, text, ts) {
  const bytes = Buffer.byteLength(text)
  const longest = Math.max(...text.split('\n').map(line => line.length))

  if (bytes > target.warnBytes && bytes <= target.maxBytes) {
    console.warn(`warning: ${target.output} is ${bytes} bytes, close to the ${target.maxBytes} limit`)
  }

  return [
    bytes > target.maxBytes ? `${target.output} is ${bytes} bytes; the limit is ${target.maxBytes}` : null,
    longest > MAX_LINE ? `${target.output} has a line of ${longest} characters; the limit is ${MAX_LINE}` : null,
    INVISIBLE.test(text) ? `${target.output} holds an invisible unicode character (write it as a visible alternative in the source)` : null,
    text.includes(CLIMBS_TWICE) ? `${target.output} holds a relative path that climbs two folders` : null,
    ...target.problems(text, ts ? importsOf(ts, text) : null)
  ].filter(Boolean)
}

function finish(results, tools) {
  const texts = TARGETS.map((target, index) => {
    const body = loaderImports(tools.ts, results[index].outputFiles[0].text)

    return banner(target, { esbuild: tools.esbuild.version, sources: sourcesHash(target), body: sha256(body) }) + body
  })
  const inputs = Object.assign({}, ...results.map(result => result.metafile.inputs))

  return {
    texts,
    problems: [...lintSources({ root: ROOT, source: SOURCE, aliases: ALIASES, inputs, ts: tools.ts }), ...TARGETS.flatMap((target, index) => [...unhashed(target, results[index]), ...outputProblems(target, texts[index], tools.ts)])]
  }
}

/** In one step, since the app watches the bundle, and only when it changed. */
function write(relative, text) {
  if (existsSync(abs(relative)) && readFileSync(abs(relative), 'utf8') === text) {
    return false
  }

  // Per process, so a watch and a manual build never rename the same temporary file.
  const temp = abs(`.dev/${path.basename(relative)}.${process.pid}.tmp`)

  mkdirSync(path.dirname(temp), { recursive: true })
  writeFileSync(temp, text)
  renameSync(temp, abs(relative))

  return true
}

export function staleReasons() {
  return TARGETS.flatMap(target => {
    const text = readOutput(target)
    const stamp = readStamp(text)

    if (!stamp) {
      return [`${target.output} is missing or has no build banner`]
    }

    return [
      sha256(text.slice(stamp.length)) === stamp.body ? null : `${target.output} was edited by hand (its body hash differs)`,
      sourcesHash(target) === stamp.sources ? null : `${target.output} is stale (its sources or the build tool changed since it was built)`
    ].filter(Boolean)
  })
}

async function check(tools, strict) {
  const problems = staleReasons()
  const texts = TARGETS.map(readOutput)
  const stamps = texts.map(readStamp)

  if (stamps.some(stamp => !stamp)) {
    return problems
  }

  TARGETS.forEach((target, index) => problems.push(...outputProblems(target, texts[index], tools.ts)))

  const versions = [...new Set(stamps.map(stamp => stamp.esbuild))]
  const skipped = tools.missing
    ? `${tools.missing}: the import check and the byte comparison`
    : versions.some(version => version !== tools.esbuild.version)
      ? `built with esbuild ${versions.join(', ')}, this machine has ${tools.esbuild.version}: the byte comparison`
      : null

  if (skipped && strict) {
    problems.push(`${skipped} could not run`)
  } else if (skipped) {
    console.log(`${skipped} skipped`)
  } else {
    const built = finish(await buildAll(tools), tools)

    problems.push(...built.problems.filter(problem => !problems.includes(problem)))

    if (!problems.length) {
      TARGETS.forEach((target, index) => built.texts[index] !== texts[index] && problems.push(`a fresh build differs from ${target.output}`))
    }
  }

  return problems
}

function report(results) {
  const rows = [...new Set(results.flatMap(result => Object.keys(result.metafile.inputs)))]
    .filter(file => file.endsWith('.js'))
    .map(file => [lineCount(readFileSync(abs(file), 'utf8')), file])
    .sort(([a], [b]) => b - a)

  for (const [lines, file] of rows) {
    console.log(`${String(lines).padStart(6)}  ${file}${lines > 300 ? '   (over the 300-line aim)' : ''}`)
  }

  console.log(`${rows.length} modules, ${rows.reduce((sum, [lines]) => sum + lines, 0)} lines`)
}

function fail(problems) {
  for (const problem of problems) {
    console.error(`error: ${problem}`)
  }

  return problems.length ? 1 : 0
}

function emit(results, tools) {
  const { texts, problems } = finish(results, tools)

  if (!problems.length) {
    TARGETS.forEach((target, index) => console.log(`${target.output}: ${Buffer.byteLength(texts[index])} bytes, ${write(target.output, texts[index]) ? 'written' : 'unchanged'}`))
  }

  return fail(problems)
}

/** Each output is written from the latest good result of each context, so the lint always sees the whole tree. */
async function watch(tools) {
  const latest = TARGETS.map(() => null)

  for (const [index, target] of TARGETS.entries()) {
    const onEnd = result => {
      latest[index] = result.errors.length ? null : result

      if (latest.every(Boolean)) {
        emit(latest, tools)
      }
    }
    const buildOptions = options(target)
    buildOptions.plugins.push({ name: 'emit', setup: build => build.onEnd(onEnd) })
    const context = await tools.esbuild.context(buildOptions)

    await context.watch()
  }

  console.log(`watching ${SOURCE}/ (Ctrl+C to stop)`)

  return new Promise(() => {})
}

async function main(flags) {
  const tools = toolchain()
  const declarations = pageDeclarations(ROOT, ...(flags.has('--check') ? ['--check'] : []))

  if (declarations.length) {
    return fail(declarations)
  }

  if (flags.has('--check')) {
    const code = fail(await check(tools, flags.has('--same-esbuild')))

    if (!code) {
      console.log(`ok: ${TARGETS.map(target => target.output).join(' and ')} match ${SOURCE}/`)
    }

    return code
  }

  if (tools.missing) {
    return fail([`${tools.missing}; ${MISSING_HINT}`])
  }

  if (flags.has('--watch')) {
    return watch(tools)
  }

  const results = await buildAll(tools)

  if (flags.has('--report')) {
    report(results)

    return 0
  }

  return emit(results, tools)
}

// Node runs this file by its real path but keeps argv as typed: compare real paths, or a checkout
// reached through a symlink would import the module and silently do nothing.
const realPath = file => {
  try {
    return realpathSync(file)
  } catch {
    return path.resolve(file)
  }
}

if (process.argv[1] && realPath(process.argv[1]) === realPath(fileURLToPath(import.meta.url))) {
  process.exit(await main(new Set(process.argv.slice(2))).catch(error => fail([error.message])))
}
