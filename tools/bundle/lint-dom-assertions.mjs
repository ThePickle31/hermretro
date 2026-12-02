// Node's equality failure formatter can walk jsdom and React graphs. Compare DOM identity as a boolean.
const ASSERT_MODULES = new Set(['node:assert/strict', 'node:assert', 'assert/strict', 'assert'])
const EQUALITY = new Set([
  'equal', 'strictEqual', 'deepEqual', 'deepStrictEqual',
  'notEqual', 'notStrictEqual', 'notDeepEqual', 'notDeepStrictEqual'
])
const DOM_CALLS = new Set([
  'closest', 'createElement', 'createElementNS', 'getElementById', 'getElementsByClassName', 'getElementsByTagName',
  'querySelector', 'querySelectorAll'
])
const DOM_MEMBERS = new Set([
  'activeElement', 'contentDocument', 'contentWindow', 'documentElement', 'firstElementChild', 'lastElementChild',
  'nextElementSibling', 'ownerDocument', 'parentElement', 'previousElementSibling'
])
const COLLECTION_LOOKUPS = new Set(['at', 'find', 'findLast'])

function memberName(node) {
  if (node?.type !== 'MemberExpression') return undefined

  return node.computed ? node.property.value : node.property.name
}

function binding(source, id) {
  if (id?.type !== 'Identifier') return undefined

  for (let scope = source.getScope(id); scope; scope = scope.upper) {
    const variable = scope.set.get(id.name)

    if (variable) return variable.defs.length === 1 ? variable.defs[0] : undefined
  }
}

function equalityCall(source, callee) {
  const member = callee.type === 'MemberExpression'
  const definition = binding(source, member ? callee.object : callee)

  if (definition?.type !== 'ImportBinding' || !ASSERT_MODULES.has(definition.parent.source.value)) return false

  return EQUALITY.has(member ? memberName(callee) : definition.node.imported?.name)
}

function initializer(definition) {
  if (definition?.type === 'Variable' && definition.parent.kind === 'const') return definition.node.init
}

function resultOf(definition) {
  const fn = definition?.type === 'FunctionName' ? definition.node : initializer(definition)

  if (fn?.type !== 'ArrowFunctionExpression' && fn?.type !== 'FunctionExpression' && fn?.type !== 'FunctionDeclaration') return undefined
  if (fn.body.type !== 'BlockStatement') return fn.body
  if (fn.body.body.length === 1 && fn.body.body[0].type === 'ReturnStatement') return fn.body.body[0].argument
}

function domValue(source, node, seen = new Set()) {
  if (!node || seen.has(node)) return false

  seen.add(node)

  switch (node.type) {
    case 'ChainExpression':
      return domValue(source, node.expression, seen)
    case 'CallExpression': {
      const method = memberName(node.callee)
      const arrayFrom = method === 'from' && node.callee.object.name === 'Array' && node.arguments.length === 1
      return DOM_CALLS.has(method)
        || (arrayFrom && domValue(source, node.arguments[0], seen))
        || (COLLECTION_LOOKUPS.has(method) && domValue(source, node.callee.object, seen))
        || domValue(source, resultOf(binding(source, node.callee)), seen)
    }
    case 'Identifier':
      return node.name === 'document' || node.name === 'window' || domValue(source, initializer(binding(source, node)), seen)
    case 'MemberExpression': {
      const name = memberName(node)
      return DOM_MEMBERS.has(name) || (name === 'document' && memberName(node.object) === 'window')
        || (node.computed && domValue(source, node.object, seen))
    }
    case 'SpreadElement':
      return domValue(source, node.argument, seen)
    case 'ArrayExpression':
      return node.elements.some(element => domValue(source, element, seen))
    default:
      return false
  }
}

export const domAssertions = {
  meta: {
    type: 'problem',
    schema: [],
    messages: { objectDiff: 'Compare DOM identity or presence as a boolean, or assert on a primitive property.' }
  },
  create(context) {
    const source = context.sourceCode

    return {
      CallExpression(node) {
        if (equalityCall(source, node.callee) && node.arguments.slice(0, 2).some(arg => domValue(source, arg))) {
          context.report({ node, messageId: 'objectDiff' })
        }
      }
    }
  }
}
