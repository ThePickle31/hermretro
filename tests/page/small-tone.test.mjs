import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { sourceFiles } from '../../tools/bundle/lint.mjs'
import { findModules, MISSING_HINT } from '../../tools/bundle/node-modules.mjs'
import { registerAliases } from './aliases.mjs'

registerAliases()

const { Small, Facts } = await import('#shared/ui/text.jsx')
const { JSDOM } = await import('jsdom')
const { PAGES } = await import('#pages/index.js')
const { composeStyles } = await import('#app/style.js')
const { DeviceSoftwareBody } = await import('#app/setup/hardware-steps.js')

test('small print stays readable and an unsupported device uses the warning colour', () => {
  assert.equal(Small({ children: 'plain' }).props.className, 'cs-small')
  assert.equal(Small({ children: 'plain', tone: 'unknown' }).props.className, 'cs-small')
  const cli = { state: 'unsupported', detail: 'Unavailable' }
  const warning = DeviceSoftwareBody({ status: { data: { deps: { device_cli: cli } } }, step: {} })
  assert.equal(warning.type, Small)
  assert.equal(Small(warning.props).props.className, 'cs-small cs-warn')
  assert.equal(Small(warning.props).props.children, cli.detail)
})

test('the page stylesheet defines real warning, error and success colours', t => {
  const dom = new JSDOM(`<!doctype html><style>${composeStyles(PAGES)}</style>`)
  t.after(() => dom.window.close())
  const rules = [...dom.window.document.styleSheets[0].cssRules]

  for (const [tone, colour] of [['warn', 'yellow'], ['bad', 'red'], ['good', 'green']]) {
    const rule = rules.find(item => item.selectorText === `.cs-${tone}`)
    assert.equal(rule?.style.getPropertyValue('color'), `var(--ui-${colour})`, tone)
  }
})

test('JSX source renders through the same React runtime as the page', () => {
  const [term, detail] = Facts({ rows: [['version', '1.0']] }).props.children
  assert.deepEqual([term.type, term.key, term.props.children], ['dt', 't-version', 'version'])
  assert.deepEqual([detail.type, detail.key, detail.props.children], ['dd', 'd-version', '1.0'])
})

const modules = findModules(['typescript'])
if (!modules) throw new Error('TypeScript is missing. FIX: ' + MISSING_HINT)
const ts = createRequire(path.join(modules, 'package.json'))('typescript')

// Use TypeScript's own scopes and literal types so a shadowed constant cannot hide a typo.
// Only the current source is needed. Unknown props and spreads are not proof of a valid tone.
function invalidTones(text) {
  const options = { allowJs: true, checkJs: true, noResolve: true, noLib: true, strictNullChecks: true, jsx: ts.JsxEmit.Preserve }
  const source = ts.createSourceFile('caller.jsx', text, ts.ScriptTarget.Latest, true)
  const host = ts.createCompilerHost(options)
  host.getSourceFile = name => name === source.fileName ? source : undefined
  const checker = ts.createProgram([source.fileName], options, host).getTypeChecker()
  const problems = []

  function nameOf(node) {
    if (ts.isPropertyAccessExpression(node)) return node.name.text
    if (!ts.isIdentifier(node)) return null
    const declaration = checker.getSymbolAtLocation(node)?.declarations?.[0]
    return declaration && ts.isImportSpecifier(declaration) ? declaration.propertyName?.text ?? node.text : node.text
  }

  function valid(type) {
    if (type.isUnion()) return type.types.every(valid)
    return Boolean(type.flags & (ts.TypeFlags.Null | ts.TypeFlags.Undefined)) || (type.isStringLiteral() && type.value === 'warn')
  }

  function check(prop) {
    if (!ts.isJsxAttribute(prop) && !ts.isPropertyAssignment(prop) && !ts.isShorthandPropertyAssignment(prop)) return false
    if (ts.isComputedPropertyName(prop.name)) return false
    if (prop.name.text !== 'tone') return true
    const value = ts.isShorthandPropertyAssignment(prop) ? prop.name : prop.initializer
    const expression = value && ts.isJsxExpression(value) ? value.expression : value
    return expression && valid(checker.getTypeAtLocation(expression))
  }

  function visit(node) {
    let props
    if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && nameOf(node.tagName) === 'Small') {
      props = node.attributes.properties
    } else if (ts.isCallExpression(node) && ['jsx', 'jsxs', 'jsxDEV', 'createElement'].includes(nameOf(node.expression))) {
      const [component, value] = node.arguments
      if (component && nameOf(component) === 'Small' && value && value.kind !== ts.SyntaxKind.NullKeyword) {
        props = ts.isObjectLiteralExpression(value) ? value.properties : [value]
      }
    }
    if (props && !props.every(check)) problems.push(source.getLineAndCharacterOfPosition(node.getStart()).line + 1)
    ts.forEachChild(node, visit)
  }

  visit(source)
  return problems
}

test('the Small caller check catches JSX and factory aliases, shadowed tones and unchecked props', () => {
  const source = `import { Small as Note, Chip } from '#shared/ui/text.jsx'
import { jsx as element } from '#sdk'
const tone = 'warn'
const a = <Note tone={tone}><Chip tone="good" /></Note>
const b = <Note tone="warning" />
const c = element(Note, { tone: 'bad' })
function nested(tone) { return <Note tone={tone} /> }
const d = React.createElement(Note, { tone: flag ? 'warn' : undefined })
const e = <Note {...props} />
const f = jsxs(Note, props)
const g = jsxDEV(Note, { tone: 'warn' })
const h = <Note />
const i = <Small tone="bad">Small print</Small>
const j = createElement(Note, unknown.props)`
  assert.deepEqual(invalidTones(source), [5, 6, 7, 9, 10, 13, 14])
})

test('every Small caller in JS and JSX leaves the tone plain or uses warn', () => {
  const root = fileURLToPath(new URL('../../page/', import.meta.url))
  const problems = []
  for (const file of sourceFiles(root).filter(name => /\.jsx?$/.test(name))) {
    const text = readFileSync(path.join(root, file), 'utf8')
    if (/\bSmall\b/.test(text)) {
      for (const line of invalidTones(text)) problems.push(file + ':' + line)
    }
  }
  assert.deepEqual(problems, [], 'Small accepts only warn or no tone')
})
