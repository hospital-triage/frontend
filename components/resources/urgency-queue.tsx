"use client"

import { useMemo } from "react"
import {
  AlertTriangle,
  BedDouble,
  CheckCircle2,
  ChevronDown,
  Clock,
  Unlink,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { TimeAgo } from "@/components/time-ago"
import { ASSET_ICONS, TRIAGE_STYLES } from "@/lib/triage-ui"
import { TRIAGE_PRIORITY } from "@/lib/types"
import { useVault } from "@/lib/vault-context"
import { cn } from "@/lib/utils"

export function UrgencyQueue() {
  const { patients, assets, allocateAsset, releaseAsset } = useVault()

  const sorted = useMemo(
    () =>
      [...patients].sort(
        (a, b) =>
          TRIAGE_PRIORITY[a.triageLevel] - TRIAGE_PRIORITY[b.triageLevel] ||
          a.triagedAt - b.triagedAt,
      ),
    [patients],
  )

  const availableAssets = useMemo(
    () => assets.filter((a) => a.occupied < a.total),
    [assets],
  )

  return (
    <Card>
      <CardHeader className="gap-1 pb-3">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="size-5 text-urgent" aria-hidden />
            <CardTitle>Urgency Queue</CardTitle>
          </div>
          {/* Legend */}
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {(["Critical", "Urgent", "Stable"] as const).map((level) => (
              <span key={level} className="flex items-center gap-1.5">
                <span
                  className={cn("size-2 rounded-full", TRIAGE_STYLES[level].dot)}
                  aria-hidden
                />
                {level}
              </span>
            ))}
          </div>
        </div>
        <CardDescription>
          Patients auto-sorted by triage level — Critical first, then Urgent, then
          Stable. Allocate a resource to lock it to a patient.
        </CardDescription>
      </CardHeader>

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-28 pl-4">Level</TableHead>
                <TableHead>Alias / ID</TableHead>
                <TableHead className="hidden md:table-cell">BP</TableHead>
                <TableHead className="hidden sm:table-cell">HR</TableHead>
                <TableHead className="hidden sm:table-cell">SpO2</TableHead>
                <TableHead className="hidden lg:table-cell">Triaged</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="pr-4 text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sorted.map((patient) => {
                const style = TRIAGE_STYLES[patient.triageLevel]
                const allocatedAsset = assets.find(
                  (a) => a.id === patient.allocatedAssetId,
                )
                const AssetIcon = allocatedAsset
                  ? ASSET_ICONS[allocatedAsset.kind]
                  : BedDouble

                return (
                  <TableRow
                    key={patient.id}
                    className={cn(
                      "border-l-4 transition-colors",
                      style.accent.replace("border-l-", "border-l-"),
                    )}
                  >
                    {/* Triage level badge */}
                    <TableCell className="pl-4">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold",
                          style.badge,
                        )}
                      >
                        <span
                          className="size-1.5 rounded-full bg-current opacity-70"
                          aria-hidden
                        />
                        {patient.triageLevel}
                      </span>
                    </TableCell>

                    {/* Alias */}
                    <TableCell className="font-mono font-semibold text-foreground">
                      {patient.alias}
                    </TableCell>

                    {/* Vitals */}
                    <TableCell className="hidden md:table-cell text-sm tabular-nums text-muted-foreground">
                      {patient.vitals.bloodPressure}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-sm tabular-nums text-muted-foreground">
                      {patient.vitals.heartRate}
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-sm tabular-nums text-muted-foreground">
                      <span
                        className={cn(
                          "font-semibold",
                          patient.vitals.spo2 < 90
                            ? "text-critical"
                            : patient.vitals.spo2 < 95
                              ? "text-urgent"
                              : "text-stable",
                        )}
                      >
                        {patient.vitals.spo2}%
                      </span>
                    </TableCell>

                    {/* Time ago */}
                    <TableCell className="hidden lg:table-cell text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="size-3" aria-hidden />
                        <TimeAgo timestamp={patient.triagedAt} />
                      </span>
                    </TableCell>

                    {/* Allocation status */}
                    <TableCell>
                      {patient.allocatedAssetId ? (
                        <span className="flex items-center gap-1.5 text-xs font-medium text-stable">
                          <AssetIcon className="size-3.5" aria-hidden />
                          <span className="hidden sm:inline">
                            {allocatedAsset?.name ?? "Allocated"}
                          </span>
                          <span className="sm:hidden">Alloc.</span>
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <span className="size-1.5 rounded-full bg-muted-foreground/40" aria-hidden />
                          Waiting
                        </span>
                      )}
                    </TableCell>

                    {/* Action dropdown */}
                    <TableCell className="pr-4 text-right">
                      {patient.allocatedAssetId ? (
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-7 text-xs"
                          onClick={() => releaseAsset(patient.id)}
                          aria-label={`Release resource from ${patient.alias}`}
                        >
                          <Unlink data-icon="inline-start" />
                          Release
                        </Button>
                      ) : (
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            render={
                              <Button
                                variant="default"
                                size="sm"
                                className="h-7 text-xs"
                                disabled={availableAssets.length === 0}
                                aria-label={`Allocate resource to ${patient.alias}`}
                              >
                                <BedDouble data-icon="inline-start" />
                                Allocate
                                <ChevronDown data-icon="inline-end" />
                              </Button>
                            }
                          />
                          <DropdownMenuContent align="end">
                            <DropdownMenuGroup>
                              <DropdownMenuLabel>
                                Choose a resource
                              </DropdownMenuLabel>
                            </DropdownMenuGroup>
                            <DropdownMenuSeparator />
                            <DropdownMenuGroup>
                              {availableAssets.map((asset) => {
                                const Icon = ASSET_ICONS[asset.kind]
                                const available = asset.total - asset.occupied
                                return (
                                  <DropdownMenuItem
                                    key={asset.id}
                                    onClick={() =>
                                      allocateAsset(patient.id, asset.id)
                                    }
                                  >
                                    <Icon aria-hidden />
                                    <span className="flex-1">{asset.name}</span>
                                    <span className="ml-2 text-xs text-muted-foreground">
                                      {available} avail.
                                    </span>
                                  </DropdownMenuItem>
                                )
                              })}
                            </DropdownMenuGroup>
                            {availableAssets.length === 0 && (
                              <div className="px-2 py-3 text-center text-xs text-muted-foreground">
                                No available resources
                              </div>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })}

              {sorted.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} className="py-12 text-center">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="size-8 text-stable" aria-hidden />
                      <p className="text-sm">
                        No patients in the queue. Use the Triage Desk to admit
                        patients.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
