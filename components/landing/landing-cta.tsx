import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button"

export function LandingCta() {
  return (
    <section id="ledger" className="scroll-mt-20">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
          <h2 className="max-w-2xl text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Bring verifiable trust to your emergency ward
          </h2>
          <p className="max-w-xl text-pretty text-base leading-relaxed text-primary-foreground/80">
            Start triaging patients on the Stellar testnet today. No central
            database, no tampering — just transparent, real-time emergency care.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <Link
              href="/triage"
              className={cn(
                buttonVariants({ variant: "secondary" }),
                "h-11 px-6 text-sm",
              )}
            >
              Launch the app
              <ArrowRight data-icon="inline-end" />
            </Link>
            <Link
              href="/analytics"
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "h-11 border border-primary-foreground/30 px-6 text-sm text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground",
              )}
            >
              View the public ledger
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
