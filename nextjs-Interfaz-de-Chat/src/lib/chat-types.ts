export type MessageRole = 'user' | 'assistant'

export interface ChatMessageData {
  id: string
  role: MessageRole
  content: string
}

export type ChatStatus = 'idle' | 'sending' | 'waiting' | 'error'

export interface TokenUsage {
  promptTokens: number
  completionTokens: number
  totalTokens: number
}

export interface ResponseMetrics {
  model: string | null
  responseTimeMs: number | null
  tokensPerSecond: number | null
}

export interface ConversationRecord {
  id: string
  title: string
  extract: string
  messageCount: number
  timestamp: number
  messages: ChatMessageData[]
  usage: TokenUsage
}

export const initialTokenUsage: TokenUsage = {
  promptTokens: 0,
  completionTokens: 0,
  totalTokens: 0,
}

export const initialResponseMetrics: ResponseMetrics = {
  model: null,
  responseTimeMs: null,
  tokensPerSecond: null,
}