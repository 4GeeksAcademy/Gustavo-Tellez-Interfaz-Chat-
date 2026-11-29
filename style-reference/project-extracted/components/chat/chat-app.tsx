'use client'

import { useState } from 'react'
import {
  initialResponseMetrics,
  initialTokenUsage,
  type ChatMessageData,
  type ChatStatus,
} from '@/lib/chat-types'
import { AppSidebar } from './app-sidebar'
import { ChatContainer } from './chat-container'
import { ChatHeader } from './chat-header'
import { MessageComposer } from './message-composer'
import { TokenUsagePanel } from './token-usage-panel'

export function ChatApp() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [metricsOpen, setMetricsOpen] = useState(false)
  const [draft, setDraft] = useState('')

  // Placeholder state — will be driven by the Groq integration in the next phase.
  const messages: ChatMessageData[] = []
  const status: ChatStatus = 'idle'
  const usage = initialTokenUsage
  const metrics = initialResponseMetrics

  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <AppSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex min-w-0 flex-1 flex-col bg-card">
        <ChatHeader
          status={status}
          modelLabel={metrics.model}
          onOpenSidebar={() => setSidebarOpen(true)}
          onToggleMetrics={() => setMetricsOpen((v) => !v)}
          metricsOpen={metricsOpen}
        />
        {metricsOpen && (
          <TokenUsagePanel id="usage-metrics-compact" variant="compact" usage={usage} metrics={metrics} className="xl:hidden" />
        )}
        <ChatContainer messages={messages} status={status} onSelectSuggestion={setDraft} />
        <MessageComposer value={draft} onChange={setDraft} status={status} />
      </main>

      <TokenUsagePanel usage={usage} metrics={metrics} className="hidden xl:flex" />
    </div>
  )
}
