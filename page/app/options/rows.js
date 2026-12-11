const ON_OFF = [{ id: true, label: 'On' }, { id: false, label: 'Off' }]

function row({ id, label, value = '', gap = false, tone, note }) {
  return { id, label, value, gap, tone, note }
}

export function choiceRow({ choices, current, choose, locked = false, ...shown }) {
  const index = Math.max(0, choices.findIndex(choice => choice.id === current))
  const step = dir => choose(choices[(index + dir + choices.length) % choices.length].id)

  return { ...row({ ...shown, value: choices[index]?.label }), change: locked || choices.length < 2 ? null : step }
}

export function toggleRow({ on, set, ...shown }) {
  return choiceRow({ ...shown, choices: ON_OFF, current: on, choose: set })
}

export function actionRow({ run, ...shown }) {
  return { ...row(shown), open: run ?? null }
}

export function screenRow({ screen, ...shown }) {
  return { ...row(shown), screen }
}

export function infoRow(shown) {
  return row(shown)
}

export function itemRow({ picked, choose, title, verb = 'Choose', choices, current, switchTo, ...shown }) {
  const { change } = choices ? choiceRow({ ...shown, choices, current, choose: switchTo }) : {}

  return { ...row(shown), title, picked, pick: choose, verb, change }
}
