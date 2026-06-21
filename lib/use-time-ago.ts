"use client"

import { useEffect, useState } from "react"
import { timeAgo } from "@/lib/format"

/**
 * Returns a reactive "N ago" string that updates every 30 s on the client.
 * On the first server render it returns an empty string to avoid hydration
 * mismatches caused by `Date.now()` differing between server and client.
 */
export function useTimeAgo(timestamp: number): string {
  const [label, setLabel] = useState<string>("")

  useEffect(() => {
    setLabel(timeAgo(timestamp))
    const id = setInterval(() => setLabel(timeAgo(timestamp)), 30_000)
    return () => clearInterval(id)
  }, [timestamp])

  return label
}
