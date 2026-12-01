// Helpers for plain values, used across the engine. Imports nothing, so any module can use it.

export function isObject(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function asString(value, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

export function asNumber(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

/** The longest start of `text` at most `limit` UTF-16 code units long that ends before a character it would split. */
export function utf16Prefix(text, limit) {
  const high = text.charCodeAt(limit - 1),
    low = text.charCodeAt(limit);
  return text.slice(0, high >= 0xd800 && high <= 0xdbff && low >= 0xdc00 && low <= 0xdfff ? limit - 1 : limit);
}

export function deepFreeze(value) {
  if (typeof value !== "object" || value === null || Object.isFrozen(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}

/** A read-only Map: its entries are fixed when it is made. */
export class FrozenMap {
  #entries;
  constructor(entries) {
    this.#entries = new Map(entries);
    Object.freeze(this);
  }
  get size() {
    return this.#entries.size;
  }
  get(key) {
    return this.#entries.get(key);
  }
  has(key) {
    return this.#entries.has(key);
  }
  entries() {
    return this.#entries.entries();
  }
  keys() {
    return this.#entries.keys();
  }
  values() {
    return this.#entries.values();
  }
  [Symbol.iterator]() {
    return this.#entries[Symbol.iterator]();
  }
  forEach(callback, receiver) {
    this.#entries.forEach((value, key) => callback.call(receiver, value, key, this));
  }
}
