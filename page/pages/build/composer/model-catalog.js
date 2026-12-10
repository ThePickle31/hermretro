const AGAIN_MS = 5_000

const listed = row => (Array.isArray(row?.models) ? row.models : [])

function keepListed(before, row) {
  const had = listed(before)
  const now = listed(row)

  if (row.total_models > now.length || had.every(model => now.includes(model))) {
    return row
  }

  const models = [...had, ...now.filter(model => !had.includes(model))]

  return { ...row, models, capabilities: { ...before.capabilities, ...row.capabilities }, total_models: models.length }
}

function keepModels(last, answer) {
  return Array.isArray(last?.providers) && Array.isArray(answer?.providers)
    ? { ...answer, providers: answer.providers.map(row => keepListed(last.providers.find(item => item.slug === row.slug), row)) }
    : answer
}

export function catalogRead(client, queryKey, from, read) {
  return {
    queryKey,
    queryFn: async () => {
      const source = from()
      const asked = Date.now()
      const last = client.getQueryData(queryKey)
      const held = last?.source === source ? last : null
      const answer = await read()

      return held?.since != null && asked - held.since >= AGAIN_MS
        ? { answer, source, since: null }
        : { answer: keepModels(held?.answer, answer), source, since: held?.since ?? Date.now() }
    },
    refetchInterval: query => (query.state.status === 'success' && query.state.data.since !== null ? AGAIN_MS : false),
    select: data => data.answer
  }
}
