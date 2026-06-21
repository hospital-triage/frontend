import type { LucideIcon } from "lucide-react"
import type { ReactNode } from "react"

interface PageHeadingProps {
  icon: LucideIcon
  title: string
  description: string
  actions?: ReactNode
}

export function PageHeading({
  icon: Icon,
  title,
  description,
  actions,
}: PageHeadingProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary">
          <Icon className="size-5" aria-hidden />
        </span>
        <div className="flex flex-col gap-0.5">
          <h1 className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {title}
          </h1>
          <p className="text-pretty text-sm text-muted-foreground">
            {description}
          </p>
        </div>
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </div>
  )
}
