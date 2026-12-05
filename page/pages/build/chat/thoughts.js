// The model's reasoning as thoughts: what a stored row keeps of it, and one that arrives in one piece.

// A provider's native record beside its reasoning: replay data, never words to read.
const OPAQUE = new Set(['signature', 'projection', 'data', 'type'])

/** The readable reasoning inside a details block, however deep (a provider's native record wraps its signed
 *  thinking and its public answer together): a summary, reasoning text or thinking, never the answer's `text`. */
function nestedReasoning(node, keep) {
  if (Array.isArray(node)) {
    node.forEach(item => nestedReasoning(item, keep))
  } else if (node && typeof node === 'object') {
    keep(node.type === 'reasoning.summary' ? node.summary : node.type === 'reasoning.text' ? node.text : node.thinking)

    for (const [key, value] of Object.entries(node)) {
      if (!OPAQUE.has(key)) {
        nestedReasoning(value, keep)
      }
    }
  }
}

/** The readable text of a row's provider reasoning details, as Hermes shows it: each block's summary, thinking,
 *  content or text, then the reasoning it nests. */
function detailsText(details) {
  let blocks = details

  if (typeof blocks === 'string') {
    if (!/^\s*[[{]/.test(blocks)) {
      return blocks.trim()
    }

    try {
      blocks = JSON.parse(blocks)
    } catch {
      return ''
    }
  }

  const texts = []
  const keep = value => {
    const text = typeof value === 'string' ? value.trim() : ''

    if (text && !texts.includes(text)) {
      texts.push(text)
    }
  }

  for (const block of Array.isArray(blocks) ? blocks : [blocks]) {
    keep(typeof block === 'string' ? block : [block?.summary, block?.thinking, block?.content, block?.text].find(value => typeof value === 'string' && value.trim()))
    nestedReasoning(block, keep)
  }

  return texts.join('\n\n')
}

/** Hermes's display rows by row id (`display_messages`, which `session.resume` adds when asked for its display
 *  projection): the stored rows as Hermes shows them, a provider's public commentary taken out of its reasoning.
 *  Null where the gateway gave none. */
export function displayRows(rows) {
  return Array.isArray(rows) ? new Map(rows.filter(row => row?.row_id != null).map(row => [row.row_id, row])) : null
}

/** A stored assistant row's reasoning, as Hermes means it shown: read from its display row where the resume gave
 *  display rows (a row they leave out shows nothing), as its `display_reasoning` when there is one (even an empty
 *  one: what Hermes withheld stays out), else the reasoning beside the text. */
export function storedThought(message, shown) {
  const row = shown && message.row_id != null ? shown.get(message.row_id) : message

  if (typeof row?.display_reasoning === 'string') {
    return row.display_reasoning.trim()
  }

  const plain = [row?.reasoning, row?.reasoning_content].find(value => typeof value === 'string' && value.trim())

  return plain?.trim() ?? detailsText(row?.reasoning_details)
}

/** A stored session's thoughts are held (kept, not drawn) until Hermes says whether this session's reasoning
 *  shows: then they are drawn, or dropped. */
export function settledThoughts(items, shown) {
  return shown ? items.map(item => (item.held ? { ...item, held: false } : item)) : items.filter(item => !item.held)
}

/** A response's reasoning that came in one piece (`reasoning.available`, sent once its words have streamed): a
 *  closed thought before those words, where a stored session has it. */
export function thoughtBeforeWords(items, text, now) {
  const words = items.at(-1)?.kind === 'assistant' ? items.length - 1 : items.length

  return [...items.slice(0, words), { kind: 'thought', open: false, text, at: items[words]?.at ?? now }, ...items.slice(words)]
}
