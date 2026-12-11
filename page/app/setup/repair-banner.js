import { Button, Codicon, host, jsx, jsxs, useState } from '#sdk'
import { callStudio, studioError } from '#app/backend.js'
import { AGENT_SETTINGS_HREF } from '#app/ids.js'
import { RPC_STUDIO_CLAUDE_SIGN_IN } from '#app/rpc.js'
import { STEP_SHORT } from './steps.js'

const SIGN_IN_TIMEOUT_MS = 660_000

function needsClaude(step, profile) {
  return step.id === 'profile' && Boolean(profile?.is_studio) && profile.studio?.claude_login?.signed_in === false
}

function useClaudeSignIn(onSignedIn) {
  const [working, setWorking] = useState(false)

  const signIn = async () => {
    setWorking(true)

    try {
      const data = await callStudio(RPC_STUDIO_CLAUDE_SIGN_IN, {}, SIGN_IN_TIMEOUT_MS)

      if (!data?.ok) {
        throw new Error(data?.error || 'The Claude sign-in did not finish.')
      }

      host.notify({ kind: 'success', message: 'Signed in to Claude' })
      onSignedIn()
    } catch (error) {
      host.notify({ kind: 'error', message: studioError(error, 'sign in to Claude') })
    } finally {
      setWorking(false)
    }
  }

  return { working, signIn }
}

function bannerParts(step, claude, signIn) {
  if (!claude) {
    return {
      text: `${STEP_SHORT[step.id]} needs attention: ${step.title.toLowerCase()} again to keep building games.`,
      button: { onClick: () => host.navigate(AGENT_SETTINGS_HREF), children: 'Repair' }
    }
  }

  return {
    text: signIn.working ? 'Waiting for the Claude sign-in…' : `${STEP_SHORT[step.id]} needs attention: Claude is not signed in.`,
    button: { disabled: signIn.working, onClick: () => void signIn.signIn(), children: 'Sign in to Claude' }
  }
}

export function RepairBanner({ step, profile, onSignedIn }) {
  const signIn = useClaudeSignIn(onSignedIn)
  const { text, button } = bannerParts(step, needsClaude(step, profile), signIn)

  return jsxs('div', {
    className: 'cs-repair',
    role: 'status',
    children: [
      jsx(Codicon, { name: 'warning', size: 14 }),
      jsx('span', { children: text }),
      jsx(Button, { ...button, size: 'sm', variant: 'outline' })
    ]
  })
}
