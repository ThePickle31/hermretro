// The changes the Games page makes to downloaded games (install, update, go back) as the backend's jobs. Each is
// started with a request id the page keeps first (ctx.storage), so a lost answer, a reload or a reconnect finds the
// same job with game_jobs; it is followed through the gateway's job events (watchJobs, for the plugin's whole life) and
// by reading game_jobs every 2 s while one runs or one of the page's is not known yet. A job that fails tells its error
// once; one that asks for a choice waits for it (choice.js).
import { atom, host, randomUuid, useEffect, useQuery, useQueryClient, useValue } from '#sdk'
import { emit } from '#app/events.js'
import { callStudioOnly, describeRequestError, studioError } from '#app/backend.js'
import { ID } from '#app/ids.js'
import { StudioProfileMissing } from '#app/routing.js'
import { RPC_GAME_JOBS } from '#app/rpc.js'

// ctx.storage: { requestId: { method, params, sentAt? } } of the jobs this page started and has not settled yet
// (sentAt: when its start was answered, or failed on the way). OURS holds the same, so what shows them renders again
// when it changes. SENDING: the request ids whose start is on its way now.
const STARTED = 'gameJobs'
const OURS = atom(null)
const SENDING = new Set()
const JOBS = atom({})
// Bumped when a job ends or the update check saw something: the shelf reads the library again.
const STALE = atom(0)

const LABELS = { install: 'Installing…', update: 'Updating…', go_back: 'Going back…', delete: 'Deleting…' }

/** What a running job's tag says. */
export const jobLabel = job => LABELS[job?.kind] ?? 'Working…'

export const running = job => job?.state === 'running'

/** The gateway's job and update events, heard while the plugin is loaded (the Games page's register). */
export function watchJobs(ctx) {
  const listen = typeof ctx.onEvent === 'function' ? ctx.onEvent : typeof host.onEvent === 'function' ? host.onEvent : null

  if (!listen) {
    return
  }

  listen('plugin.hermretro.job', event => {
    if (event?.payload?.id) {
      record(ctx, event.payload)
    }
  })
  listen('plugin.hermretro.updates', () => STALE.set(STALE.get() + 1))
}

function record(ctx, job) {
  const before = JOBS.get()[job.id]

  JOBS.set({ ...JOBS.get(), [job.id]: job })

  if (!running(job) && before?.state !== job.state) {
    STALE.set(STALE.get() + 1)
    removed(job)
    settle(ctx, job)
  }
}

/** A delete that removed something, or an install that overwrote a game (its result's `replaced`), tells the pages
 *  and players showing the game (`games.removed`); `left`: the game left the library (a whole delete that finished;
 *  an overwrite may put the new game at the same id). */
function removed(job) {
  const done = job.kind === 'delete' ? (job.result ?? job.error) : null
  const replaced = job.kind === 'install' && job.state === 'succeeded' ? job.result?.replaced : null

  if (done?.part && (job.state === 'succeeded' || done.trashed?.length)) {
    const left = done.part === 'everything' && job.state === 'succeeded'

    emit('games.removed', { id: job.game, part: done.part, deleted: done.deleted ?? [], left })
  }

  if (replaced) {
    emit('games.removed', { id: replaced.id, part: 'everything', deleted: replaced.deleted ?? [], left: false })
  }
}

/** A job of this page's that ended: its failure told once; settled, unless it waits for the user's choice. */
function settle(ctx, job) {
  if (!started(ctx)[job.id]) {
    return
  }

  if (job.state === 'failed') {
    host.notify({ kind: 'error', message: job.error?.error || 'The change did not finish.' })
  }

  if (job.state === 'succeeded' && job.result?.warning) {
    host.notify({ kind: 'warning', message: job.result.warning })
  }

  if (job.state !== 'needsChoice') {
    forget(ctx, job.id)
  }
}

function started(ctx) {
  if (OURS.get() === null) {
    OURS.set(ctx.storage.get(STARTED, {}) ?? {})
  }

  return OURS.get()
}

function keep(ctx, next) {
  ctx.storage.set(STARTED, next)
  OURS.set(next)
}

/** Stop following a job this page started (settled, or a choice the user made or dismissed). */
export function forget(ctx, requestId) {
  const { [requestId]: _gone, ...rest } = started(ctx)

  keep(ctx, rest)
}

/** The jobs this page started and has not settled, as `{ requestId: { method, params } }`, rendering again when they
 *  change. */
export function useStarted(ctx) {
  started(ctx)
  return useValue(OURS)
}

/** Start a job: `{ job }`, `{ error }` (the backend refused it, nothing started) or `{ requestId }` (the answer was
 *  lost: game_jobs finds the job). The id is kept before the request is sent. */
export async function startJob(ctx, method, params) {
  const requestId = randomUuid()

  keep(ctx, { ...started(ctx), [requestId]: { method, params } })
  SENDING.add(requestId)

  let answer

  try {
    answer = await callStudioOnly(method, { ...params, requestId })
  } catch (error) {
    if (error instanceof StudioProfileMissing || describeRequestError(error).notLoaded) {
      forget(ctx, requestId) // it never reached a backend that runs it
      return { error: studioError(error, 'install games') }
    }

    return { requestId }
  } finally {
    sent(ctx, requestId)
  }

  if (answer?.ok === true && answer.job) {
    record(ctx, answer.job)
    return { job: answer.job }
  }

  forget(ctx, requestId)
  return { error: answer?.error || 'The change could not start.' }
}

/** A start that is no longer on its way: from now, a game_jobs answer without its job means the gateway does not
 *  know it. */
function sent(ctx, requestId) {
  SENDING.delete(requestId)

  const ours = started(ctx)[requestId]

  if (ours) {
    keep(ctx, { ...started(ctx), [requestId]: { ...ours, sentAt: Date.now() } })
  }
}

/** Whether a game_jobs answer asked at `askedAt` could have seen the job `requestId` admitted: not while its start is
 *  on its way, nor before that start was answered. A job not started here could always be seen. */
function couldSee(ctx, requestId, askedAt) {
  return !SENDING.has(requestId) && (started(ctx)[requestId]?.sentAt ?? 0) < askedAt
}

/** The jobs the page knows (`{ requestId: record }`), read from game_jobs when the page mounts and every 2 s while one
 *  runs or one this page started is not known yet; jobs the gateway no longer knows (it restarted, or the start never
 *  reached it) are dropped, by an answer that could have seen them. The shelf is read again whenever a job ends. */
export function useJobs(ctx, viaProfile, games) {
  const queryClient = useQueryClient()
  const jobs = useValue(JOBS)
  const stale = useValue(STALE)
  const ours = useStarted(ctx)
  const waiting = Object.keys(ours ?? {}).some(requestId => !jobs[requestId])
  const active = waiting || Object.values(jobs).some(running) || (games ?? []).some(game => running(game.job))
  const known = useQuery({
    queryKey: [ID, 'gameJobs', viaProfile],
    queryFn: async () => {
      const askedAt = Date.now()

      return { ...(await callStudioOnly(RPC_GAME_JOBS, {})), askedAt }
    },
    refetchOnMount: 'always',
    refetchInterval: active ? 2_000 : false,
    refetchOnWindowFocus: false,
    retry: false
  })

  useEffect(() => {
    if (known.data?.ok !== true || !Array.isArray(known.data.jobs)) {
      return
    }

    const ids = new Set(known.data.jobs.map(job => job.id))
    const askedAt = known.data.askedAt ?? 0
    const gone = requestId => !ids.has(requestId) && couldSee(ctx, requestId, askedAt)

    for (const job of known.data.jobs) {
      record(ctx, job)
    }

    for (const requestId of Object.keys(started(ctx))) {
      if (gone(requestId)) {
        forget(ctx, requestId)
      }
    }

    const lost = Object.values(JOBS.get()).filter(job => running(job) && gone(job.id))

    if (lost.length) {
      // The gateway that ran them stopped: what they left is what the shelf shows.
      JOBS.set(Object.fromEntries(Object.entries(JOBS.get()).filter(([id]) => !lost.some(job => job.id === id))))
      STALE.set(STALE.get() + 1)
    }
  }, [known.data])

  useEffect(() => {
    if (stale) {
      void queryClient.invalidateQueries({ queryKey: [ID, 'games'] })
      void queryClient.invalidateQueries({ queryKey: [ID, 'gameBuildStatus'] })
    }
  }, [stale])

  return jobs
}

/** The job a game's card shows: a running one, from the page or the shelf, else the shelf's (the page's record of it
 *  when it has a fresher one). */
export function jobFor(jobs, game) {
  const shelf = game.job ? (jobs[game.job.id] ?? game.job) : null

  return Object.values(jobs).find(job => job.game === game.id && running(job)) ?? shelf
}
