import { jsx } from '#sdk'

export function Lede({ children }) {
  return jsx('p', { className: 'cs-lede', children })
}

// Small print. `tone` takes only 'warn' (the warning colour) or undefined for plain small print.
export function Small({ children, tone }) {
  if (tone !== undefined && tone !== null && tone !== false && tone !== 'warn') {
    throw new RangeError(`Small: unsupported tone ${JSON.stringify(tone)} (expected 'warn' or undefined)`)
  }
  return jsx('p', { className: tone === 'warn' ? 'cs-small cs-warn' : 'cs-small', children })
}

export function Facts({ rows }) {
  return jsx('dl', {
    className: 'cs-facts',
    children: rows.flatMap(([term, text]) => [jsx('dt', { children: term }, `t-${term}`), jsx('dd', { children: text }, `d-${term}`)])
  })
}
