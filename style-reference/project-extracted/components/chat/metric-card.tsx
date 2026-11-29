import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MetricCardProps {
  label: string
  value: string
  unit?: string
  description?: string
  icon: LucideIcon
  emphasis?: boolean
  compact?: boolean
}

export function MetricCard({
  label,
  value,
  unit,
  description,
  icon: Icon,
  emphasis = false,
  compact = false,
}: MetricCardProps) {
  return (
    <div
      className={cn(
        'flex flex-col rounded-xl border',
        compact ? 'gap-1 p-3' : 'gap-2 p-4',
        emphasis
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-card text-card-foreground',
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={cn(
            'truncate text-xs font-medium',
            emphasis ? 'text-primary-foreground/75' : 'text-muted-foreground',
          )}
        >
          {label}
        </span>
        <Icon
          className={cn('size-3.5 shrink-0', emphasis ? 'text-primary-foreground/60' : 'text-muted-foreground/70')}
          aria-hidden="true"
        />
      </div>
      <p className="flex items-baseline gap-1">
        <span
          className={cn(
            'font-mono font-semibold tabular-nums tracking-tight',
            compact ? 'text-lg' : 'text-2xl',
          )}
        >
          {value}
        </span>
        {unit && (
          <span className={cn('text-xs', emphasis ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
            {unit}
          </span>
        )}
      </p>
      {description && !compact && (
        <p
          className={cn(
            'text-xs leading-relaxed',
            emphasis ? 'text-primary-foreground/70' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
