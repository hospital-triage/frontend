"use client"

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react"

import {
  CURRENT_CLINICIAN,
  INITIAL_ASSETS,
  INITIAL_LEDGER,
  INITIAL_PATIENTS,
} from "@/lib/mock-data"
import { mockTxHash } from "@/lib/format"
import type {
  Asset,
  Clinician,
  LedgerEvent,
  Patient,
  TriageLevel,
  Vitals,
} from "@/lib/types"

export interface TriageInput {
  alias: string
  vitals: Vitals
  triageLevel: TriageLevel
}

interface VaultMetrics {
  totalUnits: number
  occupiedUnits: number
  availableUnits: number
  utilizationRate: number
  /** Average triage-to-allocation time in ms across allocated patients */
  avgTriageToAllocation: number
  waitingCritical: number
  totalTriaged: number
}

interface VaultContextValue {
  clinician: Clinician
  walletConnected: boolean
  connectWallet: () => void
  patients: Patient[]
  assets: Asset[]
  ledger: LedgerEvent[]
  metrics: VaultMetrics
  triagePatient: (input: TriageInput) => Patient
  allocateAsset: (patientId: string, assetId: string) => void
  releaseAsset: (patientId: string) => void
  nextAlias: () => string
}

const VaultContext = createContext<VaultContextValue | null>(null)

let ledgerSeqCounter = 51_840_900

function makeId(prefix: string): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`
  }
  return `${prefix}-${Math.random().toString(16).slice(2, 10)}`
}

export function VaultProvider({ children }: { children: ReactNode }) {
  const [walletConnected, setWalletConnected] = useState(false)
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS)
  const [assets, setAssets] = useState<Asset[]>(INITIAL_ASSETS)
  const [ledger, setLedger] = useState<LedgerEvent[]>(INITIAL_LEDGER)

  const emit = useCallback(
    (event: Omit<LedgerEvent, "id" | "timestamp" | "txHash" | "ledgerSeq" | "actor">) => {
      setLedger((prev) => [
        {
          ...event,
          id: makeId("evt"),
          timestamp: Date.now(),
          txHash: mockTxHash(),
          ledgerSeq: ++ledgerSeqCounter,
          actor: CURRENT_CLINICIAN.address,
        },
        ...prev,
      ])
    },
    [],
  )

  const connectWallet = useCallback(() => setWalletConnected(true), [])

  const nextAlias = useCallback(() => {
    const max = patients.reduce((acc, p) => {
      const n = Number.parseInt(p.alias.replace(/\D/g, ""), 10)
      return Number.isFinite(n) ? Math.max(acc, n) : acc
    }, 4825)
    return `PT-${max + 1}`
  }, [patients])

  const triagePatient = useCallback(
    (input: TriageInput) => {
      const patient: Patient = {
        id: makeId("pat"),
        alias: input.alias,
        vitals: input.vitals,
        triageLevel: input.triageLevel,
        status: "Waiting",
        allocatedAssetId: null,
        triagedAt: Date.now(),
        allocatedAt: null,
        triagedBy: CURRENT_CLINICIAN.address,
      }
      setPatients((prev) => [patient, ...prev])
      emit({
        type: "TriageLogged",
        detail: `${input.alias} logged as ${input.triageLevel} — SpO2 ${input.vitals.spo2}%, HR ${input.vitals.heartRate}`,
      })
      return patient
    },
    [emit],
  )

  const allocateAsset = useCallback(
    (patientId: string, assetId: string) => {
      const patient = patients.find((p) => p.id === patientId)
      const asset = assets.find((a) => a.id === assetId)
      if (!patient || patient.allocatedAssetId) return
      if (!asset || asset.occupied >= asset.total) return

      setAssets((prev) =>
        prev.map((a) =>
          a.id === assetId ? { ...a, occupied: a.occupied + 1 } : a,
        ),
      )
      setPatients((prev) =>
        prev.map((p) =>
          p.id === patientId
            ? {
                ...p,
                status: "Allocated",
                allocatedAssetId: assetId,
                allocatedAt: Date.now(),
              }
            : p,
        ),
      )
      emit({
        type: "ResourceAllocated",
        detail: `${asset.name.replace(/s$/, "")} locked to ${patient.alias}`,
      })
    },
    [patients, assets, emit],
  )

  const releaseAsset = useCallback(
    (patientId: string) => {
      const patient = patients.find((p) => p.id === patientId)
      if (!patient || !patient.allocatedAssetId) return
      const assetId = patient.allocatedAssetId
      const asset = assets.find((a) => a.id === assetId)
      const assetName = asset?.name ?? "Resource"

      setAssets((prev) =>
        prev.map((a) =>
          a.id === assetId ? { ...a, occupied: Math.max(0, a.occupied - 1) } : a,
        ),
      )
      setPatients((prev) =>
        prev.map((p) =>
          p.id === patientId
            ? { ...p, status: "Waiting", allocatedAssetId: null, allocatedAt: null }
            : p,
        ),
      )
      emit({
        type: "ResourceReleased",
        detail: `${assetName.replace(/s$/, "")} released from ${patient.alias}`,
      })
    },
    [patients, assets, emit],
  )

  const metrics = useMemo<VaultMetrics>(() => {
    const totalUnits = assets.reduce((acc, a) => acc + a.total, 0)
    const occupiedUnits = assets.reduce((acc, a) => acc + a.occupied, 0)
    const allocated = patients.filter(
      (p) => p.allocatedAt !== null && p.allocatedAt >= p.triagedAt,
    )
    const avgTriageToAllocation = allocated.length
      ? allocated.reduce((acc, p) => acc + (p.allocatedAt! - p.triagedAt), 0) /
        allocated.length
      : 0

    return {
      totalUnits,
      occupiedUnits,
      availableUnits: totalUnits - occupiedUnits,
      utilizationRate: totalUnits ? (occupiedUnits / totalUnits) * 100 : 0,
      avgTriageToAllocation,
      waitingCritical: patients.filter(
        (p) => p.triageLevel === "Critical" && p.status === "Waiting",
      ).length,
      totalTriaged: patients.length,
    }
  }, [assets, patients])

  const value = useMemo<VaultContextValue>(
    () => ({
      clinician: CURRENT_CLINICIAN,
      walletConnected,
      connectWallet,
      patients,
      assets,
      ledger,
      metrics,
      triagePatient,
      allocateAsset,
      releaseAsset,
      nextAlias,
    }),
    [
      walletConnected,
      connectWallet,
      patients,
      assets,
      ledger,
      metrics,
      triagePatient,
      allocateAsset,
      releaseAsset,
      nextAlias,
    ],
  )

  return <VaultContext.Provider value={value}>{children}</VaultContext.Provider>
}

export function useVault(): VaultContextValue {
  const ctx = useContext(VaultContext)
  if (!ctx) {
    throw new Error("useVault must be used within a VaultProvider")
  }
  return ctx
}
