import Link from "next/link"
import {
  Activity,
  ArrowRight,
  BedDouble,
  HeartPulse,
  ShieldCheck,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export function LandingHero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-10 px-4 py-16 text-center sm:px-6 sm:py-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
          <span className="flex size-2 rounded-full bg-stable" aria-hidden />
          Anchored on the Stellar Soroban ledger
        </span>

        <div className="flex max-w-3xl flex-col gap-5">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Decentralized ER triage that every stakeholder can trust
          </h1>
          <p className="mx-auto max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Disciplr Healthcare Vault gives emergency nurses rapid patient
            intake, gives administrators a live resource monitor, and gives
            ministry oversight an immutable, tamper-proof audit trail — all on
            one secure platform.
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/triage"
            className={cn(buttonVariants(), "h-11 px-6 text-sm")}
          >
            Launch Triage Desk
            <ArrowRight data-icon="inline-end" />
          </Link>
          <a
            href="#workflow"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-11 px-6 text-sm",
            )}
          >
            See how it works
          </a>
        </div>

        <dl className="grid w-full max-w-3xl grid-cols-2 gap-4 pt-6 sm:grid-cols-4">
          {[
            { icon: HeartPulse, value: "< 30s", label: "Avg. triage commit" },
            { icon: ShieldCheck, value: "100%", label: "Immutable records" },
            { icon: BedDouble, value: "Live", label: "Asset tracking" },
            { icon: Activity, value: "24/7", label: "Ledger uptime" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1.5 rounded-xl border border-border bg-card p-4"
            >
              <stat.icon className="size-5 text-primary" aria-hidden />
              <dd className="text-xl font-semibold tracking-tight text-foreground">
                {stat.value}
              </dd>
              <dt className="text-xs text-muted-foreground">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
