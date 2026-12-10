// The sandbox's browser: headless Chromium on the sandbox's Hermes Webapp, driven over loopback HTTP.
//   node tools/dev/studio_browser.mjs <sandbox dir> <Hermes Desktop source dir>
// It signs in with a one-use link from `hermes webapp --no-open` (never a window: the browser is headless and nothing
// is opened on the desktop). `python tools/dev ui <verb>` then posts {verb, ...} to /do with the token in
// x-studio-token.
import { execFile } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import http from 'node:http'
import { createRequire } from 'node:module'
import os from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'

const [sandbox, desktop] = process.argv.slice(2)
const token = process.env.STUDIO_TOKEN
const run = promisify(execFile)
const require = createRequire(path.join(desktop, 'package.json'))
const { chromium, expect } = require('@playwright/test')
const STATE = path.join(sandbox, 'browser-state.json')
const SHOTS = path.join(sandbox, 'shots')
const ROUTE = '#/hermretro'
const VIEWPORT = { width: 1440, height: 900 }
// Hermes ships a package's desktop half switched off until the user turns it on (Hermes Market > Plugins); this is
// that choice, made for the sandbox's page.
const DECISIONS = 'hermes.desktop.pluginDecisions.v2'
const errors = []

function chromiumPath() {
  const own = chromium.executablePath()
  if (existsSync(own)) return own
  const cache = process.env.PLAYWRIGHT_BROWSERS_PATH || (process.platform === 'darwin' ? path.join(os.homedir(), 'Library', 'Caches', 'ms-playwright') : path.join(os.homedir(), '.cache', 'ms-playwright'))
  const inside = process.platform === 'darwin'
    ? ['chrome-mac-arm64', 'chrome-mac-x64', 'chrome-mac'].flatMap(folder => [`${folder}/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`, `${folder}/Chromium.app/Contents/MacOS/Chromium`])
    : ['chrome-linux64/chrome', 'chrome-linux/chrome']
  const folders = existsSync(cache) ? readdirSync(cache).filter(name => /^chromium-\d+$/.test(name)).sort((a, b) => Number(b.slice(9)) - Number(a.slice(9))) : []
  for (const folder of folders) for (const file of inside) if (existsSync(path.join(cache, folder, file))) return path.join(cache, folder, file)
  throw new Error(`no Chromium for Playwright\nFIX: cd ${desktop} && npx playwright install chromium`)
}

async function signIn(page) {
  const { stdout } = await run('hermes', ['webapp', '--no-open', '--skip-build'], { env: process.env, encoding: 'utf8' })
  const link = stdout.match(/http:\/\/127\.0\.0\.1:\d+\/webapp\/launch#\S+/)?.[0]
  if (!link) throw new Error(`hermes webapp gave no sign-in link:\n${stdout.slice(-400)}`)
  await page.goto(link)
  await page.waitForURL(url => !url.pathname.startsWith('/webapp/launch'), { timeout: 30_000 })
  return new URL(page.url()).origin
}

const browser = await chromium.launch({ headless: true, executablePath: chromiumPath() })
const context = await browser.newContext({
  viewport: VIEWPORT,
  colorScheme: 'dark',
  storageState: existsSync(STATE) ? STATE : undefined
})
await context.addInitScript(key => {
  const decisions = JSON.parse(localStorage.getItem(key) || '{}')
  decisions.hermretro = true
  localStorage.setItem(key, JSON.stringify(decisions))
}, DECISIONS)
const page = await context.newPage()
page.on('console', message => {
  if (message.type() === 'error') errors.push(message.text().slice(0, 500))
})
page.on('pageerror', error => errors.push(String(error).slice(0, 500)))
const origin = await signIn(page)

// Through the sidebar's HermRetro row, as a user opens it. The app routes to its home screen while it boots, which
// undoes a click made before that (Hermes 1.0 on a new home), so the click is made again until the page shows.
async function openStudio() {
  if (!page.url().startsWith(origin)) await page.goto(origin)
  const nav = page.getByText('HermRetro', { exact: true }).first()
  const shown = page.locator('.cs-page nav, .cs-page .cs-fr').first()
  await nav.waitFor({ timeout: 60_000 })
  await expect(async () => {
    await nav.click()
    await shown.waitFor({ timeout: 5_000 })
  }).toPass({ timeout: 30_000 })
  await settled()
}

/** Until the page shows no loading sign (asking for its status, reading its games, opening a conversation), seen
 * twice in a row: one request's sign goes a moment before the next one's comes. A page that keeps its sign (an
 * install under way) is left as it is after ten seconds. */
async function settled() {
  const end = Date.now() + 10_000
  let quiet = 0
  while (quiet < 2 && Date.now() < end) {
    quiet = (await page.locator('.cs-watch:visible, .cs-b-skel:visible').count()) ? 0 : quiet + 1
    await page.waitForTimeout(150)
  }
}

await openStudio()

/** The first visible element `target` names: a CSS selector, in the page or a frame it shows now (the player's), a
 * button or link's name, or text on the page. What reads as a selector and matches nothing (`cover.png`) is looked
 * for as text, and what reads as a name or text and is neither (`div > iframe`) as a selector. */
async function find(target) {
  const shown = await page.locator('iframe:visible').all() // a frame the page hides keeps its elements "visible"
  const css = [page.locator(target), ...shown.map(frame => frame.contentFrame().locator(target))]
  const candidates = /^[.#[]|^[a-z]+[.#[:]/.test(target)
    ? [...css, page.getByText(target, { exact: true }), page.getByText(target)]
    : [page.getByRole('button', { name: target, exact: true }), page.getByRole('link', { name: target, exact: true }), page.getByRole('tab', { name: target, exact: true }), page.getByText(target, { exact: true }), page.getByRole('button', { name: target }), page.getByText(target), ...css]
  for (const locator of candidates) {
    const count = await locator.count().catch(() => 0) // text that is no selector at all (`a:b`, `Build #1`)
    for (let index = 0; index < count; index += 1) if (await locator.nth(index).isVisible()) return locator.nth(index)
  }
  throw new Error(`nothing visible matches ${JSON.stringify(target)}`)
}

/** A chord's keys: `Control+a` is two, and a `+` with nothing before it is the plus key (`Shift++`). */
function chordKeys(chord) {
  const keys = ['']
  for (const char of chord) {
    if (char === '+' && keys.at(-1)) keys.push('')
    else keys[keys.length - 1] += char
  }
  return keys
}

let scheme = 'dark'
async function setTheme(mode) {
  await page.emulateMedia({ colorScheme: mode })
  scheme = mode
}

const busy = () => page.locator('.cs-b-pill.busy, button[aria-label="Stop"]').count()

/** Until no turn runs, seen twice in a row a second apart (a turn's steps leave short gaps between them). */
async function idle(timeout) {
  const end = Date.now() + timeout
  let quiet = 0
  while (quiet < 2) {
    if (Date.now() > end) throw new Error(`a turn was still running after ${timeout / 1000} s`)
    quiet = (await busy()) ? 0 : quiet + 1
    await page.waitForTimeout(1000)
  }
}

/** Where a shot goes, as [path without its ending, ending]: a name that is a path is that file, as it is spelled. */
function placed(name) {
  if (!name || !path.isAbsolute(name)) return [path.join(SHOTS, (name || `shot-${Date.now()}`).replace(/[^\w.-]+/g, '-')), '.png']
  const ending = /\.png$/i.exec(name)?.[0] ?? ''
  return [name.slice(0, name.length - ending.length), ending || '.png']
}

// With widths or themes: one picture at each, named NAME.<width>.<theme>.png, and the page left as it was.
async function shot({ name, full, target, widths, themes }) {
  const [base, png] = placed(name)
  mkdirSync(path.dirname(base), { recursive: true })
  const take = async (file, settle) => {
    await page.waitForTimeout(settle)
    if (target) await (await find(target)).screenshot({ path: file, type: 'png' })
    else await page.screenshot({ path: file, type: 'png', fullPage: Boolean(full) })
    return file
  }
  if (!widths && !themes) return { file: await take(`${base}${png}`, 300) } // let a click's transition finish
  const before = { size: page.viewportSize(), scheme }
  const files = []
  try {
    for (const theme of themes || [scheme]) {
      await setTheme(theme)
      for (const width of widths || [before.size.width]) {
        await page.setViewportSize({ width, height: before.size.height })
        files.push(await take(`${base}.${width}.${theme}${png}`, 700)) // the page lays itself out again
      }
    }
  } finally {
    await page.setViewportSize(before.size)
    await setTheme(before.scheme)
  }
  return { files }
}

const VERBS = {
  shot,
  text: async ({ target }) => ({ text: await (target ? await find(target) : page.locator('body')).ariaSnapshot() }),
  go: async ({ page: name }) => {
    if (!page.url().includes(ROUTE)) await openStudio()
    // A flagged page's tab shows only once the status has answered, so the click waits for it.
    await expect(async () => (await find(name[0].toUpperCase() + name.slice(1))).click()).toPass({ timeout: 15_000 })
    await settled()
    return {}
  },
  click: async ({ target }) => (await (await find(target)).click(), {}),
  hover: async ({ target }) => (await (await find(target)).hover(), {}),
  // Into view, or with `by` that many pixels of wheel over it (where the pointer is, with no target). The wheel
  // moves the page a frame or two after the call returns.
  scroll: async ({ target, by }) => {
    if (target) await (await find(target))[by == null ? 'scrollIntoViewIfNeeded' : 'hover']()
    if (by) {
      await page.mouse.wheel(0, by)
      await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))))
    }
    return {}
  },
  // Where the focus is. Held for `ms` each: a game reads its buttons once a frame, and misses a key let go at once.
  // A chord that names no key at its end (`Shift+Backspcae`) lets go of the ones it had down.
  key: async ({ keys, ms }) => {
    for (const chord of keys) {
      const down = []
      try {
        for (const key of chordKeys(chord)) {
          await page.keyboard.down(key)
          down.push(key)
        }
        if (ms) await page.waitForTimeout(ms)
      } finally {
        for (const key of down.reverse()) await page.keyboard.up(key)
      }
    }
    return {}
  },
  type: async ({ text, target, submit }) => {
    const box = target ? await find(target) : page.locator('textarea:visible').last()
    await box.fill(text)
    if (submit) await box.press('Enter')
    return {}
  },
  say: async ({ text, wait = true, timeout = 600 }) => {
    const box = page.locator('textarea:visible').last()
    await box.fill(text)
    await box.press('Enter')
    if (wait) {
      await page.waitForTimeout(1500)
      await idle(timeout * 1000)
    }
    return {}
  },
  idle: async ({ timeout = 600 }) => (await idle(timeout * 1000), {}),
  wait: async ({ target, ms, timeout = 60 }) => {
    if (ms) await page.waitForTimeout(ms)
    if (target) await expect(() => find(target)).toPass({ timeout: timeout * 1000 })
    return {}
  },
  eval: async ({ js }) => ({ value: await page.evaluate(js) }),
  resize: async ({ width, height }) => (await page.setViewportSize({ width, height: height || VIEWPORT.height }), {}),
  theme: async ({ mode }) => (await setTheme(mode), {}),
  reload: async () => {
    await page.reload()
    await openStudio()
    return {}
  },
  errors: async () => ({ errors: errors.splice(0) }),
  storage: async ({ key, value }) => {
    await page.evaluate(([name, data]) => localStorage.setItem(`hermes.plugin.hermretro.${name}`, JSON.stringify(data)), [key, value])
    return {}
  },
  save: async () => (await context.storageState({ path: STATE }), {}),
  url: async () => ({ url: page.url() })
}

let queue = Promise.resolve()
const server = http.createServer((request, response) => {
  const reply = (status, body) => {
    response.writeHead(status, { 'Content-Type': 'application/json' })
    response.end(JSON.stringify(body))
  }
  if (request.method !== 'POST' || request.url !== '/do' || request.headers['x-studio-token'] !== token) return reply(403, { error: 'forbidden' })
  let body = ''
  request.on('data', chunk => { body += chunk })
  request.on('end', () => {
    // One command at a time, in the order they came.
    queue = queue.then(async () => {
      try {
        const args = JSON.parse(body || '{}')
        const verb = VERBS[args.verb]
        if (!verb) return reply(400, { error: `unknown verb ${args.verb}; one of: ${Object.keys(VERBS).join(', ')}` })
        const result = await verb(args)
        await context.storageState({ path: STATE })
        reply(200, result)
      } catch (error) {
        reply(500, { error: String(error?.message ?? error).slice(0, 2000) })
      }
    })
  })
})

server.listen(0, '127.0.0.1', () => {
  writeFileSync(path.join(sandbox, 'browser.port'), String(server.address().port))
  console.log(`ready on ${origin}`)
})

const stop = async () => {
  try { await context.storageState({ path: STATE }) } catch {}
  await browser.close()
  process.exit(0)
}
process.on('SIGTERM', stop)
process.on('SIGINT', stop)
