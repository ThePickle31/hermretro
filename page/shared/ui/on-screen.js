import { useEffect, useRef, useState } from '#sdk'

const targets = new Map()
let observer

function observe(node, onVisible) {
  if (typeof IntersectionObserver !== 'function') {
    onVisible(true)
    return undefined
  }

  observer ??= new IntersectionObserver(entries => {
    for (const entry of entries) {
      targets.get(entry.target)?.(entry.isIntersecting)
    }
  })
  targets.set(node, onVisible)
  observer.observe(node)

  return () => {
    targets.delete(node)
    observer.unobserve(node)
    if (!targets.size) {
      observer.disconnect()
      observer = null
    }
  }
}

export function useOnScreen(watched = true) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => (watched && ref.current ? observe(ref.current, setVisible) : undefined), [watched])

  return [ref, visible]
}
