// What the backend's page_art answers: the pictures in art/, as data URLs by file name.
import { readdirSync, readFileSync } from 'node:fs'

const ART = new URL('../../art/', import.meta.url)

export const artFile = name => readFileSync(new URL(name, ART))

export const artUrl = name => `data:${name.endsWith('.svg') ? 'image/svg+xml' : 'image/png'};base64,${artFile(name).toString('base64')}`

export const pageArt = () => ({
  ok: true,
  cart: artUrl('cart-hermretro.png'),
  logos: Object.fromEntries(readdirSync(new URL('providers/', ART)).map(name => [name, artUrl(`providers/${name}`)]))
})
