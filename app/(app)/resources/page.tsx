import type { Metadata } from "next"

import { AssetGrid } from "@/components/resources/asset-grid"
import { UrgencyQueue } from "@/components/resources/urgency-queue"

export const metadata: Metadata = {
  title: "ER Monitor — Disciplr Healthcare Vault",
  description:
    "Live emergency room urgency queue and critical asset inventory tracking.",
}

export default function ResourcesPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">
          Live ER Monitor &amp; Asset Grid
        </h1>
        <p className="mt-1 text-sm text-muted-foreground text-pretty">
          Real-time urgency queue with auto-sort by triage level, and live
          inventory tracking for critical ward assets. Allocate resources
          directly from the queue.
        </p>
      </div>

      {/* Asset cards */}
      <AssetGrid />

      {/* Urgency queue table */}
      <UrgencyQueue />
    </div>
  )
}
