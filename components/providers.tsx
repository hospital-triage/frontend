"use client"

import type { ReactNode } from "react"

import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"
import { VaultProvider } from "@/lib/vault-context"

export function Providers({ children }: { children: ReactNode }) {
  return (
    <VaultProvider>
      <TooltipProvider>
        {children}
        <Toaster position="top-right" richColors closeButton />
      </TooltipProvider>
    </VaultProvider>
  )
}
