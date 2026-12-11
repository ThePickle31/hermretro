import { useEffect, useState } from '#sdk'

export function useImageProvider({ request, ready }) {
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (!ready) return undefined
    let live = true
    request('image_options').then(
      answer => live && setLabel(answer.providers.find(row => row.id === answer.selected.provider)?.label ?? ''),
      () => {}
    )

    return () => {
      live = false
    }
  }, [request, ready])

  return label
}
