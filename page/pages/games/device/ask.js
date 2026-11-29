// The Games page's one door to Install on Chromatic in the backend (device_install, backend/library/device_rpcs.py),
// in the hermretro profile only: every answer is `{ ok, ... }` or `{ ok: false, code?, error }`, never a throw.
import { callStudioOnly, studioError } from '#app/backend.js'
import { RPC_DEVICE_INSTALL } from '#app/rpc.js'

export async function askDevice(action, params = {}, timeoutMs) {
  try {
    return await callStudioOnly(RPC_DEVICE_INSTALL, { action, ...params }, timeoutMs)
  } catch (error) {
    return { ok: false, error: studioError(error, 'install on your Chromatic') }
  }
}
