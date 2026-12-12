export function Lede({ children }) {
  return <p className="cs-lede">{children}</p>
}

export function Chip({ tone = '', children }) {
  return <span className={`cs-chip ${tone}`}><i />{children}</span>
}

// Only the warning tone changes the colour. Unknown tones still show the message.
export function Small({ children, tone }) {
  return <p className={tone === 'warn' ? 'cs-small cs-warn' : 'cs-small'}>{children}</p>
}

export function Facts({ rows }) {
  return (
    <dl className="cs-facts">
      {rows.flatMap(([term, text]) => [<dt key={`t-${term}`}>{term}</dt>, <dd key={`d-${term}`}>{text}</dd>])}
    </dl>
  )
}
