'use client'

import { ArrowUp, Loader2 } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import type { ChatStatus } from '@/lib/chat-types'
import { cn } from '@/lib/utils'

interface MessageComposerProps {
  value: string
  onChange: (value: string) => void
  onSubmit?: () => void
  status: ChatStatus
}

export function MessageComposer({ value, onChange, onSubmit, status }: MessageComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const busy = status === 'sending' || status === 'waiting'
  const canSend = value.trim().length > 0 && !busy

  useEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`
  }, [value])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (canSend) onSubmit?.()
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key !== 'Enter' || e.shiftKey) return
    if (e.nativeEvent.isComposing || e.keyCode === 229) return
    e.preventDefault()
    if (canSend) onSubmit?.()
  }

  return (
    <div className="shrink-0 border-t border-border bg-card px-3 pb-3 pt-3 sm:px-5 sm:pb-4">
      <form onSubmit={handleSubmit} className="mx-auto w-full max-w-3xl">
        <div
          className={cn(
            'flex items-end gap-2 rounded-2xl border bg-background p-2 transition-colors focus-within:border-ring/60 focus-within:ring-3 focus-within:ring-ring/15',
            status === 'error' ? 'border-destructive/40' : 'border-input',
          )}
        >
          <label htmlFor="message-input" className="sr-only">
            Mensaje
          </label>
          <textarea
            id="message-input"
            ref={textareaRef}
            rows={1}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Escribe tu mensaje..."
            disabled={busy}
            className="max-h-[200px] min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-[15px] leading-6 outline-none placeholder:text-muted-foreground disabled:opacity-60"
          />
          <Button
            type="submit"
            size="icon-lg"
            disabled={!canSend}
            aria-label={busy ? 'Enviando mensaje' : 'Enviar mensaje'}
            className="rounded-xl"
          >
            {busy ? <Loader2 className="animate-spin" aria-hidden="true" /> : <ArrowUp aria-hidden="true" />}
          </Button>
        </div>
        <p className="mt-2 hidden text-center text-xs text-muted-foreground sm:block">
          <kbd className="font-mono">Enter</kbd> para enviar · <kbd className="font-mono">Shift + Enter</kbd> para
          nueva línea
        </p>
      </form>
    </div>
  )
}
