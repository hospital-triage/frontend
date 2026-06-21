/** Shorten a Stellar public key for compact display, e.g. GDQP…G4W37 */
export function shortenAddress(address: string, lead = 4, tail = 5): string {
  if (address.length <= lead + tail) return address
  return `${address.slice(0, lead)}…${address.slice(-tail)}`
}

/** Relative "time ago" label from an epoch-ms timestamp. */
export function timeAgo(timestamp: number, from: number = Date.now()): string {
  const seconds = Math.max(0, Math.round((from - timestamp) / 1000))
  if (seconds < 60) return `${seconds}s ago`
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.round(hours / 24)
  return `${days}d ago`
}

/** Format a duration given in ms into a compact "Xm Ys" / "Xh Ym" label. */
export function formatDuration(ms: number): string {
  const totalSeconds = Math.max(0, Math.round(ms / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  if (minutes < 60) {
    const seconds = totalSeconds % 60
    return seconds ? `${minutes}m ${seconds}s` : `${minutes}m`
  }
  const hours = Math.floor(minutes / 60)
  return `${hours}h ${minutes % 60}m`
}

/** Generate a deterministic-looking mock Stellar transaction hash. */
export function mockTxHash(): string {
  const chars = "abcdef0123456789"
  let hash = ""
  for (let i = 0; i < 14; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)]
  }
  return hash
}
