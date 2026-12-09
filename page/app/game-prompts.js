export const gameLabel = game => `"${game.title}"${game.projectRoot ? ` (${game.projectRoot})` : ''}`

export function buildPrompt(game) {
  return `Build ${gameLabel(game)} and its playable web player, so I can play it on the Emulator page of hermretro.`
}
