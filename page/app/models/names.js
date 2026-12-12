// Effort levels Hermes accepts (`hermes_constants.VALID_REASONING_EFFORTS`), in plain words.
export const EFFORTS = [
  ['none', 'Off', 'No extra thinking'],
  ['minimal', 'Minimal', 'Fastest. Fine for small tweaks'],
  ['low', 'Low', 'Quick edits: text, colours, timing'],
  ['medium', 'Medium', 'Most changes'],
  ['high', 'High', 'New mechanics, tricky bugs'],
  ['xhigh', 'X-high', 'Big features, whole levels'],
  ['max', 'Max', 'Slowest, uses the most of your plan']
]
export const fixedEffort = caps => (caps ? caps.reasoning === false : false)
export function effortLevels(caps) {
  const allowed = caps?.reasoning_efforts ?? caps?.supported_efforts
  const levels = allowed?.includes('ultra') ? [...EFFORTS, ['ultra', 'Ultra', 'Maximum reasoning']] : EFFORTS
  return levels.filter(([key]) => key === 'none' ? caps?.can_disable_reasoning !== false :
    !Array.isArray(allowed) || allowed.includes(key))
}
export const effortLabel = value => EFFORTS.find(([key]) => key === value)?.[1] ?? (value === 'ultra' ? 'Ultra' : value ? value : 'Default')

export function modelName(id) {
  let raw = String(id ?? '').split('/').pop()
  const tags = []

  raw = raw.replace(/\[(\d+)m\]$/i, (_, size) => {
    tags.push(`${size}M`)

    return ''
  })
  raw = raw.replace(/-(\d+)k$/i, (_, size) => {
    tags.push(`${size}K`)

    return ''
  })
  raw = raw.replace(/-\d{8}$/, '')

  const words = []

  for (const part of raw.split('-').filter(Boolean)) {
    const last = words[words.length - 1]

    if (/^\d+$/.test(part) && last && /\d$/.test(last)) {
      words[words.length - 1] = `${last}.${part}`
    } else {
      words.push(part)
    }
  }

  const name = words
    .map(word => (/^gpt$/i.test(word) ? 'GPT' : /^[a-z]/.test(word) ? word[0].toUpperCase() + word.slice(1) : word))
    .join(' ')
    .replace(/^GPT (\d)/, 'GPT-$1')

  return { name: name || String(id ?? ''), tags }
}

export const modelTitle = id => {
  const { name, tags } = modelName(id)

  return [name, ...tags].join(' ')
}

export const providerMark = name => (String(name ?? '?').replace(/[^A-Za-z0-9]/g, '')[0] ?? '?').toUpperCase()

export function providerMarks(providers) {
  const letters = providers.map(item => String(item.name ?? item.slug ?? '?').replace(/[^A-Za-z0-9]/g, ''))
  const first = letters.map(word => (word[0] ?? '?').toUpperCase())

  return new Map(providers.map((item, index) => [
    item.slug,
    first.filter(letter => letter === first[index]).length > 1 ? first[index] + (letters[index][1] ?? '').toLowerCase() : first[index]
  ]))
}
