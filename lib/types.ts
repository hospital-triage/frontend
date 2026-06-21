export type TriageLevel = "Critical" | "Urgent" | "Stable"

export type PatientStatus = "Waiting" | "Allocated"

export interface Vitals {
  /** Blood pressure, e.g. "120/80" */
  bloodPressure: string
  /** Heart rate in beats per minute */
  heartRate: number
  /** Peripheral oxygen saturation as a percentage */
  spo2: number
}

export interface Patient {
  id: string
  /** Human-readable on-chain symbol / alias, e.g. "PT-4821" */
  alias: string
  vitals: Vitals
  triageLevel: TriageLevel
  status: PatientStatus
  /** Asset id currently locked to this patient, if any */
  allocatedAssetId: string | null
  /** Epoch ms when the patient was triaged */
  triagedAt: number
  /** Epoch ms when a resource was allocated, if any */
  allocatedAt: number | null
  /** Clinician wallet that committed the triage */
  triagedBy: string
}

export type AssetKind = "oxygen" | "icu-bed" | "ventilator" | "monitor"

export interface Asset {
  id: string
  name: string
  kind: AssetKind
  unit: string
  total: number
  /** Number of units currently locked to patients */
  occupied: number
}

export type LedgerEventType =
  | "TriageLogged"
  | "ResourceAllocated"
  | "ResourceReleased"

export interface LedgerEvent {
  id: string
  type: LedgerEventType
  /** Epoch ms the event was emitted by the Soroban contract */
  timestamp: number
  /** Mock Stellar transaction hash */
  txHash: string
  /** Ledger sequence number on the Stellar network */
  ledgerSeq: number
  /** Human readable description of the emitted event */
  detail: string
  /** Clinician / contract actor address */
  actor: string
}

export interface Clinician {
  name: string
  role: string
  /** Stellar (Freighter) public key */
  address: string
}

export const TRIAGE_LEVELS: TriageLevel[] = ["Critical", "Urgent", "Stable"]

/** Lower number = higher priority. Drives auto-sort of the urgency queue. */
export const TRIAGE_PRIORITY: Record<TriageLevel, number> = {
  Critical: 0,
  Urgent: 1,
  Stable: 2,
}
