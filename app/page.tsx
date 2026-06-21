import type { Metadata } from "next"

import { MarketingHeader } from "@/components/landing/marketing-header"
import { LandingHero } from "@/components/landing/landing-hero"
import { LandingFeatures } from "@/components/landing/landing-features"
import { LandingWorkflow } from "@/components/landing/landing-workflow"
import { LandingAudiences } from "@/components/landing/landing-audiences"
import { LandingCta } from "@/components/landing/landing-cta"
import { MarketingFooter } from "@/components/landing/marketing-footer"

export const metadata: Metadata = {
  title: "Disciplr Healthcare Vault — Decentralized ER Triage on Stellar Soroban",
  description:
    "Decentralized emergency-room triage and medical asset tracking for nurses, hospital administrators, and ministry oversight, anchored on the Stellar Soroban ledger.",
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <MarketingHeader />
      <main className="flex-1">
        <LandingHero />
        <LandingFeatures />
        <LandingWorkflow />
        <LandingAudiences />
        <LandingCta />
      </main>
      <MarketingFooter />
    </div>
  )
}
