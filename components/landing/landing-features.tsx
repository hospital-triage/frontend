import {
  Boxes,
  ClipboardPlus,
  Lock,
  Radio,
  ScrollText,
  Wallet,
} from "lucide-react"

const FEATURES = [
  {
    icon: ClipboardPlus,
    title: "Rapid patient intake",
    body: "Capture vitals, assign a triage level, and commit the record to the Soroban contract in seconds — no paperwork, no delays.",
  },
  {
    icon: Radio,
    title: "Live urgency queue",
    body: "An auto-sorting queue surfaces the most critical patients first, updating in real time as new triages arrive.",
  },
  {
    icon: Boxes,
    title: "Critical asset tracking",
    body: "Monitor oxygen, ICU beds, ventilators, and monitors at a glance, and allocate resources directly from the queue.",
  },
  {
    icon: ScrollText,
    title: "Immutable audit ledger",
    body: "Every triage, allocation, and release is written on-chain, giving ministry oversight a tamper-proof event log.",
  },
  {
    icon: Wallet,
    title: "Wallet-backed identity",
    body: "Clinicians sign actions with a Freighter wallet, so each record is cryptographically attributable and verifiable.",
  },
  {
    icon: Lock,
    title: "Secure by design",
    body: "No central database to breach — records are anchored to the Stellar network and verifiable by any authorized party.",
  },
]

export function LandingFeatures() {
  return (
    <section id="features" className="border-b border-border scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto flex max-w-2xl flex-col gap-3 text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            Platform
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything an emergency ward needs, on one ledger
          </h2>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground">
            From the bedside to the ministry, Disciplr connects every role in
            the emergency response chain with verifiable, real-time data.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col gap-3 rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/40"
            >
              <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
                <feature.icon className="size-5" aria-hidden />
              </span>
              <h3 className="text-base font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
