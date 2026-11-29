import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ClearConversationButtonProps {
  onClear?: () => void
  disabled?: boolean
  compact?: boolean
  className?: string
}

export function ClearConversationButton({
  onClear,
  disabled,
  compact = false,
  className,
}: ClearConversationButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size={compact ? 'icon' : 'sm'}
      onClick={onClear}
      disabled={disabled}
      aria-label="Borrar conversación"
      title="Borrar conversación"
      className={cn(
        'text-muted-foreground hover:bg-destructive/10 hover:text-destructive',
        className,
      )}
    >
      <Trash2 aria-hidden="true" />
      {!compact && <span>Borrar conversación</span>}
    </Button>
  )
}
