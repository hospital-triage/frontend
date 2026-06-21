import Link from "next/link"
import { ShieldPlus } from "lucide-react"

const COLUMNS = [
  {
    title: "Product",
    links: [
      { href: "/triage", label: "Triage Desk" },
      { href: "/resources", label: "ER Monitor" },
      { href: "/analytics", label: "Transparency Auditor" },
    ],
  },
  {
    title: "Platform",
    links: [
      { href: "#features", label: "Features" },
      { href: "#workflow", label: "How it works" },
      { href: "#audiences", label: "Who it's for" },
    ],
  },
]

export function MarketingFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="flex max-w-sm flex-col gap-3">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <ShieldPlus className="size-5" aria-hidden />
              </span>
              <span className="text-sm font-semibold tracking-tight text-foreground">
                Disciplr Healthcare Vault
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Decentralized emergency-room triage and medical asset tracking,
              anchored on the Stellar Soroban ledger.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-16">
            {COLUMNS.map((column) => (
              <div key={column.title} className="flex flex-col gap-3">
                <span className="text-sm font-semibold text-foreground">
                  {column.title}
                </span>
                <ul className="flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <span>
            &copy; {new Date().getFullYear()} Disciplr Healthcare Vault. All
            rights reserved.
          </span>
          <span className="font-mono">Network: Stellar Testnet</span>
        </div>
      </div>
    </footer>
  )
}
