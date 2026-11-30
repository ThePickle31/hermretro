// The gateway's word that helpers finished (it opens a turn of its own): a "Helper finished" row, at the time it came.
import { jsx } from '#sdk'
import { openHelperPanel } from '#pages/build/chat/store.js'
import { timeOfDay } from '#shared/ui/time.js'
import { HelperRow } from './helper-row.js'

export function HelperNotice({ notice, at, stored }) {
  const many = notice.count > 1
  const title = `${many ? 'Helpers finished' : 'Helper finished'}${notice.title ? `: ${notice.title}` : ''}`

  return jsx('div', {
    className: 'cs-b-hp-group cs-b-hp-notice',
    children: jsx(HelperRow, {
      card: false,
      helper: { status: notice.outcome, title, tail: [] },
      line: notice.line ?? '',
      now: 0,
      onOpen: notice.key && stored ? () => openHelperPanel(stored, notice.key) : null,
      time: timeOfDay(at),
      title
    })
  })
}
