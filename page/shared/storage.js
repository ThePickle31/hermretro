export function stored(ctx, key, fallback = null) {
  try {
    return ctx.storage.get(key, fallback)
  } catch {
    return fallback
  }
}

export function remember(ctx, key, value) {
  try {
    ctx.storage.set(key, value)
    return true
  } catch {
    return false
  }
}
