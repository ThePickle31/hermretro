// A helper's own chat, beside the Build chat: its task, then its steps and replies drawn as the Build chat draws
// them (live while it works: its transcript is read again every few seconds while the panel is open), with Stop and
// Back to chat.
import { Button, Codicon, jsx, jsxs, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from '#sdk'
import { describeRequestError } from '#app/backend.js'
import { readHelperTranscript, stopHelpers } from './chat/helper-actions.js'
import { historyItems } from './chat/history.js'
import { closeHelperPanel } from './chat/store.js'
import { AssetGame } from './assets/cache.js'
import { modelName } from './composer/model-names.js'
import { AgentText } from './transcript/reply.js'
import { StepRow } from './transcript/step-row.js'
import { HIDDEN_STEPS, shortTool } from './transcript/step-words.js'
import { deriveTurns } from './transcript/turns.js'
import { findHelper, helperGroups } from './transcript/helpers/helper-groups.js'
import { HelperAvatar } from './transcript/helpers/helper-avatar.js'
import { HelperProviders, useHelperProviders } from './transcript/helpers/helper-provider.js'
import { PanelEdge } from './helper-width.js'
import { elapsedWords, HELPER_WORDS, helperElapsed } from './transcript/helpers/helper-words.js'
import { useNow } from '#shared/ui/time.js'

// How often a working helper's transcript is read again, and how many pages one read may take.
const POLL_MS = 2500
const MAX_PAGES = 10
const NO_ASSETS = []
const NO_PATHS = []

/** Its transcript, read while the panel shows it: every page once, then (while it works) what was written since. A
 *  read that fails or finds no transcript yet is tried again while it works; only a Hermes that cannot read a helper's
 *  chat stops it. A new runtime (a reconnect) reads it from the start. Its rows, oldest first. */
function useHelperTranscript(stored, runtime, id, working) {
  const [shownRows, setShownRows] = useState([])

  useEffect(() => {
    if (!id) {
      return undefined
    }

    let cancelled = false
    let timer = null
    let cursor = null
    let rows = []

    const pull = async () => {
      let supported = true

      try {
        for (let page = 0; page < MAX_PAGES; page++) {
          const reply = await readHelperTranscript(stored, id, cursor)

          if (cancelled) {
            return
          }

          // A Hermes that does not know the read answers without `available`: the panel shows the task only.
          if (reply && typeof reply.available !== 'boolean') {
            supported = false
            break
          }

          // Not open, or no transcript yet (a helper still starting).
          if (!reply?.available) {
            break
          }

          rows = reply.reset ? [...(reply.rows ?? [])] : [...rows, ...(reply.rows ?? [])]
          cursor = reply.next_cursor ?? cursor
          setShownRows(rows)

          if (!reply.rows?.length) {
            break
          }
        }
      } catch (error) {
        // An older Hermes cannot read a helper's chat: the panel shows its task only.
        supported = !describeRequestError(error).notLoaded
      }

      if (!cancelled && working && supported) {
        timer = setTimeout(pull, POLL_MS)
      }
    }

    void pull()

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [stored, runtime, id, working])

  return shownRows
}

/** Its work as the Build chat draws it: replies, and its steps in runs. */
function transcriptBlocks(items, root) {
  const blocks = []
  let run = []
  // A run of steps ends at the helper's next reply (its thoughts between two steps do not split it).
  const endRun = () => {
    if (run.length) {
      blocks.push(jsx('div', { className: 'cs-b-hp-steps', children: run.map(tool => jsx(StepRow, { assets: NO_ASSETS, tool }, tool.id)) }, `s${blocks.length}`))
      run = []
    }
  }

  for (const item of items) {
    if (item.kind === 'assistant') {
      endRun()
      blocks.push(jsx(AgentText, { featuredPaths: NO_PATHS, item, onOpenAsset: null, root }, `a${blocks.length}`))
    } else if (item.kind === 'tools') {
      run.push(...item.tools.filter(tool => !HIDDEN_STEPS.has(shortTool(tool.name))))
    }
  }

  endRun()

  return blocks
}

export function HelperPanel({ chat, stored, picked, width, onWidth }) {
  const root = useContext(AssetGame)
  const items = chat?.items
  const helpers = chat?.helpers
  const turns = useMemo(() => deriveTurns(items ?? []), [items])
  const helper = useMemo(() => findHelper(helperGroups(turns, helpers), picked), [turns, helpers, picked])
  const working = helper?.status === 'working'
  const now = useNow(working)
  const providerOf = useHelperProviders(chat)
  const rows = useHelperTranscript(stored, chat?.runtime ?? null, helper?.id ?? null, working)
  // The child's own first message is the task (shown above): its work is everything after.
  const shown = useMemo(() => historyItems(rows, working).filter(item => item.kind !== 'user'), [rows, working])
  const body = useRef(null)
  const stuck = useRef(true)

  // Follow its newest step while the reader is at the bottom.
  useLayoutEffect(() => {
    if (stuck.current && body.current) {
      body.current.scrollTop = body.current.scrollHeight
    }
  }, [shown])

  useEffect(() => {
    if (!helper) {
      closeHelperPanel()
    }
  }, [helper])

  if (!helper) {
    return null
  }

  const word = HELPER_WORDS[helper.status]
  const elapsed = elapsedWords(helperElapsed(helper, now))

  return jsx(HelperProviders.Provider, {
    value: providerOf,
    children: jsxs('aside', {
    'aria-label': helper.title,
    className: 'cs-b-hp-panel',
    children: [
      jsx(PanelEdge, { onWidth, width }),
      jsxs('div', {
        className: 'cs-b-hp-panel-head',
        children: [
          jsx(HelperAvatar, { model: helper.model, status: helper.status }),
          jsxs('span', {
            className: 'cs-b-hp-main',
            children: [
              jsx('span', { className: 'cs-b-hp-title', children: helper.title }),
              jsx('span', { className: 'cs-b-hp-line', children: helper.model ? `Helper · ${modelName(helper.model).name}` : 'Helper' })
            ]
          }),
          word ? jsx('span', { className: 'cs-b-hp-word', 'data-status': helper.status, children: word }) : null,
          jsx('button', { 'aria-label': 'Close', className: 'cs-b-hp-x', onClick: closeHelperPanel, type: 'button', children: jsx(Codicon, { name: 'close', size: 14 }) })
        ]
      }),
      jsxs('div', {
        className: 'cs-b-hp-panel-body',
        onScroll: event => {
          const element = event.currentTarget

          stuck.current = element.scrollHeight - element.scrollTop - element.clientHeight < 48
        },
        ref: body,
        children: [
          helper.goal ? jsxs('div', { className: 'cs-b-hp-task', children: [jsx('b', { children: 'Task' }), helper.goal] }) : null,
          ...transcriptBlocks(shown, root),
          !working && helper.summary && !shown.some(item => item.kind === 'assistant')
            ? jsx(AgentText, { featuredPaths: NO_PATHS, item: { text: helper.summary }, onOpenAsset: null, root }, 'summary')
            : null
        ]
      }),
      jsxs('div', {
        className: 'cs-b-hp-panel-foot',
        children: [
          working ? jsx('i', { className: 'cs-b-spin' }) : jsx(HelperAvatar, { model: helper.model, status: helper.status }),
          jsx('span', { children: [word, elapsed].filter(Boolean).join(' · ') }),
          jsx('span', { className: 'cs-grow' }),
          working && helper.id ? jsx(Button, { onClick: () => void stopHelpers(stored, [helper.id]), size: 'sm', variant: 'outline', children: 'Stop' }) : null,
          jsx(Button, { onClick: closeHelperPanel, size: 'sm', variant: 'outline', children: 'Back to chat' })
        ]
      })
    ]
  })
  })
}
