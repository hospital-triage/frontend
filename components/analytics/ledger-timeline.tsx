"use client"

import { BookOpen, ExternalLink, Hash, Lock } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { TimeAgo } from "@/components/time-ago"
import { shortenAddress } from "@/lib/format"
import { LEDGER_STYLES } from "@/lib/triage-ui"
import { useVault } from "@/lib/vault-context"
import { cn } from "@/lib/utils"

export function LedgerTimeline() {
  const { ledger } = useVault()

  return (
    <section aria-labelledby="ledger-heading">
      <Card>
        <CardHeader className="gap-1">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Lock className="size-5 text-primary" aria-hidden />
              <CardTitle id="ledger-heading">Immutable Event Log</CardTitle>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              {(
                [
                  { type: "TriageLogged", style: LEDGER_STYLES.TriageLogged },
                  { type: "ResourceAllocated", style: LEDGER_STYLES.ResourceAllocated },
                  { type: "ResourceReleased", style: LEDGER_STYLES.ResourceReleased },
                ] as const
              ).map(({ type, style }) => (
                <span key={type} className="flex items-center gap-1.5">
                  <span
                    className={cn("size-2 rounded-full", style.dot)}
                    aria-hidden
                  />
                  {style.label}
                </span>
              ))}
            </div>
          </div>
          <CardDescription>
            Historical events emitted by the Soroban smart contract — ordered
            newest first. Each entry is anchored to an immutable Stellar
            transaction hash and ledger sequence.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <ol
            className="relative flex flex-col gap-0"
            role="list"
            aria-label="Blockchain event timeline"
          >
            {ledger.map((event, index) => {
              const style = LEDGER_STYLES[event.type]
              const Icon = style.icon
              const isLast = index === ledger.length - 1

              return (
                <li key={event.id} className="flex gap-4">
                  {/* Timeline spine */}
                  <div className="flex flex-col items-center">
                    {/* Node */}
                    <div
                      className={cn(
                        "flex size-8 shrink-0 items-center justify-center rounded-full ring-4",
                        style.dot,
                        style.ring,
                      )}
                    >
                      <Icon className="size-3.5 text-white" aria-hidden />
                    </div>
                    {/* Connector line */}
                    {!isLast && (
                      <div className="mt-1 w-px flex-1 bg-border" aria-hidden />
                    )}
                  </div>

                  {/* Event card */}
                  <div className={cn("flex-1", isLast ? "pb-0" : "pb-5")}>
                    <div className="rounded-lg border border-border bg-card p-3 shadow-sm">
                      {/* Header row */}
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              "rounded-full px-2.5 py-0.5 text-xs font-semibold text-white",
                              style.dot,
                            )}
                          >
                            {style.label}
                          </span>
                        </div>
                        <TimeAgo
                          timestamp={event.timestamp}
                          className="text-xs text-muted-foreground"
                        />
                      </div>

                      {/* Detail */}
                      <p className="text-sm font-medium text-foreground">
                        {event.detail}
                      </p>

                      <Separator className="my-2" />

                      {/* Metadata row */}
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Hash className="size-3" aria-hidden />
                          Ledger{" "}
                          <span className="font-mono font-medium text-foreground">
                            #{event.ledgerSeq.toLocaleString()}
                          </span>
                        </span>
                        <span className="flex items-center gap-1">
                          <ExternalLink className="size-3" aria-hidden />
                          Tx{" "}
                          <span className="font-mono font-medium text-foreground">
                            {event.txHash}…
                          </span>
                        </span>
                        <span className="flex items-center gap-1">
                          <BookOpen className="size-3" aria-hidden />
                          Actor{" "}
                          <span className="font-mono font-medium text-foreground">
                            {shortenAddress(event.actor)}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}

            {ledger.length === 0 && (
              <li className="flex flex-col items-center gap-2 py-12 text-center text-muted-foreground">
                <Lock className="size-8 opacity-30" aria-hidden />
                <p className="text-sm">
                  No events emitted yet. Triage a patient to begin the ledger.
                </p>
              </li>
            )}
          </ol>
        </CardContent>
      </Card>
    </section>
  )
}
