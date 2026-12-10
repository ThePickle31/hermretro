import { effortLabel, effortLevels, fixedEffort, modelTitle, useNewChatModel, useStartPlan } from '#pages/index.js'
import { useModelScreen } from './model-screen.js'
import { ON_OFF, pickRow } from './pick.js'
import { usePluginSetting } from './plugin-setting.js'

const START = [{ id: false, label: 'Build it' }, { id: true, label: 'Plan first' }]
const MODEL_SCREEN = { title: 'Model', useOptions: useModelScreen }

function efforts(caps, effort) {
  const levels = fixedEffort(caps) ? [] : effortLevels(caps).map(([id, label]) => ({ id, label }))

  return levels.some(level => level.id === effort) ? levels : [{ id: effort, label: effortLabel(effort) }, ...levels]
}

export function useGameOptions({ ctx, studio }) {
  const [plan, setPlan] = useStartPlan()
  const model = useNewChatModel(ctx)
  const playable = usePluginSetting({ status: studio.status, setting: 'live_player', label: 'Playable copy' })
  const effort = model.pick.effort ?? ''

  return {
    rows: [
      pickRow({ id: 'start', label: 'Start with', choices: START, current: plan, choose: setPlan }),
      { id: 'model', label: 'Model', value: model.pick.model ? modelTitle(model.pick.model) : '', screen: MODEL_SCREEN },
      pickRow({ id: 'effort', label: 'Effort', choices: efforts(model.caps, effort), current: effort, choose: next => model.change({ effort: next }) }),
      model.fastOffered ? pickRow({ id: 'fast', label: 'Fast', choices: ON_OFF, current: model.pick.fast === true, choose: fast => model.change({ fast }) }) : null,
      { ...playable, gap: true }
    ].filter(Boolean)
  }
}
