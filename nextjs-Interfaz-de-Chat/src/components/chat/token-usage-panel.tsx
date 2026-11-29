import { ArrowDownToLine, ArrowUpFromLine, Cpu, Gauge, Sigma, Timer } from 'lucide-react'
import type { ResponseMetrics, TokenUsage } from '@/lib/chat-types'
import { MetricCard } from './metric-card'
import { cn } from '@/lib/utils'

const numberFormat = new Intl.NumberFormat('es-ES')

function formatResponseTime(ms: number | null) {
  if (ms === null) return { value: '--', unit: undefined }
  return ms >= 1000 ? { value: (ms / 1000).toFixed(2), unit: 's' } : { value: String(Math.round(ms)), unit: 'ms' }
}

interface TokenUsagePanelProps {
  usage: TokenUsage
  metrics: ResponseMetrics
  variant?: 'sidebar' | 'compact'
  className?: string
  id?: string
}

export function TokenUsagePanel({ usage, metrics, variant = 'sidebar', className, id }: TokenUsagePanelProps) {
  const responseTime = formatResponseTime(metrics.responseTimeMs)
  const tps = metrics.tokensPerSecond === null ? '--' : metrics.tokensPerSecond.toFixed(1)

  if (variant === 'compact') {
    return (
      <section id={id} aria-label="Métricas de uso" className={cn('border-b border-border bg-background px-3 py-3 sm:px-5', className)}>
        <div className="mx-auto grid max-w-3xl grid-cols-3 gap-2">
          <MetricCard compact label="Entrada" value={numberFormat.format(usage.promptTokens)} icon={ArrowUpFromLine} />
          <MetricCard compact label="Salida" value={numberFormat.format(usage.completionTokens)} icon={ArrowDownToLine} />
          <MetricCard compact emphasis label="Total" value={numberFormat.format(usage.totalTokens)} icon={Sigma} />
        </div>
        <dl className="mx-auto mt-2 flex max-w-3xl flex-wrap items-center gap-x-4 gap-y-1 px-1 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <dt>Modelo:</dt>
            <dd className="font-mono text-foreground">{metrics.model ?? 'No disponible'}</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt>Respuesta:</dt>
            <dd className="font-mono text-foreground">
              {responseTime.value}
              {responseTime.unit && ` ${responseTime.unit}`}
            </dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt>Tokens/s:</dt>
            <dd className="font-mono text-foreground">{tps}</dd>
          </div>
        </dl>
      </section>
    )
  }

  return (
    <aside
      id={id}
      aria-label="Métricas de uso"
      className={cn('flex w-80 shrink-0 flex-col overflow-y-auto border-l border-border bg-background', className)}
    >
      <div className="flex h-14 shrink-0 items-center border-b border-border px-5">
        <h2 className="text-sm font-semibold tracking-tight">Uso de la sesión</h2>
      </div>

      <div className="flex flex-col gap-6 p-5">
        <section aria-labelledby="token-usage-heading" className="flex flex-col gap-3">
          <h3 id="token-usage-heading" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Tokens
          </h3>
          <MetricCard
            emphasis
            label="Total de tokens"
            value={numberFormat.format(usage.totalTokens)}
            description="Total de tokens consumidos durante la sesión"
            icon={Sigma}
          />
          <div className="grid grid-cols-1 gap-3">
            <MetricCard
              label="Tokens de entrada"
              value={numberFormat.format(usage.promptTokens)}
              description="Tokens enviados al modelo"
              icon={ArrowUpFromLine}
            />
            <MetricCard
              label="Tokens de salida"
              value={numberFormat.format(usage.completionTokens)}
              description="Tokens generados por el modelo"
              icon={ArrowDownToLine}
            />
          </div>
        </section>

        <section aria-labelledby="response-metrics-heading" className="flex flex-col gap-3">
          <h3
            id="response-metrics-heading"
            className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
          >
            Última respuesta
          </h3>
          <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-3.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground">
              <Cpu className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Modelo</p>
              <p className="truncate font-mono text-sm font-medium">{metrics.model ?? 'No disponible'}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <MetricCard compact label="Tiempo de respuesta" value={responseTime.value} unit={responseTime.unit} icon={Timer} />
            <MetricCard compact label="Tokens / Segundo" value={tps} icon={Gauge} />
          </div>
        </section>

        <p className="text-xs leading-relaxed text-muted-foreground">
          Las métricas se actualizarán con los metadatos reales de cada respuesta del modelo.
        </p>
      </div>
    </aside>
  )
}