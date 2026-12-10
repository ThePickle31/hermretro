import { callStudioOnly } from '#app/backend.js'
import { RPC_BUILD } from '#app/rpc.js'

export async function buildRpc(params) {
  const answer = await callStudioOnly(RPC_BUILD, params)

  if (answer && answer.ok === false) {
    throw Object.assign(new Error(answer.error || 'The backend refused.'), { code: answer.code })
  }

  return answer
}
