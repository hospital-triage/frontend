import type { Metadata } from "next"

import { LedgerTimeline } from "@/components/analytics/ledger-timeline"
import { MetricsSummary } from "@/components/analytics/metrics-summary"

export const metadata: Metadata = {
  title: "Transparency Auditor — Disciplr Healthcare Vault",
  description:
    "Immutable on-chain audit log and metrics dashboard for ministry and hospital administration.",
}

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">
          Ministry &amp; Administration Transparency Auditor
        </h1>
        <p className="mt-1 text-sm text-muted-foreground text-pretty">
          Immutable event log anchored to the Stellar Soroban blockchain,
          alongside real-time KPIs for hospital administration and ministry
          oversight.
        </p>
      </div>

      {/* KPI metric cards */}
      <MetricsSummary />

      {/* Blockchain event timeline */}
      <LedgerTimeline />
    </div>
  )
}
