import { BarChart3, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ClearConversationButton } from './clear-conversation-button'
import type { ChatStatus } from '@/lib/chat-types'
import { cn } from '@/lib/utils'

const statusConfig: Record<ChatStatus, { label: string; dot: string }> = {
  idle: { label: 'Ready', dot: 'bg-emerald-500' },
  sending: { label: 'Enviando', dot: 'bg-amber-500 animate-pulse' },
  waiting: { label: 'Pensando', dot: 'bg-amber-500 animate-pulse' },
  error: { label: 'Error', dot: 'bg-destructive' },
}

interface ChatHeaderProps {
  title?: string
  modelLabel?: string | null
  status: ChatStatus
  onOpenSidebar: () => void
  onToggleMetrics: () => void
  metricsOpen: boolean
  onClearConversation?: () => void
}

export function ChatHeader({
  title = 'AI Assistant',
  modelLabel,
  status,
  onOpenSidebar,
  onToggleMetrics,
  metricsOpen,
  onClearConversation,
}: ChatHeaderProps) {
  const { label, dot } = statusConfig[status]

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-3 sm:px-5">
      <div className="flex min-w-0 items-center gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onOpenSidebar}
          aria-label="Abrir menú"
          aria-controls="app-sidebar"
          className="lg:hidden"
        >
          <Menu aria-hidden="true" />
        </Button>
        <div className="flex min-w-0 flex-col sm:flex-row sm:items-center sm:gap-3">
          <h1 className="truncate text-sm font-semibold tracking-tight">{title}</h1>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="hidden rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] sm:inline">
              Model: {modelLabel ?? 'Not available'}
            </span>
            <span className="flex items-center gap-1.5" role="status">
              <span className={cn('size-1.5 rounded-full', dot)} aria-hidden="true" />
              {label}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onToggleMetrics}
          aria-expanded={metricsOpen}
          aria-controls="usage-metrics-compact"
          className="text-muted-foreground xl:hidden"
        >
          <BarChart3 aria-hidden="true" />
          <span className="hidden sm:inline">Métricas</span>
        </Button>
        <ClearConversationButton onClear={onClearConversation} compact className="sm:hidden" />
        <ClearConversationButton onClear={onClearConversation} className="hidden sm:inline-flex" />
      </div>
    </header>
  )
}
