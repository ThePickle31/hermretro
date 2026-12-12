// The page's import aliases (tools/bundle/bundle.mjs) for a test that imports page/ modules in Node: call
// registerAliases(), then import() them (static imports would load before the hook is in place). react, react-dom
// and jsdom come from tools/bundle/node-modules.mjs's folder: one copy each, shared by the test and the page.
// module.register, the fallback where Node lacks registerHooks, is deprecated since Node 26 (DEP0205).
import { readFileSync } from 'node:fs'
import module, { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { ALIASES } from '../../tools/bundle/bundle.mjs'
import { findModules } from '../../tools/bundle/node-modules.mjs'
import { pixelFontDataUrl } from '../../tools/bundle/pixel-font.mjs'

const here = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(here, '..', '..')
const PACKAGES = /^(react|react-dom|jsdom)(\/.*)?$/
let packages = null
let inside = false

export function resolve(specifier, context, next) {
  for (const [alias, target] of Object.entries(ALIASES)) {
    if (specifier === alias || specifier.startsWith(`${alias}/`)) {
      return next(pathToFileURL(path.join(root, target, specifier.slice(alias.length))).href, context)
    }
  }

  if (specifier === '@hermes/plugin-sdk') {
    return next(pathToFileURL(path.join(here, 'sdk-stub.mjs')).href, context)
  }

  // registerHooks' hooks also see require.resolve's own lookups: let those through untouched.
  if (PACKAGES.test(specifier) && !inside) {
    const modules = findModules(['react', 'react-dom', 'jsdom'])

    if (modules) {
      packages ??= createRequire(path.join(modules, 'package.json'))

      inside = true
      try {
        // Answered here, not through next(): CommonJS require calls (react-dom's) pass through these hooks too.
        return { url: pathToFileURL(packages.resolve(specifier)).href, shortCircuit: true }
      } finally {
        inside = false
      }
    }
  }

  return next(specifier, context)
}

// The bundle inlines images and the pixel font's `.glyphs` file as data URLs, and compiles `.jsx`; so does this.
let esbuildInstance = null

export function load(url, context, next) {
  if (url.startsWith('file:') && url.endsWith('.jsx')) {
    const modules = findModules(['esbuild'])
    if (modules) {
      esbuildInstance ??= createRequire(path.join(modules, 'package.json'))('esbuild')
      const { code } = esbuildInstance.transformSync(readFileSync(fileURLToPath(url), 'utf8'), { loader: 'jsx', jsx: 'automatic', jsxImportSource: '#sdk' })
      return { format: 'module', source: code, shortCircuit: true }
    }
  }

  if (url.startsWith('file:') && url.endsWith('.glyphs')) {
    const font = pixelFontDataUrl(readFileSync(fileURLToPath(url), 'utf8'))

    return { format: 'module', source: `export default '${font}'`, shortCircuit: true }
  }

  if (url.startsWith('file:') && (url.endsWith('.png') || url.endsWith('.svg'))) {
    const data = readFileSync(fileURLToPath(url)).toString('base64')
    const type = url.endsWith('.svg') ? 'image/svg+xml' : 'image/png'

    return { format: 'module', source: `export default 'data:${type};base64,${data}'`, shortCircuit: true }
  }

  return next(url, context)
}

export function registerAliases() {
  if (typeof module.registerHooks === 'function') {
    module.registerHooks({ resolve, load })
  } else {
    module.register(import.meta.url)
  }
}
