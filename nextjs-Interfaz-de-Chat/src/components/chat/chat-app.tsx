'use client'

import { useEffect, useState } from 'react'
import {
  initialResponseMetrics,
  initialTokenUsage,
  type ChatMessageData,
  type ChatStatus,
  type ConversationRecord,
  type ResponseMetrics,
  type TokenUsage,
} from '@/lib/chat-types'
import { AppSidebar } from './app-sidebar'
import { ChatContainer } from './chat-container'
import { ChatHeader } from './chat-header'
import { MessageComposer } from './message-composer'
import { TokenUsagePanel } from './token-usage-panel'

const STORAGE_KEY = 'chat-history'
const CONVERSATIONS_KEY = 'saved-conversations'
const MODEL = 'qwen/qwen3.8-27b'

interface StorageData {
  messages: ChatMessageData[]
  usage: TokenUsage
  timestamp: number
}

let messageCounter = 0
function nextId(): string {
  messageCounter++
  return `msg-${Date.now()}-${messageCounter}`
}

function generateTitle(messages: ChatMessageData[]): string {
  const firstUser = messages.find((m) => m.role === 'user')
  if (!firstUser) return 'Nueva conversación'
  const text = firstUser.content.trim()
  if (text.length <= 40) return text
  return text.substring(0, 37) + '...'
}

function generateExtract(messages: ChatMessageData[]): string {
  const lastMessages = messages.slice(-3)
  const parts = lastMessages.map((m) => (m.role === 'user' ? 'Tú: ' : 'IA: ') + m.content)
  return parts.join(' | ')
}

export function ChatApp() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [metricsOpen, setMetricsOpen] = useState(false)
  const [draft, setDraft] = useState('')

  const [messages, setMessages] = useState<ChatMessageData[]>([])
  const [status, setStatus] = useState<ChatStatus>('idle')
  const [usage, setUsage] = useState<TokenUsage>(initialTokenUsage)
  const [metrics, setMetrics] = useState<ResponseMetrics>(initialResponseMetrics)
  const [error, setError] = useState<string | undefined>(undefined)
  const [lastUserMessage, setLastUserMessage] = useState<string>('')
  const [conversations, setConversations] = useState<ConversationRecord[]>([])

  // ── Cargar historial y conversaciones guardadas desde localStorage ──
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed: StorageData = JSON.parse(raw)
        if (parsed.messages && Array.isArray(parsed.messages)) {
          setMessages(parsed.messages)
        }
        if (parsed.usage) {
          setUsage(parsed.usage)
        }
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY)
    }

    try {
      const raw = localStorage.getItem(CONVERSATIONS_KEY)
      if (raw) {
        const parsed: ConversationRecord[] = JSON.parse(raw)
        if (Array.isArray(parsed)) {
          setConversations(parsed)
        }
      }
    } catch {
      localStorage.removeItem(CONVERSATIONS_KEY)
    }
  }, [])

  // ── Guardar historial automáticamente ──
  useEffect(() => {
    if (status === 'error') return
    try {
      const data: StorageData = {
        messages,
        usage,
        timestamp: Date.now(),
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      // localStorage lleno o no disponible — ignorar silenciosamente
    }
  }, [messages, usage, status])

  // ── Guardar lista de conversaciones ──
  useEffect(() => {
    try {
      localStorage.setItem(CONVERSATIONS_KEY, JSON.stringify(conversations))
    } catch {
      // ignorar
    }
  }, [conversations])

  // ── F3.2: sendMessage ──
  async function sendMessage(text: string) {
    const trimmed = text.trim()
    if (!trimmed || status === 'sending' || status === 'waiting') return

    const userMessage: ChatMessageData = {
      id: nextId(),
      role: 'user',
      content: trimmed,
    }

    setLastUserMessage(trimmed)
    setMessages((prev) => [...prev, userMessage])
    setStatus('sending')
    setDraft('')
    setError(undefined)

    // Pequeña pausa para que el usuario vea "Enviando"
    await new Promise((r) => setTimeout(r, 100))
    setStatus('waiting')

    const inicio = performance.now()

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      })

      const data = await response.json()
      const responseTimeMs = performance.now() - inicio

      if (data.success) {
        // F5.1: Acumular usage
        const incoming = data.usage as { promptTokens: number; completionTokens: number; totalTokens: number }
        setUsage((prev) => ({
          promptTokens: prev.promptTokens + incoming.promptTokens,
          completionTokens: prev.completionTokens + incoming.completionTokens,
          totalTokens: prev.totalTokens + incoming.totalTokens,
        }))

        // F5.2: Calcular tokensPerSecond
        const completionTokens = incoming.completionTokens
        const tokensPerSecond = responseTimeMs > 0
          ? completionTokens / (responseTimeMs / 1000)
          : 0

        setMetrics({
          model: data.model ?? MODEL,
          responseTimeMs,
          tokensPerSecond,
        })

        const assistantMessage: ChatMessageData = {
          id: nextId(),
          role: 'assistant',
          content: data.content,
        }
        setMessages((prev) => [...prev, assistantMessage])
        setStatus('idle')
      } else {
        // Error del servidor (API Key, rate limit, etc.)
        setError(data.error ?? 'Error desconocido del servidor')
        setStatus('error')
      }
    } catch (err) {
      // Error de red / fetch falló
      const responseTimeMs = performance.now() - inicio
      setMetrics((prev) => ({ ...prev, responseTimeMs }))
      setError(err instanceof Error ? err.message : 'Error de conexión')
      setStatus('error')
    }
  }

  // ── Callbacks ──

  function handleRetry() {
    if (lastUserMessage) {
      sendMessage(lastUserMessage)
    }
  }

  function saveCurrentConversation() {
    if (messages.length === 0) return
    const record: ConversationRecord = {
      id: `conv-${Date.now()}`,
      title: generateTitle(messages),
      extract: generateExtract(messages),
      messageCount: messages.length,
      timestamp: Date.now(),
      messages: [...messages],
      usage: { ...usage },
    }
    setConversations((prev) => [record, ...prev].slice(0, 20))
  }

  function handleClear() {
    saveCurrentConversation()
    setMessages([])
    setUsage(initialTokenUsage)
    setMetrics(initialResponseMetrics)
    setStatus('idle')
    setError(undefined)
    setDraft('')
    localStorage.removeItem(STORAGE_KEY)
  }

  function handleLoadConversation(conv: ConversationRecord) {
    saveCurrentConversation()
    setMessages(conv.messages)
    setUsage(conv.usage)
    setMetrics(initialResponseMetrics)
    setStatus('idle')
    setError(undefined)
    setDraft('')
    setSidebarOpen(false)
  }

  // ── Render ──
  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <AppSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNewConversation={handleClear}
        onClearConversation={handleClear}
        conversations={conversations}
        onLoadConversation={handleLoadConversation}
      />

      <main className="flex min-w-0 flex-1 flex-col overflow-hidden bg-card">
        <ChatHeader
          status={status}
          modelLabel={metrics.model}
          onOpenSidebar={() => setSidebarOpen(true)}
          onToggleMetrics={() => setMetricsOpen((v) => !v)}
          metricsOpen={metricsOpen}
          onClearConversation={handleClear}
        />
        {metricsOpen && (
          <TokenUsagePanel
            id="usage-metrics-compact"
            variant="compact"
            usage={usage}
            metrics={metrics}
            className="xl:hidden"
          />
        )}
        <ChatContainer
          messages={messages}
          status={status}
          errorMessage={error}
          onRetry={handleRetry}
          onSelectSuggestion={(text: string) => setDraft(text)}
        />
        <MessageComposer
          value={draft}
          onChange={setDraft}
          onSubmit={() => sendMessage(draft)}
          status={status}
        />
      </main>

      <TokenUsagePanel
        usage={usage}
        metrics={metrics}
        className="hidden xl:flex"
      />
    </div>
  )
}