"use client"

import { useState } from "react"
import {
  Activity,
  Gauge,
  HeartPulse,
  KeyRound,
  Loader2,
  ShieldCheck,
  Wind,
} from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { TRIAGE_STYLES } from "@/lib/triage-ui"
import { TRIAGE_LEVELS, type TriageLevel } from "@/lib/types"
import { useVault } from "@/lib/vault-context"

interface FormState {
  alias: string
  bloodPressure: string
  heartRate: string
  spo2: string
  triageLevel: TriageLevel
}

interface FormErrors {
  alias?: string
  bloodPressure?: string
  heartRate?: string
  spo2?: string
}

function buildInitialState(alias: string): FormState {
  return {
    alias,
    bloodPressure: "",
    heartRate: "",
    spo2: "",
    triageLevel: "Urgent",
  }
}

export function IntakeForm() {
  const { triagePatient, walletConnected, connectWallet, nextAlias } = useVault()
  const [form, setForm] = useState<FormState>(() =>
    buildInitialState(nextAlias()),
  )
  const [errors, setErrors] = useState<FormErrors>({})
  const [committing, setCommitting] = useState(false)

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }))
    if (key in errors) setErrors((prev) => ({ ...prev, [key]: undefined }))
  }

  function validate(): FormErrors {
    const next: FormErrors = {}
    if (!form.alias.trim()) next.alias = "Patient alias is required."
    if (!/^\d{2,3}\/\d{2,3}$/.test(form.bloodPressure.trim()))
      next.bloodPressure = "Use a systolic/diastolic format, e.g. 120/80."
    const hr = Number(form.heartRate)
    if (!form.heartRate || Number.isNaN(hr) || hr < 20 || hr > 260)
      next.heartRate = "Enter a heart rate between 20 and 260 bpm."
    const spo2 = Number(form.spo2)
    if (!form.spo2 || Number.isNaN(spo2) || spo2 < 50 || spo2 > 100)
      next.spo2 = "Enter SpO2 between 50 and 100%."
    return next
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!walletConnected) {
      toast.error("Wallet not authorized", {
        description: "Connect your Freighter wallet before committing to the ledger.",
      })
      return
    }
    const validation = validate()
    setErrors(validation)
    if (Object.values(validation).some(Boolean)) return

    setCommitting(true)
    // Simulate the Soroban transaction round-trip.
    setTimeout(() => {
      const patient = triagePatient({
        alias: form.alias.trim(),
        vitals: {
          bloodPressure: form.bloodPressure.trim(),
          heartRate: Number(form.heartRate),
          spo2: Number(form.spo2),
        },
        triageLevel: form.triageLevel,
      })
      toast.success(`${patient.alias} committed to ledger`, {
        description: `${patient.triageLevel} triage emitted as TriageLogged event.`,
      })
      setCommitting(false)
      setForm(buildInitialState(`PT-${Number(patient.alias.replace(/\D/g, "")) + 1}`))
      setErrors({})
    }, 650)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Activity className="size-5 text-primary" aria-hidden />
          <CardTitle>Rapid Patient Intake</CardTitle>
        </div>
        <CardDescription>
          Capture vitals and assign a triage level. Each submission is signed and
          emitted to the Soroban contract.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate>
          <FieldGroup>
            <Field data-invalid={!!errors.alias || undefined}>
              <FieldLabel htmlFor="alias">Patient Alias / ID (Symbol)</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <KeyRound />
                </InputGroupAddon>
                <InputGroupInput
                  id="alias"
                  value={form.alias}
                  onChange={(e) => update("alias", e.target.value)}
                  placeholder="PT-4826"
                  autoComplete="off"
                  aria-invalid={!!errors.alias || undefined}
                  className="font-mono"
                />
              </InputGroup>
              <FieldDescription>
                Anonymous on-chain symbol — never store personally identifying data.
              </FieldDescription>
              <FieldError>{errors.alias}</FieldError>
            </Field>

            <Separator />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <Field data-invalid={!!errors.bloodPressure || undefined}>
                <FieldLabel htmlFor="bp">Blood Pressure</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <Gauge />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="bp"
                    inputMode="numeric"
                    value={form.bloodPressure}
                    onChange={(e) => update("bloodPressure", e.target.value)}
                    placeholder="120/80"
                    aria-invalid={!!errors.bloodPressure || undefined}
                  />
                  <InputGroupAddon align="inline-end">
                    <span className="text-xs text-muted-foreground">mmHg</span>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError>{errors.bloodPressure}</FieldError>
              </Field>

              <Field data-invalid={!!errors.heartRate || undefined}>
                <FieldLabel htmlFor="hr">Heart Rate</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <HeartPulse />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="hr"
                    inputMode="numeric"
                    value={form.heartRate}
                    onChange={(e) => update("heartRate", e.target.value)}
                    placeholder="88"
                    aria-invalid={!!errors.heartRate || undefined}
                  />
                  <InputGroupAddon align="inline-end">
                    <span className="text-xs text-muted-foreground">bpm</span>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError>{errors.heartRate}</FieldError>
              </Field>

              <Field data-invalid={!!errors.spo2 || undefined}>
                <FieldLabel htmlFor="spo2">SpO2</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <Wind />
                  </InputGroupAddon>
                  <InputGroupInput
                    id="spo2"
                    inputMode="numeric"
                    value={form.spo2}
                    onChange={(e) => update("spo2", e.target.value)}
                    placeholder="97"
                    aria-invalid={!!errors.spo2 || undefined}
                  />
                  <InputGroupAddon align="inline-end">
                    <span className="text-xs text-muted-foreground">%</span>
                  </InputGroupAddon>
                </InputGroup>
                <FieldError>{errors.spo2}</FieldError>
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="triage-level">Triage Level</FieldLabel>
              <Select
                value={form.triageLevel}
                onValueChange={(value) =>
                  update("triageLevel", value as TriageLevel)
                }
              >
                <SelectTrigger id="triage-level" className="w-full">
                  <span className="flex items-center gap-2">
                    <span
                      className={cn(
                        "size-2.5 rounded-full",
                        TRIAGE_STYLES[form.triageLevel].dot,
                      )}
                      aria-hidden
                    />
                    <SelectValue />
                  </span>
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {TRIAGE_LEVELS.map((level) => (
                      <SelectItem key={level} value={level}>
                        <span className="flex items-center gap-2">
                          <span
                            className={cn(
                              "size-2.5 rounded-full",
                              TRIAGE_STYLES[level].dot,
                            )}
                            aria-hidden
                          />
                          {level}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <FieldDescription>
                Critical cases auto-bubble to the top of the live ER queue.
              </FieldDescription>
            </Field>

            <div className="flex flex-col gap-3 rounded-lg border border-border bg-secondary/40 p-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <ShieldCheck className="size-4 text-primary" aria-hidden />
                {walletConnected
                  ? "Wallet authorized — ready to sign."
                  : "Authorize your wallet to enable on-chain commit."}
              </p>
              {walletConnected ? (
                <Button type="submit" disabled={committing}>
                  {committing ? (
                    <Loader2 className="animate-spin" data-icon="inline-start" />
                  ) : (
                    <ShieldCheck data-icon="inline-start" />
                  )}
                  {committing ? "Committing…" : "Authorize & Commit to Ledger"}
                </Button>
              ) : (
                <Button type="button" variant="outline" onClick={connectWallet}>
                  Connect wallet to commit
                </Button>
              )}
            </div>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
