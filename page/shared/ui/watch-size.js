export function watchSize(onResize, ...targets) {
  if (typeof ResizeObserver !== 'function') {
    return undefined
  }

  const watch = new ResizeObserver(onResize)

  for (const target of targets) {
    watch.observe(target)
  }

  return () => watch.disconnect()
}
