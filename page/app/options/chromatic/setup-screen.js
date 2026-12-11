import { useHermesSetting } from '#app/options/hermes-setting.js'
import { actionRow } from '#app/options/rows.js'
import { useSendPrompt } from '#app/prompt-block.js'
import { DEVICE_CLI_PROMPT } from '#app/setup/hardware-steps.js'
import { MANUAL_STEPS, STEP_SHORT } from '#app/setup/steps.js'

function shown(step) {
  if (step.state === 'done') return { value: step.id === 'hardware' ? 'On' : 'Done', tone: 'good' }
  if (step.state === 'blocked') return { value: 'Unsupported' }
  if (step.state === 'waiting') return { value: '…' }
  if (step.id === 'hardware') return { value: 'Off' }

  return { value: step.id === 'devicecli' ? 'Install' : 'To do', tone: 'warn' }
}

function action({ step, update, hardware, prompt }) {
  if (step.manual) return () => update({ [MANUAL_STEPS[step.id]]: !step.complete })
  if (step.id === 'devicecli') return step.state === 'todo' && !prompt.pending ? () => void prompt.send() : null

  return hardware.change ? () => hardware.change(1) : null
}

function useSetupRows({ ctx, studio }) {
  const hardware = useHermesSetting({ studio, setting: 'hardware_enabled', label: STEP_SHORT.hardware })
  const prompt = useSendPrompt(ctx, DEVICE_CLI_PROMPT, studio.chat)
  const steps = studio.steps.filter(step => step.hardware)
  const rows = steps.map(step => actionRow({ id: step.id, label: STEP_SHORT[step.id], ...shown(step), run: action({ step, update: studio.updateSetup, hardware, prompt }) }))

  return { rows, start: Math.max(0, steps.findIndex(step => !step.complete)) }
}

export const SETUP_SCREEN = { title: 'Set up', useRows: useSetupRows }
