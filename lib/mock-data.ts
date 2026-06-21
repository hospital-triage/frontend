import type { Asset, Clinician, LedgerEvent, Patient } from "@/lib/types"

const MINUTE = 60_000

export const CURRENT_CLINICIAN: Clinician = {
  name: "Nurse A. Okafor",
  role: "Registered Nurse — Emergency",
  address: "GDQP2KPQGKIHYJGXNUIYOMHARUARCA7DJT5FO2FFOOKY3B2WSQHG4W37",
}

export const INITIAL_ASSETS: Asset[] = [
  {
    id: "ast-o2",
    name: "Oxygen Cylinders",
    kind: "oxygen",
    unit: "cylinders",
    total: 24,
    occupied: 17,
  },
  {
    id: "ast-icu",
    name: "ICU Beds",
    kind: "icu-bed",
    unit: "beds",
    total: 12,
    occupied: 9,
  },
  {
    id: "ast-vent",
    name: "Ventilators",
    kind: "ventilator",
    unit: "units",
    total: 8,
    occupied: 6,
  },
  {
    id: "ast-mon",
    name: "Vital Monitors",
    kind: "monitor",
    unit: "monitors",
    total: 16,
    occupied: 7,
  },
]

const now = Date.now()

export const INITIAL_PATIENTS: Patient[] = [
  {
    id: "pat-4821",
    alias: "PT-4821",
    vitals: { bloodPressure: "82/54", heartRate: 134, spo2: 86 },
    triageLevel: "Critical",
    status: "Allocated",
    allocatedAssetId: "ast-vent",
    triagedAt: now - 42 * MINUTE,
    allocatedAt: now - 38 * MINUTE,
    triagedBy: CURRENT_CLINICIAN.address,
  },
  {
    id: "pat-4822",
    alias: "PT-4822",
    vitals: { bloodPressure: "148/96", heartRate: 112, spo2: 91 },
    triageLevel: "Urgent",
    status: "Waiting",
    allocatedAssetId: null,
    triagedAt: now - 24 * MINUTE,
    allocatedAt: null,
    triagedBy: CURRENT_CLINICIAN.address,
  },
  {
    id: "pat-4823",
    alias: "PT-4823",
    vitals: { bloodPressure: "118/76", heartRate: 88, spo2: 97 },
    triageLevel: "Stable",
    status: "Waiting",
    allocatedAssetId: null,
    triagedAt: now - 16 * MINUTE,
    allocatedAt: null,
    triagedBy: CURRENT_CLINICIAN.address,
  },
  {
    id: "pat-4824",
    alias: "PT-4824",
    vitals: { bloodPressure: "76/48", heartRate: 142, spo2: 81 },
    triageLevel: "Critical",
    status: "Waiting",
    allocatedAssetId: null,
    triagedAt: now - 7 * MINUTE,
    allocatedAt: null,
    triagedBy: CURRENT_CLINICIAN.address,
  },
  {
    id: "pat-4825",
    alias: "PT-4825",
    vitals: { bloodPressure: "132/85", heartRate: 99, spo2: 94 },
    triageLevel: "Urgent",
    status: "Allocated",
    allocatedAssetId: "ast-icu",
    triagedAt: now - 31 * MINUTE,
    allocatedAt: now - 22 * MINUTE,
    triagedBy: CURRENT_CLINICIAN.address,
  },
]

export const INITIAL_LEDGER: LedgerEvent[] = [
  {
    id: "evt-1",
    type: "TriageLogged",
    timestamp: now - 42 * MINUTE,
    txHash: "a1f9c0d4e7b238",
    ledgerSeq: 51_840_221,
    detail: "PT-4821 logged as Critical — SpO2 86%, HR 134",
    actor: CURRENT_CLINICIAN.address,
  },
  {
    id: "evt-2",
    type: "ResourceAllocated",
    timestamp: now - 38 * MINUTE,
    txHash: "b7d2e10a93cf45",
    ledgerSeq: 51_840_244,
    detail: "Ventilator locked to PT-4821",
    actor: CURRENT_CLINICIAN.address,
  },
  {
    id: "evt-3",
    type: "TriageLogged",
    timestamp: now - 31 * MINUTE,
    txHash: "c4a8810ef27b69",
    ledgerSeq: 51_840_390,
    detail: "PT-4825 logged as Urgent — SpO2 94%, HR 99",
    actor: CURRENT_CLINICIAN.address,
  },
  {
    id: "evt-4",
    type: "ResourceAllocated",
    timestamp: now - 22 * MINUTE,
    txHash: "d9f0a31c6e8b27",
    ledgerSeq: 51_840_512,
    detail: "ICU Bed locked to PT-4825",
    actor: CURRENT_CLINICIAN.address,
  },
  {
    id: "evt-5",
    type: "ResourceReleased",
    timestamp: now - 18 * MINUTE,
    txHash: "e2c7b40d1a9f83",
    ledgerSeq: 51_840_601,
    detail: "Oxygen Cylinder released from PT-4810 (discharged)",
    actor: CURRENT_CLINICIAN.address,
  },
  {
    id: "evt-6",
    type: "TriageLogged",
    timestamp: now - 16 * MINUTE,
    txHash: "f5e1c93a0b7d24",
    ledgerSeq: 51_840_733,
    detail: "PT-4823 logged as Stable — SpO2 97%, HR 88",
    actor: CURRENT_CLINICIAN.address,
  },
]
