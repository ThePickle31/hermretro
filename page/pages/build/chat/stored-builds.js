// The ROM builds of a stored chat whose results a resume left out.
import { ROM_BUILD_TOOL } from '#app/tools.js'
import { requestBuildSnapshots, snapshotFor } from '#pages/build/build-snapshots.js'
import { patchChat } from './store.js'

/** Compact history leaves ROM results unknown until a kept snapshot corroborates the exact row. */
export async function confirmStoredBuilds(stored, game, items) {
  const unresolved = items.flatMap(item => item.kind === 'tools' ? item.tools : [])
    .filter(tool => tool.name === ROM_BUILD_TOOL && tool.state === 'unknown' && tool.resultCall && !tool.args?.sourcePath)
  if (!unresolved.length) {
    return
  }

  const snapshots = await requestBuildSnapshots(game, stored).catch(() => false)
  const confirmed = new Set(unresolved.filter(tool => snapshotFor(tool, snapshots)))
  if (confirmed.size) {
    patchChat(stored, chat => ({
      ...chat,
      // These are the exact tool objects from this resume, even if live events appended more work.
      items: chat.items.map(item => item.kind === 'tools' && item.tools.some(tool => confirmed.has(tool))
        ? { ...item, tools: item.tools.map(tool => confirmed.has(tool) ? { ...tool, state: 'done' } : tool) }
        : item)
    }))
  }
}
