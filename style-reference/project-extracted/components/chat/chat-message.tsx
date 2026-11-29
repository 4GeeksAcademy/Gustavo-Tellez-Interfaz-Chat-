import { Sparkles } from 'lucide-react'
import type { ChatMessageData } from '@/lib/chat-types'

export function AssistantAvatar() {
  return (
    <span className="flex size-7 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary">
      <Sparkles className="size-3.5" aria-hidden="true" />
    </span>
  )
}

export function ChatMessage({ message }: { message: ChatMessageData }) {
  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm leading-relaxed text-primary-foreground sm:max-w-[75%]">
          <span className="sr-only">Tú: </span>
          <p className="whitespace-pre-wrap break-words">{message.content}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex gap-3">
      <AssistantAvatar />
      <div className="min-w-0 flex-1 pt-0.5">
        <p className="mb-1 text-xs font-medium text-muted-foreground">AI Assistant</p>
        <div className="whitespace-pre-wrap break-words text-[15px] leading-7 text-foreground">
          {message.content}
        </div>
      </div>
    </div>
  )
}
