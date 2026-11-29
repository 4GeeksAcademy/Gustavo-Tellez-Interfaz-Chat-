'use client'

import { Cpu, MessageSquare, Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ClearConversationButton } from './clear-conversation-button'
import { cn } from '@/lib/utils'

interface AppSidebarProps {
  open: boolean
  onClose: () => void
  onNewConversation?: () => void
  onClearConversation?: () => void
  currentTitle?: string
}

export function AppSidebar({
  open,
  onClose,
  onNewConversation,
  onClearConversation,
  currentTitle = 'Nueva conversación',
}: AppSidebarProps) {
  return (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className={cn(
          'fixed inset-0 z-40 bg-foreground/20 backdrop-blur-[1px] transition-opacity lg:hidden',
          open ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
      />
      <aside
        id="app-sidebar"
        aria-label="Navegación de conversaciones"
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-sidebar-border bg-sidebar transition-transform duration-200 lg:static lg:z-auto lg:w-64 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        )}
      >
        <div className="flex h-14 items-center justify-between gap-2 px-4">
          <div className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Cpu className="size-4" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-sidebar-foreground">
              Habla con la Máquina
            </span>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="lg:hidden"
          >
            <X aria-hidden="true" />
          </Button>
        </div>

        <div className="px-3 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={onNewConversation}
            className="h-9 w-full justify-start gap-2 bg-card"
          >
            <Plus aria-hidden="true" />
            Nueva conversación
          </Button>
        </div>

        <nav className="mt-6 flex-1 overflow-y-auto px-3" aria-label="Conversaciones">
          <p className="px-2 pb-2 text-xs font-medium text-muted-foreground">Conversación actual</p>
          <ul className="flex flex-col gap-0.5">
            <li>
              <button
                type="button"
                aria-current="page"
                className="flex w-full items-center gap-2.5 rounded-lg bg-sidebar-accent px-2.5 py-2 text-left text-sm font-medium text-sidebar-accent-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
              >
                <MessageSquare className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <span className="truncate">{currentTitle}</span>
              </button>
            </li>
          </ul>

          <p className="mt-6 px-2 pb-2 text-xs font-medium text-muted-foreground">Anteriores</p>
          <p className="rounded-lg border border-dashed border-sidebar-border px-3 py-4 text-center text-xs leading-relaxed text-muted-foreground">
            Las conversaciones anteriores aparecerán aquí.
          </p>
        </nav>

        <div className="border-t border-sidebar-border p-3">
          <ClearConversationButton onClear={onClearConversation} className="w-full justify-start" />
        </div>
      </aside>
    </>
  )
}
