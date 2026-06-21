import {
  Activity,
  BedDouble,
  HeartPulse,
  MonitorDot,
  Wind,
  type LucideIcon,
} from "lucide-react"

import type { AssetKind, LedgerEventType, TriageLevel } from "@/lib/types"

interface TriageStyle {
  label: TriageLevel
  /** Solid badge / pill background + foreground */
  badge: string
  /** Subtle background tint for rows and cards */
  surface: string
  /** Left accent border color */
  accent: string
  /** Solid dot color */
  dot: string
}

export const TRIAGE_STYLES: Record<TriageLevel, TriageStyle> = {
  Critical: {
    label: "Critical",
    badge: "bg-critical text-critical-foreground",
    surface: "bg-critical-muted/60",
    accent: "border-l-critical",
    dot: "bg-critical",
  },
  Urgent: {
    label: "Urgent",
    badge: "bg-urgent text-urgent-foreground",
    surface: "bg-urgent-muted/60",
    accent: "border-l-urgent",
    dot: "bg-urgent",
  },
  Stable: {
    label: "Stable",
    badge: "bg-stable text-stable-foreground",
    surface: "bg-stable-muted/50",
    accent: "border-l-stable",
    dot: "bg-stable",
  },
}

export const ASSET_ICONS: Record<AssetKind, LucideIcon> = {
  oxygen: Wind,
  "icu-bed": BedDouble,
  ventilator: HeartPulse,
  monitor: MonitorDot,
}

interface LedgerStyle {
  icon: LucideIcon
  dot: string
  ring: string
  label: string
}

export const LEDGER_STYLES: Record<LedgerEventType, LedgerStyle> = {
  TriageLogged: {
    icon: HeartPulse,
    dot: "bg-primary",
    ring: "ring-primary/20",
    label: "Triage Logged",
  },
  ResourceAllocated: {
    icon: Activity,
    dot: "bg-teal",
    ring: "ring-teal/20",
    label: "Resource Allocated",
  },
  ResourceReleased: {
    icon: Wind,
    dot: "bg-stable",
    ring: "ring-stable/20",
    label: "Resource Released",
  },
}
