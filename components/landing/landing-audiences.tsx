import Link from "next/link"
import { ArrowRight, LayoutDashboard, ScrollText, Stethoscope } from "lucide-react"

const AUDIENCES = [
  {
    icon: Stethoscope,
    role: "Emergency nurses",
    body: "Triage patients in seconds and commit records on-chain without leaving the bedside.",
    href: "/triage",
    cta: "Open Triage Desk",
  },
  {
    icon: LayoutDashboard,
    role: "Hospital administrators",
    body: "Watch the live urgency queue and allocate critical assets where they're needed most.",
    href: "/resources",
    cta: "Open ER Monitor",
  },
  {
    icon: ScrollText,
    role: "Ministry oversight",
    body: "Verify an immutable audit trail and track KPIs across the emergency response system.",
    href: "/analytics",
    cta: "Open Transparency Auditor",
  },
]

export function LandingAudiences() {
  return (
    <section id="audiences" className="border-b border-border scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto flex max-w-2xl flex-col gap-3 text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            Built for every role
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            One platform, three purpose-built workspaces
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {AUDIENCES.map((item) => (
            <div
              key={item.role}
              className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6"
            >
              <span className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <item.icon className="size-5" aria-hidden />
              </span>
              <div className="flex flex-1 flex-col gap-2">
                <h3 className="text-lg font-semibold text-foreground">
                  {item.role}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
              <Link
                href={item.href}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
              >
                {item.cta}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
