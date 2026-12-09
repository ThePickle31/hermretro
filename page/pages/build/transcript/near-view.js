// Every turn stays in the chat, so the pictures of one far above the view wait until it comes near: the ones on
// screen are not kept waiting.
import { useEffect, useRef, useState } from '#sdk'

// How far outside the view a turn starts loading, so its pictures are there when it scrolls in.
const MARGIN = '800px 0px'

const observers = new WeakMap()

function whenNear(node, onNear) {
  const root = node.closest('.cs-b-tx')
  let watched = observers.get(root)

  if (!watched) {
    const targets = new Map()

    watched = {
      targets,
      observer: new IntersectionObserver(
        entries => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              targets.get(entry.target)?.()
            }
          }
        },
        { root, rootMargin: MARGIN }
      )
    }
    observers.set(root, watched)
  }

  watched.targets.set(node, onNear)
  watched.observer.observe(node)

  return () => {
    watched.targets.delete(node)
    watched.observer.unobserve(node)
  }
}

export function useNearView() {
  const ref = useRef(null)
  const [near, setNear] = useState(typeof IntersectionObserver !== 'function')

  useEffect(() => (near || !ref.current ? undefined : whenNear(ref.current, () => setNear(true))), [near])

  return [ref, near]
}
