"use client"

import { Check, Wallet } from "lucide-react"

import { Button } from "@/components/ui/button"
import { shortenAddress } from "@/lib/format"
import { useVault } from "@/lib/vault-context"

export function WalletStatus() {
  const { walletConnected, connectWallet, clinician } = useVault()

  if (!walletConnected) {
    return (
      <Button size="sm" onClick={connectWallet}>
        <Wallet data-icon="inline-start" />
        Connect Freighter
      </Button>
    )
  }

  return (
    <div className="flex items-center gap-2 rounded-lg border border-stable/30 bg-stable-muted/50 py-1 pr-2.5 pl-2">
      <span className="flex size-5 items-center justify-center rounded-full bg-stable text-stable-foreground">
        <Check className="size-3" aria-hidden />
      </span>
      <div className="flex flex-col leading-tight">
        <span className="text-[0.7rem] font-medium text-stable">Connected</span>
        <span className="font-mono text-xs text-foreground">
          {shortenAddress(clinician.address)}
        </span>
      </div>
    </div>
  )
}
