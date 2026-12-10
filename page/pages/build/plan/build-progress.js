import { Codicon, jsx, jsxs } from '#sdk'
import { Slot } from '#app/slots.js'
import { Cartridge } from '#pages/games/index.js'
import { canPlayInBuild } from '#pages/build/player/play-card.js'
import { stepWords } from '#pages/build/transcript/step-words.js'

const WORDS = { done: 'Done', now: 'Building', next: 'Next' }

function doing(chat) {
  const tools = (chat?.items ?? []).flatMap(item => (item.kind === 'tools' ? item.tools : []))
  const running = tools.findLast(tool => tool.state === 'running')

  return running ? stepWords(running)[0] : chat?.activity === 'writing' ? 'Writing' : 'Thinking'
}

export function PlanWorking({ chat }) {
  return jsxs('div', { className: 'cs-b-pm-working', role: 'status', children: [jsx('i', { className: 'cs-b-pm-spin' }), doing(chat)] })
}

function Ready({ ctx, game, hardwareOn, onPlay }) {
  return jsxs('div', {
    className: 'cs-b-pm-card cs-b-pm-ready',
    children: [
      jsx(Cartridge, { disabled: true, game, label: game.title, title: game.title }),
      jsxs('div', {
        children: [
          jsx('h3', { children: `${game.title} is ready` }),
          jsx('span', { className: 'cs-grow' }),
          jsxs('div', {
            className: 'cs-b-pm-row',
            children: [
              canPlayInBuild(game) ? jsx('button', { className: 'cs-b-pm-btn go', onClick: onPlay, type: 'button', children: 'Play' }) : null,
              jsx(Slot, { name: 'emulator.barActions', props: { ctx, game, hardwareOn } })
            ]
          })
        ]
      })
    ]
  })
}

export function BuildProgress({ plan, chat, busy, ctx, game, hardwareOn, onPlay }) {
  const tasks = plan.tasks
  const done = tasks.filter(task => task.state === 'done').length

  if (!busy && game && tasks.length && done === tasks.length) {
    return jsx(Ready, { ctx, game, hardwareOn, onPlay })
  }

  return jsxs('div', {
    className: 'cs-b-pm-card',
    children: [
      jsxs('div', {
        className: 'cs-b-pm-row',
        children: [
          jsx('h3', { children: `Building ${game?.title ?? 'the game'}` }),
          jsx('span', { className: 'cs-grow' }),
          tasks.length ? jsx('span', { className: 'cs-b-pm-eyebrow', children: `${done} of ${tasks.length}` }) : null
        ]
      }),
      jsx('div', { className: 'cs-b-pm-bar', children: jsx('i', { className: busy ? 'on' : '', style: { width: `${tasks.length ? Math.max(6, Math.round((100 * (done + 0.5)) / tasks.length)) : 6}%` } }) }),
      jsx('ul', {
        className: 'cs-b-pm-jobs',
        children: tasks.map((task, index) =>
          jsxs('li', {
            className: task.state,
            children: [
              jsxs('div', { children: [jsx('span', { children: task.name }), task.state === 'now' && busy ? jsx('small', { children: doing(chat) }) : null] }),
              task.state === 'now' && busy ? jsx('i', { className: 'cs-b-pm-spin' }) : task.state === 'done' ? jsx(Codicon, { name: 'check', size: 12 }) : null,
              jsx('em', { children: WORDS[task.state] })
            ]
          }, index)
        )
      }),
      !tasks.length && busy ? jsx(PlanWorking, { chat }) : null
    ]
  })
}
