"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  ScrollText,
  ShieldPlus,
  Stethoscope,
  type LucideIcon,
} from "lucide-react"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"
import { WalletStatus } from "@/components/wallet-status"

interface NavItem {
  href: string
  label: string
  shortLabel: string
  description: string
  icon: LucideIcon
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/triage",
    label: "Triage Desk",
    shortLabel: "Triage",
    description: "Rapid patient intake",
    icon: Stethoscope,
  },
  {
    href: "/resources",
    label: "ER Monitor",
    shortLabel: "Monitor",
    description: "Live queue & assets",
    icon: LayoutDashboard,
  },
  {
    href: "/analytics",
    label: "Transparency",
    shortLabel: "Audit",
    description: "Immutable ledger",
    icon: ScrollText,
  },
]

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
              <ShieldPlus className="size-5" aria-hidden />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-tight text-foreground">
                Disciplr Healthcare Vault
              </span>
              <span className="text-xs text-muted-foreground">
                Soroban triage &amp; asset ledger
              </span>
            </span>
          </Link>
          <WalletStatus />
        </div>

        {/* Desktop tab navigation */}
        <nav
          aria-label="Primary"
          className="mx-auto hidden w-full max-w-7xl px-4 sm:px-6 md:block"
        >
          <ul className="flex items-stretch gap-1 pb-px">
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href
              const Icon = item.icon
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group flex items-center gap-2.5 border-b-2 px-3 py-2.5 text-sm transition-colors",
                      active
                        ? "border-primary text-primary"
                        : "border-transparent text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-8 items-center justify-center rounded-md transition-colors",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground group-hover:bg-secondary",
                      )}
                    >
                      <Icon className="size-4" aria-hidden />
                    </span>
                    <span className="flex flex-col text-left leading-tight">
                      <span className="font-medium">{item.label}</span>
                      <span className="text-xs text-muted-foreground">
                        {item.description}
                      </span>
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 pb-24 sm:px-6 sm:py-8 md:pb-8">
        {children}
      </main>

      {/* Mobile bottom navigation */}
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur md:hidden"
      >
        <ul className="mx-auto flex w-full max-w-7xl items-stretch">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href
            const Icon = item.icon
            return (
              <li key={item.href} className="flex-1">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex flex-col items-center gap-1 py-2.5 text-xs font-medium transition-colors",
                    active ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 items-center justify-center rounded-lg transition-colors",
                      active
                        ? "bg-primary text-primary-foreground"
                        : "bg-transparent",
                    )}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>
                  {item.shortLabel}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <footer className="hidden border-t border-border py-4 md:block">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <span>
            Disciplr Healthcare Vault — decentralized ER triage on Stellar
            Soroban.
          </span>
          <span className="font-mono">Network: Stellar Testnet</span>
        </div>
      </footer>
    </div>
  )
}
