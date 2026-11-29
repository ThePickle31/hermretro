// The cartridge writes Install on Chromatic started, followed on the games' cards: each game's newest page flash
// (`deviceOp` in the games RPC, fresher from `device_install status`), read every second while one is written (a
// reload, or another window, finds it again: the broker keeps it); its end told once with host.notify; and Check for
// an outcome the engine could not confirm.
import { atom, host, useEffect, useQuery, useQueryClient, useValue } from '#sdk'
import { ID } from '#app/ids.js'
import { askDevice } from './ask.js'

// Bumped when a flash was just sent: read the status at once, before the shelf knows of it.
const FOLLOW = atom(0)
// requestId → whether this page last saw it being written, so each end is told once.
const SEEN = new Map()
const SESSION_BUSY = ['scanning', 'dispatching', 'flashing']

export const followFlashes = () => FOLLOW.set(FOLLOW.get() + 1)

export const writing = record => Boolean(record) && record.phase !== 'settled'

/** What a card's status says of its newest page flash, or null. */
export function flashLabel(record) {
  if (writing(record)) {
    return record.stage ? `Installing on Chromatic… (${record.stage})` : 'Installing on Chromatic…'
  }

  return record?.outcome === 'unknown' ? 'Install outcome unknown' : null
}

function tell(record) {
  if (record.outcome === 'succeeded') {
    host.notify({ kind: 'success', message: `Installed on Chromatic: ${record.title ?? 'the game'}` })
  } else if (record.outcome === 'failed' || record.outcome === 'refused') {
    host.notify({ kind: 'error', message: `Install failed${record.error ? `: ${record.error}` : '.'}` })
  }
}

/** Each record's end, told once: one this page saw being written and now settled. */
function observe(records) {
  for (const record of records) {
    const was = SEEN.get(record.requestId)

    if (writing(record)) {
      SEEN.set(record.requestId, true)
    } else if (was === true) {
      SEEN.set(record.requestId, false)
      tell(record)
    }
  }
}

/** `{ ops: { gameId: record }, check(game) }` for the games shown, followed while one is written. Asked of the
 *  hermretro profile only, whichever the page is on. */
export function useDeviceOps(games) {
  const queryClient = useQueryClient()
  const follow = useValue(FOLLOW)
  const shelf = (games ?? []).filter(game => game.deviceOp).map(game => ({ ...game.deviceOp, game: game.id }))
  const status = useQuery({
    queryKey: [ID, 'deviceInstall'],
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

    if (fresh.some(record => record.phase === 'settled' && SEEN.get(record.requestId) === false)) {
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
