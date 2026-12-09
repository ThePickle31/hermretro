function parts(version) {
  const match = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(version ?? '').trim())

  return match ? match.slice(1).map(Number) : null
}

export function isNewer(a, b) {
  const [x, y] = [parts(a), parts(b)]

  if (!x || !y) {
    return false
  }

  const index = x.findIndex((n, i) => n !== y[i])

  return index !== -1 && x[index] > y[index]
}

export function releasesBetween(releases, from, to = null) {
  return (Array.isArray(releases) ? releases : []).filter(release => isNewer(release.version, from) && (!to || !isNewer(release.version, to)))
}
