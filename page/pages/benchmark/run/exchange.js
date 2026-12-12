import { jsx, jsxs, memo, useMemo, useState } from '#sdk'
import { toolResultObject } from '#app/tool-results.js'
import { Elapsed } from '#shared/ui/time.js'
import { compact, duration } from '#pages/benchmark/numbers.js'

const LINES = 6
const CHARS = 600
const TOKEN = /("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/

export const stepSeconds = seconds => (seconds < 10 ? `${seconds.toFixed(1)} s` : duration(seconds))

function sentCode(name, args) {
  if (!args || !Object.keys(args).length) {
    return null
  }

  return name === 'terminal' && typeof args.command === 'string' && Object.keys(args).length === 1 ? { text: `$ ${args.command}`, json: false } : { text: JSON.stringify(args, null, 2), json: true }
}

function returnedCode(text) {
  const parsed = toolResultObject(text)

  return parsed ? { text: JSON.stringify(parsed, null, 2), json: true } : { text, json: false }
}

function colored(text) {
  const parts = text.split(TOKEN)

  return parts.map((part, index) => {
    if (index % 2 === 0) {
      return part
    }

    const kind = !part.startsWith('"') ? 'n' : parts[index + 1]?.startsWith(':') ? 'k' : 's'

    return jsx('span', { className: kind, children: part }, index)
  })
}

function Clamped({ code: { text, json }, bad, more, held }) {
  const [all, setAll] = useState(false)
  const short = text.split('\n', LINES).join('\n').slice(0, CHARS)
  const cut = !all && short.length < text.length
  const shown = cut ? `${short}…` : text
  const showAll = async () => setAll(!more || (await more()))

  return [
    jsx('pre', { className: bad ? 'cs-bm-code bad' : 'cs-bm-code', children: json ? colored(shown) : shown }, 'code'),
    cut || held ? jsx('button', { className: 'cs-bm-all', onClick: showAll, type: 'button', children: 'Show all' }, 'all') : null
  ]
}

const Pair = ({ label, children }) => jsxs('div', { className: 'cs-bm-io-pair', children: [jsx('span', { children: label }), children] })

export const Exchange = memo(({ name, args, result, size, load, held, state, startedAt, took }) => {
  const [whole, setWhole] = useState(null)
  const shown = whole ?? { args, returned: result }
  const sent = sentCode(name, shown.args)
  const returned = useMemo(() => (typeof shown.returned === 'string' && shown.returned ? returnedCode(shown.returned) : null), [shown.returned])
  const more = load && !whole
    ? async () => {
      const found = await load()

      setWhole(found)

      return Boolean(found)
    }
    : null

  return jsxs('div', {
    className: 'cs-bm-io',
    'data-state': state,
    children: [
      jsxs('div', {
        className: 'cs-bm-io-meta',
        children: [
          jsx('code', { children: name }),
          state === 'running'
            ? jsxs('span', { children: ['running ', jsx(Elapsed, { since: startedAt })] })
            : typeof took === 'number' ? jsx('span', { children: `took ${stepSeconds(took)}` }) : null,
          returned ? jsx('span', { children: `returned ${compact(size ?? result.length)} characters` }) : null
        ]
      }),
      jsx(Pair, {
        label: 'Sent',
        children: sent ? jsx(Clamped, { code: sent, held: held && !whole, more }) : jsx('pre', { className: 'cs-bm-code none', children: 'no arguments' })
      }),
      returned ? jsx(Pair, { label: 'Returned', children: jsx(Clamped, { bad: state === 'failed', code: returned, more }) }) : null
    ]
  })
})
