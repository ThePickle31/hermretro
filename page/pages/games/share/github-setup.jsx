import { Button, CopyButton, useEffect, useState } from '#sdk'
import { callStudioOnly, studioError } from '#app/backend.js'
import { RPC_GAME_SHARE_SETUP } from '#app/rpc.js'
import { ExternalLink } from '#shared/ui/links.js'

export function GithubSetup({ ctx, setup, install, refresh }) {
  const [login, setLogin] = useState(null)
  const [error, setError] = useState('')
  async function signIn(action) {
    setError('')
    try {
      const result = await callStudioOnly(RPC_GAME_SHARE_SETUP, { action })
      if (action === 'cancelLogin') {
        setLogin(null)
      } else if (result?.waiting) {
        setLogin(result)
      } else {
        setLogin(null)
        if (result?.error) setError(result.error)
        else refresh()
      }
    } catch (reason) {
      setLogin(null)
      setError(studioError(reason, 'sign in'))
    }
  }
  useEffect(() => {
    if (!login?.waiting) return undefined
    const id = setTimeout(() => void signIn('loginStatus'), 1500)
    return () => clearTimeout(id)
  }, [login])
  return <div className="cs-share-setup">
    {!setup.git ? <>
      {setup.installer ? <Button onClick={() => void install('installGit')}>Install Git with system tools</Button> : null}
      <ExternalLink ctx={ctx} href="https://git-scm.com/downloads">Git installation guide</ExternalLink>
    </> : !setup.gh ? <>
      <Button onClick={() => void install('installCli')}>Install GitHub CLI for HermRetro</Button>
      <ExternalLink ctx={ctx} href={'https://github.com/cli/cli/releases/tag/v' + setup.version}>GitHub CLI v{setup.version}</ExternalLink>
    </> : login?.waiting ? <>
      {login.userCode ? <>
        <code>{login.userCode}</code><CopyButton label="Copy code" text={login.userCode} />
        <ExternalLink ctx={ctx} href="https://github.com/login/device">Continue on GitHub</ExternalLink>
      </> : 'Waiting for GitHub…'}
      <Button variant="ghost" onClick={() => void signIn('cancelLogin')}>Cancel sign-in</Button>
    </> : <Button onClick={() => void signIn('login')}>Sign in with GitHub CLI</Button>}
    {error ? <div role="alert">{error}</div> : null}
  </div>
}
