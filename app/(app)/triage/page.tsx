import type { Metadata } from "next"

import { IntakeForm } from "@/components/triage/intake-form"
import { WalletCard } from "@/components/triage/wallet-card"
import { ActionFeed } from "@/components/triage/action-feed"

export const metadata: Metadata = {
  title: "Triage Desk — Disciplr Healthcare Vault",
  description:
    "Rapid patient intake and on-chain triage commitment for ER nurses.",
}

export default function TriagePage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">
          Nurse Triage Desk
        </h1>
        <p className="mt-1 text-sm text-muted-foreground text-pretty">
          Capture incoming patient vitals, assign a triage level, and authorize
          commitment to the Soroban smart contract ledger.
        </p>
      </div>

      {/* Main grid: form on the left, wallet + feed on the right */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        <IntakeForm />

        <div className="flex flex-col gap-6">
          <WalletCard />
          <ActionFeed />
        </div>
      </div>
    </div>
  )
}
