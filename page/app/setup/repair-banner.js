import { Button, Codicon, host, jsx, jsxs, useLayoutEffect, useRef, useState } from '#sdk'
import { callStudio, studioError } from '#app/backend.js'
import { AGENT_SETTINGS_HREF } from '#app/ids.js'
import { RPC_STUDIO_CLAUDE_SIGN_IN } from '#app/rpc.js'
import { STEP_SHORT } from './steps.js'

const SIGN_IN_TIMEOUT_MS = 660_000

function needsClaude(step, profile) {
  return step.id === 'profile' && Boolean(profile?.is_studio) && profile.studio?.claude_login?.signed_in === false
}

function signInError(data) {
  if (!data?.ok) return data?.error || 'The Claude sign-in did not finish.'

  return data.claude_login?.via === 'token'
    ? "Claude is still not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work."
    : 'Claude is still not signed in.'
}

export function useClaudeSignIn({ canUseBackend, ready, scope, onSignedIn }) {
  const [pending, setPending] = useState([])
  const shown = useRef(null)
  useLayoutEffect(() => {
    shown.current = { scope, onSignedIn }
    return () => { shown.current = null }
  })
  const working = pending.includes(scope)

  const signIn = async () => {
    if (!canUseBackend()) return
    const studio = scope
    setPending(current => [...current, studio])

    try {
      const data = await callStudio(RPC_STUDIO_CLAUDE_SIGN_IN, {}, SIGN_IN_TIMEOUT_MS)

      if (data?.claude_login?.signed_in !== true) {
        throw new Error(signInError(data))
      }

      const page = shown.current
      if (page?.scope !== studio) return
      host.notify({ kind: 'success', message: 'Signed in to Claude' })
      await page.onSignedIn()
    } catch (error) {
      if (shown.current?.scope === studio) host.notify({ kind: 'error', message: studioError(error, 'sign in to Claude') })
    } finally {
      setPending(current => current.filter(key => key !== studio))
    }
  }

  return { working, disabled: working || !ready, signIn }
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
    button: { disabled: signIn.disabled, onClick: () => void signIn.signIn(), children: 'Sign in to Claude' }
  }
}

export function RepairBanner({ step, profile, signIn }) {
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
