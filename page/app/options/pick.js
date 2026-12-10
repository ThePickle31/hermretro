export const ON_OFF = [{ id: true, label: 'On' }, { id: false, label: 'Off' }]

export function pickRow({ id, label, choices, current, choose }) {
  const index = Math.max(0, choices.findIndex(choice => choice.id === current))

  return {
    id,
    label,
    value: choices[index]?.label ?? '',
    change: choices.length > 1 ? dir => choose(choices[(index + dir + choices.length) % choices.length].id) : null
  }
}
