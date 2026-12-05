// The model's reasoning as thoughts: what a stored row keeps of it, and one that arrives in one piece.

/** The readable text of a row's provider reasoning details: each block's summary, thinking, content or text. */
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

  return (Array.isArray(blocks) ? blocks : [blocks])
    .map(block => (typeof block === 'string' ? block : [block?.summary, block?.thinking, block?.content, block?.text].find(value => typeof value === 'string' && value.trim()) ?? '').trim())
    .filter((text, index, all) => text && all.indexOf(text) === index)
    .join('\n\n')
}

/** A stored assistant row's reasoning, as Hermes means it shown: its `display_reasoning` when the gateway made one
 *  (even an empty one: what it withheld stays out), else the reasoning it returns beside the text. */
export function storedThought(message) {
  if (typeof message.display_reasoning === 'string') {
    return message.display_reasoning.trim()
  }

  const plain = [message.reasoning, message.reasoning_content].find(value => typeof value === 'string' && value.trim())

  return plain?.trim() ?? detailsText(message.reasoning_details)
}

/** A response's reasoning that came in one piece (`reasoning.available`, sent once its words have streamed): a
 *  closed thought before those words, where a stored session has it. */
export function thoughtBeforeWords(items, text, now) {
  const words = items.at(-1)?.kind === 'assistant' ? items.length - 1 : items.length

  return [...items.slice(0, words), { kind: 'thought', open: false, text, at: items[words]?.at ?? now }, ...items.slice(words)]
}
