const AGAIN_MS = 5_000
const KEY = 'modelCatalogs'
const GATEWAYS = 4
const settled = new Map()
let storage = null

const listed = row => (Array.isArray(row?.models) ? row.models : [])
const rows = answer => (Array.isArray(answer?.providers) ? answer.providers : [])
const rowOf = (answer, row) => rows(answer).find(item => item?.slug === row.slug)

export function keepCatalogs(ctx) {
  storage = ctx?.storage ?? null
  settled.clear()
}

function saved() {
  try {
    const kept = storage?.get(KEY, null)

    return Array.isArray(kept) ? kept.filter(Array.isArray) : []
  } catch {
    return []
  }
}

const settledOn = source => settled.get(source) ?? { providers: saved().find(([gateway]) => gateway === source)?.[1] }

function keepListed(before, row) {
  const had = listed(before)
  const now = listed(row)

  if (had.every(model => now.includes(model))) {
    return row
  }

  const models = [...had, ...now.filter(model => !had.includes(model))]

  return {
    ...row,
    models,
    capabilities: { ...before.capabilities, ...row.capabilities },
    total_models: Math.max(row.total_models ?? 0, models.length),
    partial: row.total_models > now.length
  }
}

function settle(source, answer) {
  const before = settledOn(source)
  const providers = rows(answer)
    .map(row => (row.total_models > listed(row).length ? keepListed(rowOf(before, row), row) : row))
    .map(({ slug, models, capabilities }) => ({ slug, models, capabilities }))

  settled.set(source, { providers })

  try {
    storage?.set(KEY, [...saved().filter(([gateway]) => gateway !== source).slice(1 - GATEWAYS), [source, providers]])
  } catch {
    // this visit only
  }
}

const keepModels = (last, answer) => (rows(answer).length ? { ...answer, providers: answer.providers.map(row => keepListed(rowOf(last, row), row)) } : answer)

const leavesOut = (before, answer) => rows(answer).some(row => listed(rowOf(before, row)).some(model => !listed(row).includes(model)))

export function catalogRead(client, queryKey, from, read) {
  return {
    queryKey,
    queryFn: async () => {
      const query = client.getQueryCache().find?.({ queryKey, exact: true })
      const fetch = query?.promise
      const source = from()
      const asked = Date.now()
      const last = client.getQueryData(queryKey)
      const held = last && last.source === source ? last : { answer: settledOn(source), since: null }
      const answer = await read()
      const waiting = held.since !== null
      const early = waiting && asked - held.since < AGAIN_MS

      if (waiting && !early && !leavesOut(held.first, answer)) {
        if (query?.promise === fetch) {
          settle(source, answer)
        }

        return { answer, source, since: null }
      }

      return {
        answer: keepModels(held.answer, answer),
        source,
        since: early ? held.since : Date.now(),
        first: early ? held.first : waiting ? null : answer
      }
    },
    refetchInterval: query => (query.state.status === 'success' && query.state.data.since !== null ? AGAIN_MS : false),
    select: data => data.answer
  }
}
