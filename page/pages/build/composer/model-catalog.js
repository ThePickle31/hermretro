const AGAIN_MS = 5_000

const listed = row => (Array.isArray(row?.models) ? row.models : [])

function keepListed(before, row) {
  const had = listed(before)
  const now = listed(row)
  const kept = had.filter(model => !now.includes(model)).length

  return kept
    ? {
        ...row,
        models: [...had, ...now.filter(model => !had.includes(model))],
        capabilities: { ...before.capabilities, ...row.capabilities },
        total_models: (row.total_models ?? now.length) + kept
      }
    : row
}

function keepModels(last, answer) {
  return Array.isArray(last?.providers) && Array.isArray(answer?.providers)
    ? { ...answer, providers: answer.providers.map(row => keepListed(last.providers.find(item => item.slug === row.slug), row)) }
    : answer
}

export function catalogRead(client, queryKey, read) {
  return {
    queryKey,
    queryFn: async () => {
      const last = client.getQueryData(queryKey)
      const answer = await read()

      return last?.confirmed === false ? { answer, confirmed: true } : { answer: keepModels(last?.answer, answer), confirmed: false }
    },
    refetchInterval: query => (query.state.status === 'success' && query.state.data.confirmed === false ? AGAIN_MS : false),
    select: data => data.answer
  }
}
