"use client"

import { Activity, AlertTriangle, Clock, TrendingUp, Users } from "lucide-react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Progress,
  ProgressIndicator,
  ProgressTrack,
} from "@/components/ui/progress"
import { formatDuration } from "@/lib/format"
import { useVault } from "@/lib/vault-context"
import { cn } from "@/lib/utils"

export function MetricsSummary() {
  const { metrics } = useVault()

  const utilizationPct = Math.round(metrics.utilizationRate)
  const utilizationCritical = utilizationPct >= 90
  const utilizationWarning = utilizationPct >= 70 && utilizationPct < 90

  const cards = [
    {
      id: "triaged",
      label: "Total Patients Triaged",
      value: metrics.totalTriaged,
      icon: Users,
      suffix: "patients",
      description: "Admitted to queue this session",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      id: "critical",
      label: "Critical Awaiting Resource",
      value: metrics.waitingCritical,
      icon: AlertTriangle,
      suffix: "unallocated",
      description: "Critical patients without a locked resource",
      color: metrics.waitingCritical > 0 ? "text-critical" : "text-stable",
      bgColor:
        metrics.waitingCritical > 0 ? "bg-critical-muted" : "bg-stable-muted",
    },
    {
      id: "avg",
      label: "Avg. Triage-to-Allocation",
      value:
        metrics.avgTriageToAllocation > 0
          ? formatDuration(metrics.avgTriageToAllocation)
          : "—",
      icon: Clock,
      suffix: null,
      description: "Mean time from triage commit to resource lock",
      color: "text-teal",
      bgColor: "bg-accent",
    },
    {
      id: "avail",
      label: "Available Units",
      value: metrics.availableUnits,
      icon: Activity,
      suffix: `of ${metrics.totalUnits}`,
      description: `${utilizationPct}% asset utilization across all categories`,
      color: utilizationCritical
        ? "text-critical"
        : utilizationWarning
          ? "text-urgent"
          : "text-stable",
      bgColor: utilizationCritical
        ? "bg-critical-muted"
        : utilizationWarning
          ? "bg-urgent-muted"
          : "bg-stable-muted",
    },
  ] as const

  return (
    <section aria-labelledby="metrics-heading">
      <div className="mb-4 flex items-center gap-2">
        <TrendingUp className="size-5 text-primary" aria-hidden />
        <h2
          id="metrics-heading"
          className="text-lg font-semibold text-foreground"
        >
          Metrics Summary
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <Card key={card.id} className="overflow-hidden">
              <CardHeader className="pb-2 pt-4">
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      "flex size-9 items-center justify-center rounded-lg",
                      card.bgColor,
                    )}
                  >
                    <Icon className={cn("size-4", card.color)} aria-hidden />
                  </div>
                  {card.id === "avail" && (
                    <span
                      className={cn(
                        "text-xs font-semibold",
                        utilizationCritical
                          ? "text-critical"
                          : utilizationWarning
                            ? "text-urgent"
                            : "text-stable",
                      )}
                    >
                      {utilizationPct}% used
                    </span>
                  )}
                </div>
                <CardTitle className="text-xs font-medium text-muted-foreground mt-2 uppercase tracking-wide">
                  {card.label}
                </CardTitle>
              </CardHeader>

              <CardContent className="pb-4 flex flex-col gap-2">
                <p className={cn("text-3xl font-bold tabular-nums leading-none", card.color)}>
                  {card.value}
                  {card.suffix && (
                    <span className="ml-1.5 text-sm font-normal text-muted-foreground">
                      {card.suffix}
                    </span>
                  )}
                </p>
                <p className="text-xs text-muted-foreground">{card.description}</p>

                {/* Utilization bar for asset card */}
                {card.id === "avail" && (
                  <Progress
                    value={utilizationPct}
                    aria-label={`Asset utilization: ${utilizationPct}%`}
                  >
                    <ProgressTrack className="h-1.5">
                      <ProgressIndicator
                        className={cn(
                          utilizationCritical
                            ? "bg-critical"
                            : utilizationWarning
                              ? "bg-urgent"
                              : "bg-stable",
                        )}
                      />
                    </ProgressTrack>
                  </Progress>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
