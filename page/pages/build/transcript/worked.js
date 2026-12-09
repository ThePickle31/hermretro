// A turn's trace: every step and thought in the order it happened. Open while it works, folded once it is done.
import { Codicon, jsx, jsxs, useId, useLayoutEffect, useRef, useState } from '#sdk'
import { AssetImage } from '#pages/build/assets/images.js'
import { Elapsed } from '#shared/ui/elapsed.js'
import { useKeptState } from '#shared/ui/kept-state.js'
import { clock, spanWords } from '#shared/ui/time.js'
import { useFoldBody } from './fold-body.js'
import { SUGGESTED } from './questions.js'
import { AgentText } from './reply.js'
import { StepRow } from './step-row.js'
import { stepWords } from './step-words.js'
import { madeAssets } from './turns.js'

// A note's pictures always show in the trace (the result features none of them away).
const NO_PATHS = []

export const FOLD = 'cs-b-fold'

function Thought({ text }) {
  const body = useRef(null)
  const [open, setOpen] = useState(false)
  const [long, setLong] = useState(false)

  const measured = useRef('')
  const measure = () => setLong(body.current.scrollHeight > 2 * parseFloat(window.getComputedStyle(body.current).lineHeight))

  // A long thought that only grows stays long: it is not measured again for each piece that streams in.
  useLayoutEffect(() => {
    if (!long || !text.startsWith(measured.current)) {
      measure()
    }

    measured.current = text
  }, [text])

  useLayoutEffect(() => {
    if (typeof ResizeObserver !== 'function') {
      return undefined
    }

    const watch = new ResizeObserver(measure)

    watch.observe(body.current)

    return () => watch.disconnect()
  }, [])

  const flip = () => {
    body.current.dispatchEvent(new window.CustomEvent(FOLD, { bubbles: true, detail: { closing: open } }))
    setOpen(!open)
  }

  const onClick = () => {
    if (window.getSelection().isCollapsed) {
      flip()
    }
  }

  const onKeyDown = event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      flip()
    }
  }

  return jsx('span', {
    ...(long ? { 'aria-expanded': open, onClick, onKeyDown, role: 'button', tabIndex: 0 } : {}),
    className: 'cs-b-said-text',
    'data-open': open ? 'true' : 'false',
    ref: body,
    children: text
  })
}

/** The agent's own words in the trace: a thought, or a note (what it told the user between two steps, drawn
 *  as a reply is, with its pictures). */
export function Said({ item, thought, root, onOpenAsset }) {
  return jsx('div', {
    className: thought ? 'cs-b-tool cs-b-thought' : 'cs-b-tool cs-b-note',
    children: jsxs('div', {
      className: 'cs-b-tool-line cs-b-said',
      children: [
        jsx('span', { className: 'cs-b-ico', children: jsx(Codicon, { name: thought ? 'thinking' : 'comment', size: 12 }) }),
        thought ? jsx(Thought, { text: item.text.trim() }) : jsx(AgentText, { featuredPaths: NO_PATHS, item, onOpenAsset, root })
      ]
    })
  })
}

/** The user's answer to a question or an approval. */
function Answered({ item }) {
  const answers = item.answers ?? (item.answered && item.answered !== 'answered' && item.answered !== 'answered elsewhere' ? [item.answered] : [])

  return jsxs('div', {
    className: 'cs-b-tool',
    'data-state': 'done',
    children: [
      jsxs('div', {
        className: 'cs-b-tool-line',
        children: [
          jsx('span', { className: 'cs-b-ico', children: jsx(Codicon, { name: 'check', size: 12 }) }),
          jsx('span', { className: 'cs-b-tool-name', children: item.kind === 'approval' ? 'You answered an approval' : 'You answered' })
        ]
      }),
      answers.length ? jsx('div', { className: 'cs-b-chips', children: answers.map((answer, position) => jsx('span', { className: 'cs-b-chip', children: String(answer).replace(SUGGESTED, '') }, position)) }) : null
    ]
  })
}

/** One row of the trace, led by its time into the turn (blank when either end is unknown). */
export function TraceRow({ at, since, children }) {
  return jsxs('div', { className: 'cs-b-tr', children: [jsx('span', { className: 'cs-b-tr-at', children: at && since ? clock(at - since) : '' }), children] })
}

/** A few pictures overlapping, as a hint of what a turn made (plain images: the stack sits inside a button). */
function AssetStack({ assets }) {
  const shown = assets.slice(-4)

  return jsx('span', {
    'aria-hidden': true,
    className: 'cs-b-stack',
    children: shown.map(asset => jsx('span', { className: 'cs-b-stack-i', children: jsx(AssetImage, { asset }) }, `${asset.path}#${asset.version}`))
  })
}

/** `foldKey` names this trace in its conversation: the reader's fold is kept under it. */
export function Worked({ parts, live, startedAt, endedAt, status, root, onOpenAsset, foldKey = null }) {
  const id = useId()
  // The reader's own fold lasts for the phase it was made in: open while the turn works, folded once it is done.
  const [fold, setFold] = useKeptState(foldKey && `fold:${foldKey}`, null)
  const shown = fold?.live === live ? fold.shown : live
  const body = useFoldBody(shown && parts.entries.length > 0)
  const head = useRef(null)
  const focusInside = useRef(false)

  // A trace that closes hands the focus it held to its own line, and takes none while it goes.
  useLayoutEffect(() => {
    const trace = head.current?.parentElement.nextElementSibling

    if (!shown && focusInside.current) {
      focusInside.current = false
      head.current.focus()
    }

    if (trace) {
      trace.inert = !shown
    }
  }, [shown])
  const count = parts.steps.length
  const freshFrom = live ? Date.now() - 4_000 : null
  const icon = live
    ? jsx('i', { className: 'cs-b-spin' })
    : jsx(Codicon, { name: status === 'interrupted' ? 'debug-stop' : status === 'error' ? 'error' : 'check', size: 12 })
  const took = startedAt && endedAt ? spanWords(endedAt - startedAt) : null
  const headline = live ? (parts.running ? stepWords(parts.running)[0] : 'Working…') : status === 'interrupted' ? 'Stopped' : null
  const stepCount = count ? `${count} ${count === 1 ? 'step' : 'steps'}` : live ? null : parts.entries.every(entry => entry.type === 'thought') ? 'Thought' : 'Activity'
  const assetsByStep = new Map()

  for (const asset of parts.assets) {
    const list = assetsByStep.get(asset.version) ?? []

    list.push(asset)
    assetsByStep.set(asset.version, list)
  }

  const made = madeAssets(parts, root)
  const rows = body.drawn
    ? parts.entries.map((entry, index) =>
    entry.type === 'step'
      ? jsx(TraceRow, { at: entry.tool.startedAt, since: startedAt, children: jsx(StepRow, { assets: assetsByStep.get(entry.tool.id) ?? [], freshFrom, named: true, onOpenAsset, tool: entry.tool }) }, entry.tool.id ?? `step${index}`)
      : jsx(TraceRow, { at: entry.item.at, since: startedAt, children: entry.type === 'asked' ? jsx(Answered, { item: entry.item }) : jsx(Said, { item: entry.item, onOpenAsset, root, thought: entry.type === 'thought' }) }, `${entry.type}${index}`)
  )
    : null

  return jsxs('div', {
    className: `cs-b-wk${live ? ' live' : ''}`,
    'data-open': shown ? 'true' : 'false',
    children: [
      jsxs('div', {
        className: 'cs-b-wk-row',
        children: [
          jsxs('button', {
            'aria-expanded': shown,
            title: shown ? 'Hide steps' : 'Show steps',
            className: 'cs-b-wk-head',
            ref: head,
            onClick: () => setFold({ live, shown: !shown }),
            type: 'button',
            children: [
              jsx('span', { className: `cs-b-ico ${status ?? ''}`, children: icon }),
              headline ? jsx('b', { children: headline }) : null,
              stepCount ? jsx('span', { children: stepCount }) : null,
              live ? jsx('span', { className: 'cs-b-dur', children: jsx(Elapsed, { since: startedAt }) }) : took ? jsx('span', { className: 'cs-b-dur', children: took }) : null,
              jsx(Codicon, { name: shown ? 'chevron-down' : 'chevron-right', size: 12 })
            ]
          }),
          made.length && !shown
            ? jsxs('button', {
                'aria-label': `See the ${made.length === 1 ? 'picture' : `${made.length} pictures`} this made`,
                className: 'cs-b-wk-assets',
                id,
                onClick: event => onOpenAsset?.(made[0], event.currentTarget),
                type: 'button',
                children: [jsx(AssetStack, { assets: made }), jsx('span', { children: `${made.length} ${made.length === 1 ? 'asset' : 'assets'}` })]
              })
            : null
        ]
      }),
      body.drawn
        ? jsx('div', {
            className: body.moved ? 'cs-b-wk-fold moved' : 'cs-b-wk-fold',
            'data-open': shown ? 'true' : 'false',
            onBlur: () => (focusInside.current = false),
            onFocus: () => (focusInside.current = true),
            onTransitionEnd: body.onTransitionEnd,
            children: jsx('div', { children: jsx('div', { className: 'cs-b-wk-body', children: rows }) })
          })
        : null
    ]
  })
}
