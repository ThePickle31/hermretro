// The cartridge writes Install on Chromatic started, followed on the games' cards: each game's newest page flash
// (`deviceOp` in the games RPC, fresher from `device_install status`), read every second while one is written (a
// reload, or another window, finds it again: the broker keeps it), its card saying how it ended; its end told once
// with host.notify, for a flash this page started or saw written even when it first sees it ended; and Check for an
// outcome the engine could not confirm.
import { atom, host, useEffect, useQuery, useQueryClient, useValue } from '#sdk'
import { ID } from '#app/ids.js'
import { askDevice } from './ask.js'

// Bumped when a flash was just sent: read the status at once, before the shelf knows of it.
const FOLLOW = atom(0)
// Bumped by every games.removed, heard for the plugin's whole life (the page's listens): the status read before it may
// be a deleted copy's, so it is read under a new key, and a game installed again into that folder never shows it.
const REMOVED = atom(0)
// requestId → 'following' (this page started it, or saw it written) or 'told' (its end was told), so each end is
// told once.
const FOLLOWED = new Map()
const SESSION_BUSY = ['scanning', 'dispatching', 'flashing']
const ENDED = { succeeded: 'Installed on Chromatic', failed: 'Install failed', refused: 'Install failed', unknown: 'Install outcome unknown' }

export const followFlashes = () => FOLLOW.set(FOLLOW.get() + 1)

export const forgetDeviceStatus = () => REMOVED.set(REMOVED.get() + 1)

/** The flash this page just sent (`device_install flash`'s record): followed to its end, which is told once; one that
 *  ended in the answer itself was told by the sender. */
export function followFlash(record) {
  if (record?.requestId) {
    FOLLOWED.set(record.requestId, writing(record) ? 'following' : 'told')
  }

  followFlashes()
}

export const writing = record => Boolean(record) && record.phase !== 'settled'

/** What a card's status says of its newest page flash, or null. */
export function flashLabel(record) {
  if (writing(record)) {
    return record.stage ? `Installing on Chromatic… (${record.stage})` : 'Installing on Chromatic…'
  }

  return ENDED[record?.outcome] ?? null
}

function tell(record) {
  if (record.outcome === 'succeeded') {
    host.notify({ kind: 'success', message: `Installed on Chromatic: ${record.title ?? 'the game'}` })
  } else if (record.outcome === 'failed' || record.outcome === 'refused') {
    host.notify({ kind: 'error', message: `Install failed${record.error ? `: ${record.error}` : '.'}` })
  }
}

/** Each record's end, told once: one this page started or saw being written, now settled. */
function observe(records) {
  for (const record of records) {
    const followed = FOLLOWED.get(record.requestId)

    if (writing(record)) {
      if (followed !== 'told') {
        FOLLOWED.set(record.requestId, 'following')
      }
    } else if (followed === 'following') {
      FOLLOWED.set(record.requestId, 'told')
      tell(record)
    }
  }
}

/** `{ ops: { gameId: record }, check(game) }` for the games shown, followed while one is written. Asked of the
 *  hermretro profile only, whichever the page is on. */
export function useDeviceOps(games) {
  const queryClient = useQueryClient()
  const follow = useValue(FOLLOW)
  const removals = useValue(REMOVED)
  const shelf = (games ?? []).filter(game => game.deviceOp).map(game => ({ ...game.deviceOp, game: game.id }))
  const status = useQuery({
    queryKey: [ID, 'deviceInstall', removals],
    queryFn: () => askDevice('status'),
    enabled: follow > 0 || shelf.some(writing),
    refetchInterval: query => {
      const data = query.state.data
      const live = Object.values(data?.records ?? {}).some(writing) || SESSION_BUSY.includes(data?.session?.state)

      return live || shelf.some(writing) ? 1_000 : false
    },
    refetchOnWindowFocus: false,
    retry: false
  })
  const fresh = status.data?.ok === true ? Object.values(status.data.records ?? {}).filter(record => record?.game) : []
  const ops = Object.fromEntries([...shelf, ...fresh].map(record => [record.game, record]))

  useEffect(() => {
    if (follow > 0) {
      void status.refetch?.()
    }
  }, [follow])

  useEffect(() => {
    observe(fresh)

    if (fresh.some(record => record.phase === 'settled' && FOLLOWED.get(record.requestId) === 'told')) {
      void queryClient.invalidateQueries({ queryKey: [ID, 'games'] })
    }
  }, [status.data])

  const check = async game => {
    const answer = await askDevice('check', { game: game.id })

    if (answer.ok !== true) {
      host.notify({ kind: 'error', message: answer.error || 'The install could not be checked.' })
    } else if (answer.record?.outcome === 'unknown') {
      host.notify({ kind: 'info', message: 'The install outcome is still unknown.' })
    } else if (answer.record) {
      tell(answer.record)
    }

    void queryClient.invalidateQueries({ queryKey: [ID, 'games'] })
    void status.refetch?.()
  }

  return { ops, check }
}
