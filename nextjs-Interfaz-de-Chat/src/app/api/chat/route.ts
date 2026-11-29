import { type NextRequest } from 'next/server'

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const MODEL = 'qwen/qwen3.8-27b'

// ── Traducción de errores comunes de Groq ──
const GROQ_EN_TO_ES: [string, string][] = [
  ['rate limit', 'Límite de velocidad alcanzado. Espera unos segundos y vuelve a intentar.'],
  ['rate_limit_reached', 'Límite de velocidad alcanzado. Espera unos segundos y vuelve a intentar.'],
  ['quota', 'Has superado tu cuota de tokens. Reduce el tamaño de la solicitud o espera un minuto.'],
  ['too many tokens', 'Demasiados tokens en la solicitud. Reduce el tamaño del mensaje.'],
  ['request too large', 'Solicitud demasiado grande. Reduce la cantidad de texto enviado.'],
  ['model_not_found', 'Modelo no disponible en la API de Groq. Contacta al administrador.'],
  ['model not found', 'Modelo no disponible en la API de Groq. Contacta al administrador.'],
  ['invalid api key', 'API Key inválida. Verifica que la clave de API sea correcta.'],
  ['invalid authentication', 'Autenticación inválida. La API Key no es válida o ha expirado.'],
  ['forbidden', 'Acceso denegado. La API Key no tiene permisos para esta operación.'],
  ['not found', 'Recurso no encontrado en la API de Groq.'],
  ['server error', 'Error interno del servidor de Groq. Intenta de nuevo más tarde.'],
  ['try again', 'Error temporal en Groq. Intenta de nuevo en unos segundos.'],
  ['timeout', 'La solicitud a Groq excedió el tiempo de espera. Intenta con un mensaje más corto.'],
  ['failed to download', 'Error al descargar el modelo en Groq. Intenta de nuevo más tarde.'],
  ['internal error', 'Error interno en Groq. Intenta de nuevo más tarde.'],
]

function traducirErrorGroq(mensajeIngles: string): string {
  const lower = mensajeIngles.toLowerCase()
  for (const [patron, traduccion] of GROQ_EN_TO_ES) {
    if (lower.includes(patron)) return traduccion
  }
  // Si no coincide con ningún patrón conocido, devolvemos un genérico + el original como contexto
  return `Error de Groq: ${mensajeIngles}`
}

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

interface GroqChoice {
  message: ChatMessage
}

interface GroqUsage {
  prompt_tokens: number
  completion_tokens: number
  total_tokens: number
}

interface GroqResponse {
  choices: GroqChoice[]
  usage: GroqUsage
  model: string
}

interface ApiResponse {
  success: boolean
  content?: string
  model?: string
  usage?: {
    promptTokens: number
    completionTokens: number
    totalTokens: number
  }
  error?: string
  code?: number
}

export async function POST(request: NextRequest): Promise<Response> {
  const apiKey = process.env.GROQ_API_KEY

  // 2.1.2: Validar API Key
  if (!apiKey) {
    return Response.json(
      { success: false, error: 'GROQ_API_KEY no configurada', code: 500 } satisfies ApiResponse,
      { status: 500 },
    )
  }

  // 2.1.3: Parsear body
  let body: { messages?: ChatMessage[] }
  try {
    body = await request.json()
  } catch {
    return Response.json(
      { success: false, error: 'Cuerpo de solicitud inválido', code: 400 } satisfies ApiResponse,
      { status: 400 },
    )
  }

  if (!body.messages || !Array.isArray(body.messages) || body.messages.length === 0) {
    return Response.json(
      { success: false, error: 'Se requiere un array de mensajes no vacío', code: 400 } satisfies ApiResponse,
      { status: 400 },
    )
  }

  // 2.1.4: Limpiar mensajes (solo role + content) y construir payload
  const cleanMessages = body.messages.map(({ role, content }) => ({ role, content }))
  const payload = {
    model: MODEL,
    messages: cleanMessages,
    max_tokens: 800,
  }

  try {
    // 2.1.5: Enviar a Groq
    const groqRes = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    // 2.2: Manejar errores HTTP
    if (!groqRes.ok) {
      let errorMsg: string
      let groqRawMessage: string | null = null

      // Intentar extraer mensaje de error de Groq (puede contener detalles útiles)
      try {
        const errBody = await groqRes.json()
        if (errBody.error?.message) {
          groqRawMessage = errBody.error.message
        }
      } catch {
        // ignorar, usar mensaje genérico
      }

      switch (groqRes.status) {
        case 400:
          errorMsg = groqRawMessage
            ? traducirErrorGroq(groqRawMessage)
            : 'Solicitud mal formada. Revisa los datos enviados.'
          break
        case 401:
        case 403:
          errorMsg = 'API Key inválida o no autorizada. Verifica que la clave de API sea correcta.'
          break
        case 429:
          errorMsg = groqRawMessage
            ? traducirErrorGroq(groqRawMessage)
            : 'Límite de tokens excedido. Espera un momento y vuelve a intentar.'
          break
        default:
          errorMsg = groqRawMessage
            ? traducirErrorGroq(groqRawMessage)
            : `Error del servidor Groq (${groqRes.status}). Intenta de nuevo.`
      }

      return Response.json(
        { success: false, error: errorMsg, code: groqRes.status } satisfies ApiResponse,
        { status: groqRes.status },
      )
    }

    // 2.1.6: Parsear respuesta exitosa
    const groqData: GroqResponse = await groqRes.json()
    const content = groqData.choices?.[0]?.message?.content ?? ''
    const usage = groqData.usage

    // 2.1.7: Devolver al cliente
    return Response.json({
      success: true,
      content,
      model: groqData.model ?? MODEL,
      usage: {
        promptTokens: usage?.prompt_tokens ?? 0,
        completionTokens: usage?.completion_tokens ?? 0,
        totalTokens: usage?.total_tokens ?? 0,
      },
    } satisfies ApiResponse)
  } catch (err) {
    // 2.2.4: Error de red / fetch
    const errorMsg = err instanceof Error ? err.message : 'Error de conexión con Groq'
    return Response.json(
      { success: false, error: errorMsg, code: 502 } satisfies ApiResponse,
      { status: 502 },
    )
  }
}