// The page's artwork; tools/bundle/bundle.mjs turns each PNG import into a data URL. The Hermes bust is a 1-bit
// PNG drawn through a CSS mask in the theme's accent colour, so each skin recolours it. The cartridge is the
// full-colour image the Games shelf shows as a normal background.
import cart from './cart-hermretro.png'
import hermes from './hermes.png'

export const ART_DATA = { hermes, cart }
