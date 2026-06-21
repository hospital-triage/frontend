const STEPS = [
  {
    step: "01",
    title: "Triage at the bedside",
    body: "A nurse connects their Freighter wallet, records the patient's vitals, and assigns a triage level. The record is committed to the Soroban smart contract.",
  },
  {
    step: "02",
    title: "Allocate live resources",
    body: "The ER monitor auto-sorts patients by urgency. Administrators lock oxygen, beds, or ventilators to patients, updating inventory in real time.",
  },
  {
    step: "03",
    title: "Audit with confidence",
    body: "Every action emits an on-chain event. Hospital administration and ministry oversight review an immutable timeline and live KPIs.",
  },
]

export function LandingWorkflow() {
  return (
    <section id="workflow" className="border-b border-border scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto flex max-w-2xl flex-col gap-3 text-center">
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            How it works
          </span>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            From bedside to blockchain in three steps
          </h2>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((item) => (
            <li
              key={item.step}
              className="relative flex flex-col gap-3 rounded-xl border border-border bg-card p-6"
            >
              <span className="font-mono text-3xl font-bold text-primary/30">
                {item.step}
              </span>
              <h3 className="text-lg font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
