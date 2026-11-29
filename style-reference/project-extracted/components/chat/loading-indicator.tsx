import { AssistantAvatar } from './chat-message'

export function LoadingIndicator() {
  return (
    <div className="flex gap-3" role="status" aria-live="polite">
      <AssistantAvatar />
      <div className="flex items-center gap-3 rounded-2xl rounded-tl-md border border-border bg-muted/60 px-4 py-2.5">
        <span className="flex gap-1" aria-hidden="true">
          <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
          <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
          <span className="size-1.5 animate-bounce rounded-full bg-muted-foreground" />
        </span>
        <span className="text-sm text-muted-foreground">La IA está pensando...</span>
      </div>
    </div>
  )
}
