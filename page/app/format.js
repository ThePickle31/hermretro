export function formatBytes(bytes, { approx = false, unit = null } = {}) {
  if (unit === 'MB') {
    bytes = bytes || 0
  }

  if (!Number.isFinite(bytes) || bytes < 0) {
    return ''
  }

  const mb = bytes / 1e6
  const text =
    unit === 'MB'
      ? `${Math.round(mb).toLocaleString()} MB`
      : unit === 'KB'
        ? `${Math.max(1, Math.round(bytes / 1024))} KB`
        : mb >= 1000
          ? `${(mb / 1000).toFixed(1)} GB`
          : mb >= 100
            ? `${Math.round(mb)} MB`
            : `${mb.toFixed(1)} MB`

  return approx ? `≈ ${text}` : text
}

