// What hovering a helper shows: its title, model, time and latest output.
import { jsx, jsxs } from '#sdk'
import { modelName } from '#pages/build/composer/model-names.js'
import { elapsedWords, helperElapsed, helperTail } from './helper-words.js'

export function HelperCard({ helper, now }) {
  const elapsed = helperElapsed(helper, now)
  const tail = helperTail(helper)
  const facts = [
    helper.model ? ['Model', modelName(helper.model).name] : null,
    elapsed != null ? [helper.status === 'working' ? 'Running' : 'Took', elapsedWords(elapsed)] : null
  ].filter(Boolean)

  return jsxs('div', {
    className: 'cs-b-hp-card',
    role: 'tooltip',
    children: [
      jsx('span', { className: 'cs-b-hp-title', children: helper.title }),
      facts.length ? jsx('dl', { children: facts.flatMap(([term, value]) => [jsx('dt', { children: term }, `t${term}`), jsx('dd', { children: value }, `d${term}`)]) }) : null,
      tail.length ? jsx('pre', { children: tail.join('\n') }) : null
    ]
  })
}
