export const later = fn => (typeof requestAnimationFrame === 'function' ? requestAnimationFrame(fn) : fn())
