import { jsx, jsxs, useEffect, useRef, useState } from '#sdk'

export const answersMessage = (questions, answers) =>
  questions.map((question, index) => `${question}\n${answers[index]?.trim() || 'You decide.'}`).join('\n\n')

export function QuestionForm({ questions, onSend }) {
  const [at, setAt] = useState(0)
  const [answers, setAnswers] = useState(() => questions.map(() => ''))
  const box = useRef(null)
  const last = at === questions.length - 1

  useEffect(() => {
    box.current?.focus()
  }, [at])

  const next = given => {
    const kept = answers.map((answer, index) => (index === at ? given : answer))

    setAnswers(kept)

    if (last) {
      onSend(answersMessage(questions, kept))
    } else {
      setAt(at + 1)
    }
  }

  return jsxs('form', {
    className: 'cs-b-pm-form',
    onSubmit: event => {
      event.preventDefault()
      next(answers[at])
    },
    children: [
      jsxs('div', {
        className: 'cs-b-pm-one',
        children: [
          jsx('span', { className: 'cs-b-pm-eyebrow', children: `Question ${at + 1} of ${questions.length}` }),
          jsx('label', { htmlFor: 'cs-b-pm-answer', children: questions[at] }),
          jsx('textarea', {
            id: 'cs-b-pm-answer',
            onChange: event => setAnswers(answers.map((answer, index) => (index === at ? event.target.value : answer))),
            onKeyDown: event => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault()
                next(answers[at])
              }
            },
            placeholder: 'Your answer…',
            ref: box,
            rows: 3,
            value: answers[at]
          })
        ]
      }),
      jsxs('div', {
        className: 'cs-b-pm-foot',
        children: [
          jsx('div', { 'aria-hidden': true, className: 'cs-b-pm-dots', children: questions.map((_, index) => jsx('i', { className: index < at ? 'done' : index === at ? 'now' : '' }, index)) }),
          jsx('span', { className: 'cs-grow' }),
          at ? jsx('button', { className: 'cs-b-pm-btn quiet', onClick: () => setAt(at - 1), type: 'button', children: 'Back' }) : null,
          jsx('button', { className: 'cs-b-pm-btn quiet', onClick: () => next(''), type: 'button', children: 'Decide for me' }),
          jsx('button', { className: 'cs-b-pm-btn go', type: 'submit', children: last ? 'Send' : 'Next' })
        ]
      })
    ]
  })
}
