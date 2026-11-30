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
      // The helper it is about (a batch's first) gives its face.
      helper: { model: notice.helper?.model ?? null, status: notice.outcome, title, tail: [] },
      line: notice.line ?? '',
      now: 0,
      onOpen: notice.helper && stored ? () => openHelperPanel(stored, notice.helper) : null,
      time: timeOfDay(at),
      title
    })
  })
}
