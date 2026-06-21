"use client"

import { useTimeAgo } from "@/lib/use-time-ago"

interface TimeAgoProps {
  timestamp: number
  className?: string
}

/** Renders a hydration-safe relative time label, e.g. "12m ago". */
export function TimeAgo({ timestamp, className }: TimeAgoProps) {
  const label = useTimeAgo(timestamp)

  return (
    // suppressHydrationWarning: dateTime/title are derived from a timestamp
    // stored in context state (Date.now() at init), so SSR and client values
    // will always differ by a few hundred ms. The visual content is set by a
    // useEffect so it never reaches the user in a stale state.
    <time
      suppressHydrationWarning
      dateTime={new Date(timestamp).toISOString()}
      title={new Date(timestamp).toLocaleString()}
      className={className}
    >
      {label || <span aria-hidden className="inline-block w-10 animate-pulse rounded bg-muted h-3" />}
    </time>
  )
}
