import type { ChatMessageData, ChatStatus } from '@/lib/chat-types'
import { ChatMessage } from './chat-message'
import { EmptyChatState } from './empty-chat-state'
import { ErrorMessage } from './error-message'
import { LoadingIndicator } from './loading-indicator'

interface ChatContainerProps {
  messages: ChatMessageData[]
  status: ChatStatus
  errorMessage?: string
  onRetry?: () => void
  onSelectSuggestion?: (text: string) => void
}

export function ChatContainer({
  messages,
  status,
  errorMessage,
  onRetry,
  onSelectSuggestion,
}: ChatContainerProps) {
  const isEmpty = messages.length === 0 && status === 'idle'

  return (
    <section aria-label="Conversación" className="flex min-h-0 flex-1 flex-col overflow-y-auto">
      {isEmpty ? (
        <EmptyChatState onSelectSuggestion={onSelectSuggestion} />
      ) : (
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8" aria-live="polite">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          {status === 'waiting' && <LoadingIndicator />}
          {status === 'error' && <ErrorMessage message={errorMessage} onRetry={onRetry} />}
        </div>
      )}
    </section>
  )
}
