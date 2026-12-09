// What a resumed conversation's history leaves open, asked together so the transcript is drawn once, as it will stay:
// whether its stored thoughts show, and which ROM builds a kept snapshot confirms.
import { ROM_BUILD_TOOL } from '#app/tools.js'
import { requestBuildSnapshots, snapshotFor } from '#pages/build/build-snapshots.js'
import { BUILD_CHATS, chatRequest, patchChat } from './store.js'
import { settledThoughts } from './thoughts.js'

// How long an idle conversation that opens stays undrawn for its answers.
const ANSWERS_WAIT_MS = 400

/** The flag Hermes streams this session's reasoning by (its `/reasoning show|hide`, else the launch's Reasoning
 *  Blocks setting): true, false, or null while it is not known. */
async function thoughtsShown(runtime) {
  const shown = (await chatRequest('config.get', { key: 'show_reasoning', session_id: runtime }, 10_000).catch(() => null))?.value

  return shown === '1' ? true : shown === '0' ? false : null
}

/** Compact history leaves ROM results unknown until a kept snapshot corroborates the exact row. */
async function confirmedBuilds(stored, game, items) {
  const unresolved = items.flatMap(item => item.kind === 'tools' ? item.tools : [])
    .filter(tool => tool.name === ROM_BUILD_TOOL && tool.state === 'unknown' && tool.resultCall && !tool.args?.sourcePath)
  if (!game || !unresolved.length) {
    return new Set()
  }

  const snapshots = await requestBuildSnapshots(game, stored).catch(() => false)

  return new Set(unresolved.filter(tool => snapshotFor(tool, snapshots)))
}

/** The answers to what `items` (a resume's history) leaves open, each as it comes: `shown` (its thoughts: true,
 *  false, or null while not known) and `confirmed` (its ROM builds a snapshot corroborates). */
export function historyAnswers(stored, game, runtime, items) {
  return [
    items.some(item => item.held) ? thoughtsShown(runtime).then(shown => ({ shown, confirmed: new Set() })) : null,
    confirmedBuilds(stored, game, items).then(confirmed => ({ shown: null, confirmed }))
  ].filter(Boolean)
}

/** Resolves when opening conversation `stored` is to be drawn: every answer is in, it has waited long enough, or a
 *  turn has started in it. */
export function answersSoon(stored, answers) {
  return new Promise(resolve => {
    const done = () => {
      stop()
      clearTimeout(timer)
      resolve()
    }
    const stop = BUILD_CHATS.listen(chats => chats[stored]?.busy && done())
    const timer = setTimeout(done, ANSWERS_WAIT_MS)

    void Promise.all(answers).then(done)
  })
}

/** `items` with one answer applied: held thoughts drawn or dropped, confirmed builds done. The confirmed tools are
 *  the resume's own objects, so this also settles a transcript that live events have added to. */
export function answered(items, { shown, confirmed }) {
  const built = confirmed.size
    ? items.map(item => item.kind === 'tools' && item.tools.some(tool => confirmed.has(tool))
        ? { ...item, tools: item.tools.map(tool => confirmed.has(tool) ? { ...tool, state: 'done' } : tool) }
        : item)
    : items

  return shown === null ? built : settledThoughts(built, shown)
}

/** An attached session's stored thoughts, drawn or dropped. They stay held while Hermes's flag is not known: the
 *  page asks again each time the conversation comes on screen (build-page.js). */
export async function settleThoughts(stored, runtime) {
  if (!BUILD_CHATS.get()[stored]?.items.some(item => item.held)) {
    return
  }

  const shown = await thoughtsShown(runtime)

  if (shown !== null) {
    patchChat(stored, chat => ({ ...chat, items: settledThoughts(chat.items, shown) }))
  }
}
