import { spawnSync } from 'node:child_process'

export function pageDeclarations(root, ...flags) {
  for (const python of ['python3', 'python']) {
    const result = spawnSync(python, ['tools/bundle/rpc_names.py', ...flags], { cwd: root, encoding: 'utf8' })

    if (result.error?.code === 'ENOENT') {
      continue
    }

    const output = `${result.stdout ?? ''}${result.stderr ?? ''}`.trim()

    if (result.status !== 0) {
      return [output || `${python} tools/bundle/rpc_names.py failed`]
    }

    if (output) {
      console.log(output)
    }

    return []
  }

  return ['Python was not found, so the Desktop declarations could not be generated\nFIX: install Python 3.11 or newer (python3 on PATH), then run node tools/bundle/bundle.mjs again']
}
