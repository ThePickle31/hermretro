// What a benchmark is set up with, in one box: the prompt, the models, the effort and Run, from one draft (draft.js)
// that is saved as the owner goes.
import { jsx, jsxs, useEffect, useValue } from '#sdk'
import { useCatalog } from './catalog.js'
import { draftFor } from './draft.js'
import { EffortMenu } from './effort-menu.js'
import { ModelsBox } from './models-box.js'
import { PromptBox } from './prompt-box.js'
import { RunBox } from './run-box.js'
import { useStoreChange } from './use-store-change.js'

/** `state` is a `benchmark` answer; `target` the backend it came from (target.js); `show(patch)` puts a new list of
 *  prompts or lineups on the page; `reread` reads the store again; `runs` is what the page knows of the batches
 *  (run-box.js). */
export function Setup({ ctx, target, state, reread, show, runs }) {
  const kept = draftFor(target.key, state)
  const draft = useValue(kept)
  const catalog = useCatalog(target)
  const starting = useStoreChange({ call: target.call, reread, store: state.store })

  // Every render: the app's profile can change under a page that stays, and the earlier call is then refused.
  useEffect(() => kept.reach(target.call, reread))
  // Each read this store answers: the groups with no edit waiting take it, and what is unsaved is sent again.
  useEffect(() => kept.answered(state.setup, state.asked), [kept, state.setup, state.asked])
  useEffect(() => () => kept.flush(), [kept])

  // A gateway from before the models (still running through an update) answers a setup without them and cannot
  // keep them: the models wait for the gateway that can.
  const models = 'models' in state.setup

  return [
    jsxs('div', {
      className: 'cs-bm-box',
      children: [
        jsx(PromptBox, { call: target.call, draft, kept, reread, show, state }, 'prompt'),
        models
          ? jsxs('div', {
              className: 'cs-bm-foot',
              children: [
                jsx(ModelsBox, { call: target.call, catalog, ctx, draft, kept, reread, show, state, target }, 'models'),
                jsx(EffortMenu, { effort: draft.effort, onChange: effort => kept.change({ effort }) }, 'effort'),
                jsx('span', { className: 'cs-bm-grow' }, 'grow'),
                jsx(RunBox, { change: starting, draft, runs, state }, 'run')
              ]
            }, 'foot')
          : null
      ]
    }, 'box'),
    draft.problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: draft.problem }, 'unsaved') : null,
    starting.problem ? jsx('p', { className: 'cs-bm-note', role: 'alert', children: starting.problem }, 'refused') : null
  ]
}
