"use client"

import {
  Activity,
  Check,
  ChevronRight,
  Key,
  Shield,
  Wallet,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { shortenAddress } from "@/lib/format"
import { useVault } from "@/lib/vault-context"

export function WalletCard() {
  const { walletConnected, connectWallet, clinician } = useVault()

  return (
    <Card className="overflow-hidden">
      <div
        className="h-1.5 w-full bg-primary"
        aria-hidden
      />
      <CardHeader className="gap-1 pb-3">
        <div className="flex items-center gap-2">
          <Shield className="size-5 text-primary" aria-hidden />
          <CardTitle className="text-base">Clinician Wallet</CardTitle>
        </div>
        <CardDescription>
          Freighter wallet required to sign and commit triage events to the
          Soroban smart contract.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        {/* Clinician info */}
        <div className="rounded-lg bg-secondary/60 p-3">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
            Signed in as
          </p>
          <p className="text-sm font-semibold text-foreground">{clinician.name}</p>
          <p className="text-xs text-muted-foreground">{clinician.role}</p>
        </div>

        <Separator />

        {/* Wallet address */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
              <Key className="size-3" aria-hidden />
              Stellar Public Key (G-address)
            </p>
            {walletConnected && (
              <span className="flex items-center gap-1 text-[0.7rem] font-medium text-stable">
                <span className="size-1.5 rounded-full bg-stable" aria-hidden />
                Live on Testnet
              </span>
            )}
          </div>
          <p className="font-mono text-xs break-all rounded-md border border-border bg-background px-3 py-2 text-foreground">
            {walletConnected
              ? clinician.address
              : `${clinician.address.slice(0, 6)}${"•".repeat(48)}${clinician.address.slice(-5)}`}
          </p>
          {!walletConnected && (
            <p className="mt-1 text-xs text-muted-foreground">
              Connect your wallet to reveal the full address.
            </p>
          )}
        </div>

        {/* Network stats */}
        {walletConnected && (
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-md bg-secondary/50 px-3 py-2">
              <p className="text-xs text-muted-foreground">Network</p>
              <p className="text-sm font-semibold">Stellar Testnet</p>
            </div>
            <div className="rounded-md bg-secondary/50 px-3 py-2">
              <p className="text-xs text-muted-foreground">Contract</p>
              <p className="font-mono text-xs font-semibold">
                {shortenAddress("CAQP4KPQGKIHYJGXNUIYOMHARUARCA7DJT5FO2FFOOKY3B2WSQHG4W37", 6, 4)}
              </p>
            </div>
          </div>
        )}

        {/* CTA */}
        {walletConnected ? (
          <div className="flex items-center gap-2 rounded-lg border border-stable/30 bg-stable-muted/50 p-3">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-stable text-stable-foreground">
              <Check className="size-4" aria-hidden />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">
                Wallet authorized
              </p>
              <p className="text-xs text-muted-foreground">
                Ready to sign and commit triage events.
              </p>
            </div>
          </div>
        ) : (
          <Button className="w-full" onClick={connectWallet}>
            <Wallet data-icon="inline-start" />
            Connect Freighter Wallet
            <ChevronRight data-icon="inline-end" />
          </Button>
        )}

        {/* Soroban event types */}
        <div>
          <p className="mb-2 text-xs font-medium text-muted-foreground uppercase tracking-wide">
            Contract Events Emitted
          </p>
          <ul className="flex flex-col gap-1.5" role="list">
            {(
              [
                { label: "TriageLogged", color: "bg-primary" },
                { label: "ResourceAllocated", color: "bg-teal" },
                { label: "ResourceReleased", color: "bg-stable" },
              ] as const
            ).map(({ label, color }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >
                <Activity className={`size-3 ${color === "bg-primary" ? "text-primary" : color === "bg-teal" ? "text-teal" : "text-stable"}`} aria-hidden />
                <span className="font-mono">{label}</span>
                <ChevronRight className="ml-auto size-3 opacity-40" aria-hidden />
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
