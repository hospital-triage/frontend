"use client"

import { useMemo } from "react"
import { Clock, HeartPulse, Rss } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { TimeAgo } from "@/components/time-ago"
import { TRIAGE_STYLES } from "@/lib/triage-ui"
import { CURRENT_CLINICIAN } from "@/lib/mock-data"
import { useVault } from "@/lib/vault-context"
import { cn } from "@/lib/utils"

/** Shows the last 3 triage events logged by this machine. */
export function ActionFeed() {
  const { ledger, patients } = useVault()

  const recentTriages = useMemo(() => {
    return ledger
      .filter((e) => e.type === "TriageLogged" && e.actor === CURRENT_CLINICIAN.address)
      .slice(0, 3)
      .map((event) => {
        const patient = patients.find((p) =>
          event.detail.startsWith(p.alias),
        )
        return { event, patient }
      })
  }, [ledger, patients])

  return (
    <Card>
      <CardHeader className="gap-1 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Rss className="size-5 text-primary" aria-hidden />
            <CardTitle className="text-base">Action Feed</CardTitle>
          </div>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            Live
          </span>
        </div>
        <CardDescription>
          Last 3 triage events committed to the ledger by this workstation.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {recentTriages.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-border py-8 text-center">
            <HeartPulse className="size-8 text-muted-foreground/40" aria-hidden />
            <p className="text-sm text-muted-foreground">
              No triage events yet. Use the intake form to begin.
            </p>
          </div>
        ) : (
          <ol className="flex flex-col" role="list" aria-label="Recent triage events">
            {recentTriages.map(({ event, patient }, index) => {
              const level = patient?.triageLevel
              const style = level ? TRIAGE_STYLES[level] : null

              return (
                <li key={event.id}>
                  <div
                    className={cn(
                      "flex items-start gap-3 rounded-lg border-l-4 p-3 transition-colors",
                      style ? style.accent : "border-l-border",
                      style ? style.surface : "bg-secondary/30",
                    )}
                  >
                    {/* Triage dot + level badge */}
                    <div className="flex flex-col items-center gap-1 pt-0.5">
                      <span
                        className={cn(
                          "size-2.5 rounded-full shrink-0",
                          style ? style.dot : "bg-muted-foreground",
                        )}
                        aria-hidden
                      />
                    </div>

                    <div className="flex flex-1 flex-col gap-0.5 min-w-0">
                      <div className="flex items-baseline justify-between gap-2 flex-wrap">
                        <span className="font-mono text-sm font-semibold text-foreground">
                          {patient?.alias ?? event.detail.split(" ")[0]}
                        </span>
                        {level && (
                          <span
                            className={cn(
                              "shrink-0 rounded px-1.5 py-0.5 text-xs font-semibold",
                              style?.badge,
                            )}
                          >
                            {level}
                          </span>
                        )}
                      </div>

                      {patient && (
                        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mt-0.5">
                          <span>BP {patient.vitals.bloodPressure} mmHg</span>
                          <span>HR {patient.vitals.heartRate} bpm</span>
                          <span>SpO2 {patient.vitals.spo2}%</span>
                        </div>
                      )}

                      <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="size-3" aria-hidden />
                        <TimeAgo timestamp={event.timestamp} />
                        <span className="ml-1 font-mono text-[0.65rem] opacity-60">
                          Ledger #{event.ledgerSeq}
                        </span>
                      </div>
                    </div>
                  </div>

                  {index < recentTriages.length - 1 && (
                    <Separator className="my-1" />
                  )}
                </li>
              )
            })}
          </ol>
        )}
      </CardContent>
    </Card>
  )
}
