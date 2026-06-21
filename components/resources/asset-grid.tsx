"use client"

import { Package } from "lucide-react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@/components/ui/progress"
import { ASSET_ICONS } from "@/lib/triage-ui"
import { useVault } from "@/lib/vault-context"
import { cn } from "@/lib/utils"

export function AssetGrid() {
  const { assets } = useVault()

  return (
    <section aria-labelledby="asset-grid-heading">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Package className="size-5 text-primary" aria-hidden />
          <h2
            id="asset-grid-heading"
            className="text-lg font-semibold text-foreground"
          >
            Critical Asset Inventory
          </h2>
        </div>
        <span className="text-xs text-muted-foreground">
          {assets.length} asset{assets.length !== 1 ? " categories" : " category"}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {assets.map((asset) => {
          const Icon = ASSET_ICONS[asset.kind]
          const available = asset.total - asset.occupied
          const pct = asset.total ? (asset.occupied / asset.total) * 100 : 0
          const critical = pct >= 90
          const warning = pct >= 70 && pct < 90

          return (
            <Card
              key={asset.id}
              className={cn(
                "relative overflow-hidden transition-shadow hover:shadow-md",
                critical && "ring-1 ring-critical/30",
              )}
            >
              {/* Urgency stripe */}
              <div
                className={cn(
                  "absolute left-0 top-0 h-full w-1",
                  critical ? "bg-critical" : warning ? "bg-urgent" : "bg-stable",
                )}
                aria-hidden
              />

              <CardHeader className="pl-5 pb-2 pt-4">
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={cn(
                      "flex size-10 items-center justify-center rounded-lg",
                      critical
                        ? "bg-critical-muted text-critical"
                        : warning
                          ? "bg-urgent-muted text-urgent"
                          : "bg-stable-muted text-stable",
                    )}
                  >
                    <Icon className="size-5" aria-hidden />
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-xs font-semibold",
                      critical
                        ? "bg-critical-muted text-critical"
                        : warning
                          ? "bg-urgent-muted text-urgent"
                          : "bg-stable-muted text-stable",
                    )}
                    aria-label={`${Math.round(pct)}% occupied`}
                  >
                    {Math.round(pct)}%
                  </span>
                </div>
                <CardTitle className="mt-2 text-sm font-semibold leading-tight">
                  {asset.name}
                </CardTitle>
              </CardHeader>

              <CardContent className="pl-5 pb-4 flex flex-col gap-3">
                {/* Stat grid */}
                <div className="grid grid-cols-3 gap-1 text-center">
                  <div className="rounded-md bg-secondary/60 py-1.5">
                    <p className="text-xs text-muted-foreground">Total</p>
                    <p className="text-lg font-bold tabular-nums text-foreground leading-tight">
                      {asset.total}
                    </p>
                  </div>
                  <div className="rounded-md bg-secondary/60 py-1.5">
                    <p className="text-xs text-muted-foreground">In Use</p>
                    <p
                      className={cn(
                        "text-lg font-bold tabular-nums leading-tight",
                        critical ? "text-critical" : warning ? "text-urgent" : "text-foreground",
                      )}
                    >
                      {asset.occupied}
                    </p>
                  </div>
                  <div className="rounded-md bg-secondary/60 py-1.5">
                    <p className="text-xs text-muted-foreground">Free</p>
                    <p
                      className={cn(
                        "text-lg font-bold tabular-nums leading-tight",
                        available === 0
                          ? "text-critical"
                          : available <= 2
                            ? "text-urgent"
                            : "text-stable",
                      )}
                    >
                      {available}
                    </p>
                  </div>
                </div>

                {/* Progress bar */}
                <Progress value={pct} aria-label={`${asset.name} utilization: ${Math.round(pct)}%`}>
                  <ProgressLabel className="sr-only">{asset.name} utilization</ProgressLabel>
                  <ProgressValue className="sr-only">{Math.round(pct)}%</ProgressValue>
                  <ProgressTrack className="h-2">
                    <ProgressIndicator
                      className={cn(
                        critical ? "bg-critical" : warning ? "bg-urgent" : "bg-stable",
                      )}
                    />
                  </ProgressTrack>
                </Progress>

                {/* Status line */}
                <p className="text-xs text-muted-foreground">
                  {available === 0 ? (
                    <span className="font-semibold text-critical">
                      All units occupied — none available
                    </span>
                  ) : available === 1 ? (
                    <span className="font-semibold text-urgent">
                      Only 1 {asset.unit.replace(/s$/, "")} remaining
                    </span>
                  ) : (
                    <span>
                      {available} of {asset.total}{" "}
                      {asset.unit} available
                    </span>
                  )}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
