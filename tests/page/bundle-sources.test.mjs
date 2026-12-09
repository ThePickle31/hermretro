import assert from 'node:assert/strict'
import { appendFileSync, cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'

import { WORKFLOW_SOURCE } from '../../tools/bundle/page-declarations.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')
const COPIED = ['page', 'tools/bundle', 'desktop/plugin.js', 'player/frame-shim.js', WORKFLOW_SOURCE]

test('source edits mark stale the outputs whose source hashes cover them', async t => {
  const work = mkdtempSync(path.join(os.tmpdir(), 'hermretro-bundle-'))
  t.after(() => rmSync(work, { recursive: true, force: true }))
  for (const item of COPIED) cpSync(path.join(root, item), path.join(work, item), { recursive: true })
  const { staleReasons } = await import(pathToFileURL(path.join(work, 'tools/bundle/bundle.mjs')).href)
  const staleAfterEditing = file => {
    const original = readFileSync(path.join(work, file))
    appendFileSync(path.join(work, file), '\n')
    const stale = staleReasons().map(reason => reason.split(' ')[0])
    writeFileSync(path.join(work, file), original)
    return stale
  }

  assert.deepEqual(staleReasons(), [])
  for (const file of ['page/frame/index.js', 'page/shared/player/protocol.js', 'page/shared/player/targets.js']) {
    assert.deepEqual(staleAfterEditing(file), ['desktop/plugin.js', 'player/frame-shim.js'], file)
  }
  for (const file of ['page/shared/ui/text.js', 'page/shared/art/index.js']) {
    assert.deepEqual(staleAfterEditing(file), ['desktop/plugin.js'], file)
  }
})
