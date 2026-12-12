// A question belongs to a test-plan ID or the exact untested line. Old build cards still work.
export function promptFor(item, report) {
  const question = report?.questions?.find(entry => {
    const name = entry.check.toLowerCase()
    return item.key === name || item.key === '#' + name
  })

  return {
    text: question?.question ?? item.text,
    replies: question ? [question.works, ...question.issues] : ['Works', 'Something’s wrong']
  }
}

export function messageFor(game, build, answers) {
  const title = [game.displayTitle || game.title, build && 'Build #' + build].filter(Boolean).join(' · ')
  const lines = answers.map(({ question, text, pin }, i) => {
    const point = pin ? ' (pin at x=' + pin.x + ', y=' + pin.y + ' on the 160×144 screen)' : ''

    return (i + 1) + '. ' + question + point + '\n' + text.trim()
  })

  return ['Playtest feedback · ' + title, ...lines].join('\n\n')
}
