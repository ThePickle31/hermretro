export function isCurrent(loaded, info) {
  const marked = info?.versions?.find(entry => entry.current)
  if (!loaded || loaded.earlier || !marked) return false
  if (marked.id === loaded.versionId) return true
  return /^\d+$/.test(marked.id) && /^\d+$/.test(loaded.versionId ?? '') && BigInt(loaded.versionId) > BigInt(marked.id)
}
