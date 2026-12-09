import { existsSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..')

export const PINNED_MODULES = path.join(ROOT, 'tools', 'npm', 'node_modules')

export function candidateModules() {
  const env = process.env

  return [
    env.HERMES_DESKTOP_NODE_MODULES,
    env.HERMES_DESKTOP_DIR && path.join(env.HERMES_DESKTOP_DIR, 'node_modules'),
    PINNED_MODULES,
    path.join(os.homedir(), '.hermes', 'hermes-agent', 'apps', 'desktop', 'node_modules')
  ].filter(Boolean)
}

export function findModules(packages, folders = candidateModules()) {
  return folders.find(dir => packages.every(name => existsSync(path.join(dir, name, 'package.json')))) ?? null
}

export const MISSING_HINT = 'run: npm ci --prefix tools/npm --ignore-scripts  (or set HERMES_DESKTOP_DIR to apps/desktop of a Hermes checkout)'
