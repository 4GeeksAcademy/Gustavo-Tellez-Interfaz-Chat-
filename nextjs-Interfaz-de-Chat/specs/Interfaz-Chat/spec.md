# 📋 SPEC — Habla con la Máquina

> **Proyecto:** Interfaz de Chat con IA (Groq API)  
> **Framework:** Next.js 16 + React 19 + TypeScript  
> **Referencia de UI:** `style-reference/project.zip` (generado con v0)  
> **Estado:** Pendiente de implementación  
> **Última actualización:** 2026-11-28

---

## 1. 🎯 OBJETIVO DEL PROYECTO

Desarrollar una interfaz de chat que permita al usuario mantener una conversación con un modelo de inteligencia artificial a través de la API de Groq, mostrando métricas de consumo de tokens y rendimiento en tiempo real, con persistencia local de la conversación.

---

## 2. 📋 REQUISITOS DEL EJERCICIO

### 2.1 Requisitos funcionales

| ID | Requisito | Prioridad |
|---|---|---|
| RF-01 | Enviar mensajes del usuario al modelo de IA | 🔴 Alta |
| RF-02 | Mostrar mensajes del usuario y respuestas de la IA en formato conversacional | 🔴 Alta |
| RF-03 | Mantener el contexto completo de la conversación (enviar historial en cada petición) | 🔴 Alta |
| RF-04 | Mostrar un indicador de carga / estado "pensando" mientras se procesa la respuesta | 🔴 Alta |
| RF-05 | Gestionar errores de API (autenticación, red, rate limiting, modelo no disponible) | 🔴 Alta |
| RF-06 | Limpiar / reiniciar la conversación | 🔴 Alta |
| RF-07 | Persistir el historial de conversación en localStorage | 🔴 Alta |
| RF-08 | Recuperar la conversación al recargar la aplicación desde localStorage | 🔴 Alta |
| RF-09 | Mostrar métricas de tokens (entrada, salida, total acumulado) | 🔴 Alta |
| RF-10 | Mostrar métrica adicional de rendimiento (tiempo de respuesta, tokens/segundo) | 🟡 Media |
| RF-11 | Sugerencias de mensajes iniciales (estado vacío) | 🟢 Baja |
| RF-12 | Botón de reintentar ante un error | 🟡 Media |
| RF-13 | Guardar automáticamente la conversación iniciada al pulsar "Nueva conversación" | 🔴 Alta |
| RF-14 | Mostrar en "Anteriores" conversaciones guardadas con título, extracto, cantidad de mensajes y fecha relativa | 🔴 Alta |
| RF-15 | Permitir seleccionar una conversación anterior y restaurar sus mensajes y métricas | 🔴 Alta |
| RF-16 | Mantener como máximo 20 conversaciones anteriores en localStorage | 🟡 Media |

### 2.2 Requisitos técnicos

| ID | Requisito | Detalle |
|---|---|---|
| RT-01 | React 19 | Functional components, hooks |
| RT-02 | Next.js 16 (App Router) | Rutas de API en `src/app/api/` |
| RT-03 | TypeScript | Tipado estricto en toda la aplicación |
| RT-04 | `useState` | Gestión de estado local del chat |
| RT-05 | `useEffect` | Persistencia en localStorage y efectos secundarios |
| RT-06 | Fetch API nativa | Sin SDK ni librerías de terceros para la API |
| RT-07 | Async/await | Manejo de peticiones asíncronas |
| RT-08 | API de Groq | Endpoint: `https://api.groq.com/openai/v1/chat/completions` |
| RT-09 | Variables de entorno | `GROQ_API_KEY` en `.env` / `.env.local` |
| RT-10 | localStorage | Persistencia de la conversación activa y de hasta 20 conversaciones anteriores |
| RT-11 | Server-side API Route | La API Key nunca se expone al cliente |
| RT-12 | Tailwind CSS v4 | Sistema de estilos |

---

## 3. 🏗️ ARQUITECTURA DE LA APLICACIÓN

### 3.1 Diagrama de flujo

```
┌──────────────────────────────────────────────────────────────┐
│                      Navegador (Cliente)                      │
│                                                              │
│  ┌──────────┐   ┌──────────────┐   ┌─────────────────────┐  │
│  │  ChatApp  │──▶│ MessageComp. │──▶│  API Route          │  │
│  │ (estado)  │   │ (textarea)   │   │  /api/chat          │  │
│  └────┬──────┘   └──────────────┘   └──────────┬──────────┘  │
│       │                                        │             │
│  ┌────▼──────┐                          fetch POST           │
│  │  ChatCont  │                               │              │
│  │  .ainer    │                        ┌──────▼───────┐      │
│  └────┬──────┘                        │   Groq API   │      │
│       │                               │  chat/comp.  │      │
│  ┌────▼──────┐                        └──────┬───────┘      │
│  │  TokenUse  │                               │              │
│  │  .agePanel │                          JSON Response       │
│  └───────────┘                               │              │
│       │                                      │              │
│  ┌────▼──────┐                               │              │
│  │localStor  │◀───────────────────────────────┘              │
│  └───────────┘                                              │
└──────────────────────────────────────────────────────────────┘
```

### 3.2 Flujo de datos

```
[Usuario escribe mensaje] → [MessageComposer.onSubmit]
    → [ChatApp.sendMessage] → [fetch POST /api/chat (cliente)]
        → [API Route /api/chat] → [fetch POST api.groq.com (servidor)]
            → [Groq responde con {choices, usage, model}]
        → [API Route devuelve JSON al cliente]
    → [ChatApp actualiza: messages, usage, metrics, status]
    → [useEffect: persiste en localStorage]
    → [Re-render: ChatContainer + TokenUsagePanel]
```

### 3.3 Separación Cliente / Servidor

| Capa | Responsabilidad | Archivos |
|---|---|---|
| **Cliente (Browser)** | Renderizar UI, estado local, localStorage | `components/chat/*`, `app/page.tsx` |
| **API Route (Servidor)** | Recibir petición del cliente, llamar a Groq, devolver respuesta | `app/api/chat/route.ts` |
| **Servidor seguro** | Tiene acceso a `process.env.GROQ_API_KEY` | Solo `app/api/*/route.ts` |

**Regla crítica:** La API Key **NUNCA** debe ser enviada al cliente ni estar en código del bundle.

---

## 4. 🧩 ÁRBOL DE COMPONENTES

```
<Page>                                    → app/page.tsx
└── <ChatApp>                             → components/chat/chat-app.tsx [useState, useEffect]
    ├── <AppSidebar>                      → components/chat/app-sidebar.tsx
    ├── <main>
    │   ├── <ChatHeader>                  → components/chat/chat-header.tsx
    │   │   ├── <ClearConversationButton> → components/chat/clear-conversation-button.tsx
    │   │   └── <Button (toggle metrics)> → components/ui/button.tsx
    │   │
    │   ├── <TokenUsagePanel variant="compact"> (visible en mobile)
    │   │
    │   ├── <ChatContainer>               → components/chat/chat-container.tsx
    │   │   ├── <EmptyChatState>          → components/chat/empty-chat-state.tsx
    │   │   ├── <ChatMessage>[]           → components/chat/chat-message.tsx
    │   │   ├── <LoadingIndicator>        → components/chat/loading-indicator.tsx
    │   │   └── <ErrorMessage>            → components/chat/error-message.tsx
    │   │
    │   └── <MessageComposer>             → components/chat/message-composer.tsx
    │
    └── <TokenUsagePanel variant="sidebar"> (visible en desktop)
```

---

## 5. 📁 ESTRUCTURA DE ARCHIVOS DEL PROYECTO

```
nextjs-Interfaz-de-Chat/          ← Raíz del monorepo
├── specs/Interfaz-Chat/spec.md   ← Este documento
├── src/                          ← Código fuente (App Router)
│   ├── app/
│   │   ├── globals.css           ← Tema global shadcn (desde referencia v0)
│   │   ├── layout.tsx            ← Layout raíz (desde referencia v0, sin analytics)
│   │   ├── page.tsx              ← Página única con <ChatApp /> (desde referencia v0)
│   │   └── api/
│   │       ├── chat/
│   │       │   └── route.ts      ← [CREAR] Endpoint POST /api/chat → Groq
│   │       └── test-groq/
│   │           └── route.ts      ← [✅ EXISTE] Endpoint de verificación GET
│   ├── lib/
│   │   ├── chat-types.ts         ← [DESDE REF. v0] Tipos: Message, TokenUsage, ResponseMetrics, Status
│   │   └── utils.ts              ← [DESDE REF. v0] cn() helper con clsx + tailwind-merge
│   └── components/
│       ├── chat/                 ← [DESDE REF. v0, SIN CAMBIOS excepto chat-app.tsx]
│       │   ├── chat-app.tsx          ← [CREAR] Orquestador con useState, useEffect, fetch, callbacks
│       │   ├── chat-container.tsx    ← Contenedor de mensajes con scroll + sugerencias
│       │   ├── chat-header.tsx       ← Encabezado con título + ClearConversationButton
│       │   ├── chat-message.tsx      ← Burbuja de mensaje (user/assistant) + avatar
│       │   ├── clear-conversation-button.tsx ← Botón limpiar con confirmación
│       │   ├── empty-chat-state.tsx  ← Estado vacío con 4 sugerencias clickeables
│       │   ├── error-message.tsx     ← Mensaje de error con botón de reintento
│       │   ├── loading-indicator.tsx ← Indicador "pensando" con animación bounce
│       │   ├── message-composer.tsx  ← Área de entrada + botón enviar
│       │   ├── metric-card.tsx       ← Tarjeta individual de métrica con icono
│       │   ├── token-usage-panel.tsx ← Panel de métricas con N metric-card
│       │   └── app-sidebar.tsx       ← Barra lateral con historial (responsivo)
│       └── ui/
│           └── button.tsx         ← [ADAPTAR] Botón sin @base-ui, con <button> nativo + cva
├── public/                       ← [DESDE REF. v0] Assets públicos
│   ├── apple-icon.png
│   ├── icon-dark-32x32.png
│   ├── icon-light-32x32.png
│   ├── icon.svg
│   ├── placeholder-logo.png
│   ├── placeholder-logo.svg
│   ├── placeholder-user.jpg
│   ├── placeholder.jpg
│   └── placeholder.svg
├── .env                           ← GROQ_API_KEY (en .gitignore)
├── package.json
├── tsconfig.json
├── next.config.ts
├── eslint.config.mjs
└── AGENTS.md
```

### Leyenda de marcas

| Marca | Significado |
|---|---|
| `[DESDE REF. v0]` | Se copia textual del proyecto de referencia (`style-reference/project.zip`) |
| `[ADAPTAR]` | Se copia pero requiere cambios estructurales (button.tsx: quitar @base-ui) |
| `[CREAR]` | No existe ni en referencia v0 ni en proyecto actual. Se escribe desde cero |
| `[✅ EXISTE]` | Ya implementado y verificado |

---

## 6. 📐 MODELO DE DATOS

### 6.1 Tipos (chat-types.ts)

```typescript
// Rol del mensaje en la conversación
type MessageRole = 'user' | 'assistant'

// Mensaje individual en el chat
interface ChatMessageData {
  id: string                  // ID único (crypto.randomUUID() o Date.now())
  role: MessageRole
  content: string
}

// Estado del chat
type ChatStatus = 'idle' | 'sending' | 'waiting' | 'error'

// Uso de tokens (proveniente de la API de Groq + acumulado)
interface TokenUsage {
  promptTokens: number          // Tokens de entrada (acumulado)
  completionTokens: number      // Tokens de salida (acumulado)
  totalTokens: number           // Total (acumulado)
}

// Métricas de rendimiento
interface ResponseMetrics {
  model: string | null                 // Modelo usado (ej: "qwen/qwen3.8-27b")
  responseTimeMs: number | null        // Tiempo de respuesta en ms
  tokensPerSecond: number | null       // Tokens de salida / tiempo
}

interface ConversationRecord {
  id: string
  title: string
  extract: string
  messageCount: number
  timestamp: number
  messages: ChatMessageData[]
  usage: TokenUsage
}
```

### 6.2 Estado central (ChatApp)

```typescript
// Estado gestionado con useState en ChatApp
const [messages, setMessages] = useState<ChatMessageData[]>([])
const [status, setStatus] = useState<ChatStatus>('idle')
const [usage, setUsage]     = useState<TokenUsage>(initialTokenUsage)
const [metrics, setMetrics] = useState<ResponseMetrics>(initialResponseMetrics)
const [error, setError]     = useState<string | undefined>(undefined)
```

### 6.3 Estructura de localStorage

```typescript
// Clave: "chat-history"
// Valor:
interface ChatHistoryStorage {
  messages: ChatMessageData[]
  usage: TokenUsage
  timestamp: number
}

// Clave: "saved-conversations"
// Valor: ConversationRecord[]
// Máximo: 20 registros, ordenados del más reciente al más antiguo
```

---

## 7. 🌐 API INTEGRATION

### 7.1 Contrato Cliente → API Route (`POST /api/chat`)

```typescript
// Request body (desde el cliente)
{
  messages: { role: 'user' | 'assistant', content: string }[]
}

// Response body (éxito)
{
  success: true
  content: string                    // Respuesta del modelo
  model: string                      // Modelo utilizado
  usage: {
    promptTokens: number
    completionTokens: number
    totalTokens: number
  }
}

// Response body (error)
{
  success: false
  error: string                      // Mensaje descriptivo
  code?: string                      // Código de error (opcional)
}
```

### 7.2 Contrato API Route → Groq API

```typescript
// POST https://api.groq.com/openai/v1/chat/completions
// Headers:
//   Authorization: Bearer ${process.env.GROQ_API_KEY}
//   Content-Type: application/json

// Request body:
{
  model: "qwen/qwen3.8-27b",        // Modelo verificado
  messages: [
    { role: "system", content: "..." },  // (opcional)
    { role: "user", content: "..." },
    { role: "assistant", content: "..." },
    { role: "user", content: "..." }
  ],
  max_tokens: 800
}

// Response de Groq:
{
  id: "chatcmpl-...",
  model: "qwen/qwen3.8-27b",
  choices: [{
    message: { role: "assistant", content: "..." }
  }],
  usage: {
    prompt_tokens: 50,
    completion_tokens: 100,
    total_tokens: 150
  }
}
```

### 7.3 Modelo confirmado

El modelo `qwen/qwen3.8-27b` fue verificado exitosamente en la fase de pruebas.

---

## 8. 🔄 FLUJO DE ENVÍO DE MENSAJE (DETALLADO)

```
1. Usuario escribe mensaje en MessageComposer
2. Presiona Enter o clic en botón enviar
3. ChatApp.sendMessage():
   a. setStatus('sending')
   b. Agrega mensaje del usuario a messages[]
   c. setStatus('waiting')
   d. Mide tiempo de inicio (performance.now())
   e. Envía fetch POST a /api/chat con todo el historial
4. API Route (/api/chat) recibe la petición
   a. Lee GROQ_API_KEY de process.env
   b. Envía fetch POST a api.groq.com con el historial
   c. Recibe respuesta
   d. Si hay error HTTP, extrae el mensaje de Groq y lo traduce a español
      mediante una tabla de patrones (rate limit → "Límite de velocidad...",
      model_not_found → "Modelo no disponible...", etc.)
   e. Devuelve { content, model, usage } al cliente o { success: false, error }
5. ChatApp recibe respuesta:
   a. Calcula responseTimeMs = performance.now() - inicio
   b. Calcula tokensPerSecond = completionTokens / (responseTimeMs / 1000)
   c. Acumula usage.promptTokens, usage.completionTokens, usage.totalTokens
   d. Agrega mensaje del assistant a messages[]
   e. Actualiza metrics { model, responseTimeMs, tokensPerSecond }
   f. setStatus('idle')
   g. (useEffect detecta cambio → persiste en localStorage)
6. En caso de error:
   a. setStatus('error')
   b. setError(mensaje descriptivo)
   c. (No se persiste en localStorage)
```

---

## 9. 📦 DEPENDENCIAS

### 9.1 Dependencias actuales del proyecto

| Paquete | Versión | Propósito |
|---|---|---|
| `next` | ^16.4.6 | Framework |
| `react` | ^19 | UI |
| `react-dom` | ^19 | DOM rendering |

### 9.2 Dependencias a instalar (desde referencia v0)

| Paquete | Versión | Propósito |
|---|---|---|
| `lucide-react` | ^1.16.0 | Iconos SVG |
| `class-variance-authority` | ^0.7.1 | Variants de componentes (shadcn) |
| `clsx` | ^2.1.1 | Clases condicionales |
| `tailwind-merge` | ^3.3.1 | Merge de clases Tailwind |
| `tw-animate-css` | ^1.4.0 | Animaciones CSS |
| `@tailwindcss/postcss` | ^4.3.3 | PostCSS plugin para Tailwind v4 |
| `tailwindcss` | ^4.3.3 | Framework CSS |

### 9.3 Dependencias excluidas (presentes en la referencia v0 pero no se instalarán)

| Paquete | Motivo de exclusión |
|---|---|
| ❌ `@base-ui/react` | Se reemplaza con botón HTML nativo + `class-variance-authority` |
| ❌ `shadcn` CLI | Solo necesario en desarrollo, no como runtime |
| ❌ `@vercel/analytics` | No requerido para el ejercicio |
| ❌ `postcss` | Tailwind v4 lo incluye como dependencia |

---

## 10. 📋 PLAN DE IMPLEMENTACIÓN POR FASES

### 🔴 FASE 1 — Migración de componentes UI (~30 min)

**Objetivo:** Copiar todos los componentes desde la referencia v0 al proyecto actual y verificar que compilan.

| # | Tarea | Archivos involucrados |
|---|---|---|
| 1.1 | Crear `lib/utils.ts` con función `cn()` | `src/lib/utils.ts` |
| 1.2 | Crear `lib/chat-types.ts` con tipos compartidos | `src/lib/chat-types.ts` |
| 1.3 | Crear `components/ui/button.tsx` (adaptado sin `@base-ui`) | `src/components/ui/button.tsx` |
| 1.4 | Crear componentes de chat (copia estructural) | `src/components/chat/*` |
| 1.5 | Actualizar `app/globals.css` | `src/app/globals.css` |
| 1.6 | Actualizar `app/layout.tsx` | `src/app/layout.tsx` |
| 1.7 | Actualizar `app/page.tsx` | `src/app/page.tsx` |
| 1.8 | Copiar assets públicos (iconos, placeholders) desde referencia | `public/*` |
| 1.9 | Instalar dependencias | `npm install lucide-react class-variance-authority clsx tailwind-merge tw-animate-css` |
| 1.10 | Verificar que el servidor compila y arranca | `npm run dev` |

### 🔴 FASE 2 — Integración API Route /api/chat (~20 min)

**Objetivo:** Implementar el endpoint del lado servidor que llama a Groq.

| # | Tarea | Archivos involucrados |
|---|---|---|
| 2.1 | Crear `app/api/chat/route.ts` con método POST | `src/app/api/chat/route.ts` |
| 2.2 | Leer `GROQ_API_KEY` de `process.env` | (ya probado con test-groq ✅) |
| 2.3 | Construir body de la petición con el historial de mensajes | |
| 2.4 | Llamar a Groq con `fetch` nativo | |
| 2.5 | Parsear respuesta y devolver JSON al cliente | |
| 2.6 | Manejar errores HTTP (400, 401, 429, 502) con mensajes descriptivos | |

### 🔴 FASE 3 — Lógica del ChatApp (~40 min)

**Objetivo:** Implementar la lógica completa del chat en el cliente.

| # | Tarea | Archivos involucrados |
|---|---|---|
| 3.1 | Reemplazar state placeholder con `useState` real | `chat-app.tsx` |
| 3.2 | Implementar `sendMessage()` con `fetch` a `/api/chat` | `chat-app.tsx` |
| 3.3 | Manejar transiciones de `status` (idle → sending → waiting → idle/error) | `chat-app.tsx` |
| 3.4 | Conectar `MessageComposer.onSubmit` → `sendMessage` | `chat-app.tsx` |
| 3.5 | Conectar `ErrorMessage.onRetry` → reenviar último mensaje | `chat-app.tsx` |
| 3.6 | Conectar `ClearConversationButton.onClear` → limpiar estado | `chat-app.tsx` |
| 3.7 | Conectar métricas reales a `TokenUsagePanel` | `chat-app.tsx` |
| 3.8 | Conectar `ChatContainer.onSelectSuggestion` → rellenar draft | `chat-app.tsx` |

### 🟡 FASE 4 — Persistencia localStorage (~15 min)

**Objetivo:** Guardar y restaurar la conversación automáticamente.

| # | Tarea | Archivos involucrados |
|---|---|---|
| 4.1 | Implementar `useEffect` que persista `messages` y `usage` en la clave `chat-history` | `chat-app.tsx` |
| 4.2 | Implementar `useEffect` que restaure datos desde `chat-history` al montar | `chat-app.tsx` |
| 4.3 | Guardar conversaciones iniciadas en la clave `saved-conversations` al comenzar una nueva | `chat-app.tsx` |
| 4.4 | Conservar como máximo 20 registros anteriores con título, extracto, mensajes, uso y timestamp | `chat-app.tsx` |
| 4.5 | Permitir cargar una conversación anterior y guardar la conversación activa antes de sustituirla | `chat-app.tsx`, `app-sidebar.tsx` |
| 4.6 | Manejar localStorage lleno, datos corruptos o ausentes | `chat-app.tsx` |

### 🟡 FASE 5 — Tokens y métricas acumuladas (~15 min)

**Objetivo:** Cálculo y visualización correcta de métricas.

| # | Tarea | Archivos involucrados |
|---|---|---|
| 5.1 | Acumular `promptTokens`, `completionTokens`, `totalTokens` por respuesta | `chat-app.tsx` |
| 5.2 | Calcular `responseTimeMs` con `performance.now()` | `chat-app.tsx` |
| 5.3 | Calcular `tokensPerSecond` (completionTokens / tiempo en segundos) | `chat-app.tsx` |
| 5.4 | Persistir `usage` acumulado en localStorage | `chat-app.tsx` |

### 🟢 FASE 6 — Refinamiento y pruebas (~15 min)

**Objetivo:** Pulir detalles y asegurar calidad.

| # | Tarea | Archivos involucrados |
|---|---|---|
| 6.1 | Verificar que `ignoreBuildErrors: true` está desactivado | `next.config.ts` |
| 6.2 | Probar flujo completo (enviar → recibir → persistir → recargar) | Manual |
| 6.3 | Probar errores (API Key inválida, red caída, modelo no disponible) | Manual |
| 6.4 | Probar responsive (mobile / tablet / desktop) | Manual |
| 6.5 | Verificar accesibilidad (aria-labels, roles, lectores de pantalla) | Manual |
| 6.6 | Traducir errores de Groq (inglés → español) con tabla de patrones y fallback | `route.ts` |

**Tiempo total estimado:** ~2 h 15 min

---

## 11. ✅ CRITERIOS DE EVALUACIÓN

| Criterio | Cómo se verifica |
|---|---|
| Chat con IA funcional | Enviar mensaje → recibe respuesta del modelo |
| React con TypeScript | Todos los archivos `.tsx`, tipado estricto sin `any` |
| `useState` implementado | Estado de `messages`, `status`, `usage`, `metrics` |
| `useEffect` implementado | Persistencia en localStorage y restauración al iniciar |
| Fetch con async/await | Llamada a `/api/chat` desde el cliente y a Groq desde el servidor |
| API de Groq | Endpoint configurado y funcional (verificado con test-groq) |
| Gestión de tokens | Prompt, completion y total visibles y acumulados correctamente |
| Métrica adicional | `responseTimeMs` y `tokensPerSecond` visibles en el panel |
| localStorage | Al recargar la página, la conversación y métricas persisten |
| Conversaciones anteriores | Al iniciar otra conversación se guarda un registro visible en el sidebar y puede restaurarse |
| Gestión de errores | Mensaje de error visual con botón de reintentar |
| Estado de carga | Indicador "pensando" visible mientras se espera la respuesta |

---

## 12. ⚠️ RIESGOS Y DECISIONES TÉCNICAS

### 12.1 Riesgos identificados

| Riesgo | Impacto | Mitigación |
|---|---|---|
| `@base-ui/react` no compatible con React 19 | 🔴 Alto | Usar button HTML nativo + `class-variance-authority` (ya decidido) |
| Tailwind v4 cambia sintaxis respecto a v3 | 🟡 Medio | Guiarse por la documentación oficial de Tailwind v4 |
| Modelo `qwen/qwen3.8-27b` puede no estar siempre disponible | 🟡 Medio | Usar el modelo verificado; tener un fallback planeado |
| El historial largo puede exceder límite de tokens del modelo | 🟡 Medio | Limitar `max_tokens` a 800 y considerar truncamiento futuro |
| El plan de Groq puede imponer un límite OTPM de 1000 | 🟡 Medio | Solicitar 800 tokens de salida y mostrar un mensaje específico ante respuestas 429 |

### 12.2 Decisiones técnicas ya tomadas

| Decisión | Justificación |
|---|---|
| ✅ Usar `qwen/qwen3.8-27b` como modelo de IA | Verificado exitosamente contra la API de Groq |
| ✅ API Route en servidor para llamar a Groq | La API Key nunca se expone al cliente |
| ❌ No usar `@base-ui/react` | El botón se implementa con HTML nativo + `cva` |
| ❌ No usar SDK de Groq | Requisito explícito: usar `fetch` nativo |
| ✅ Copiar componentes de la referencia v0 y adaptarlos | Ahorra tiempo de diseño y mantiene calidad visual |
| ✅ Usar `npm` en lugar de `pnpm` | El proyecto actual ya usa npm |

---

## 13. 📝 NOTAS ADICIONALES

- El proyecto actual usa **npm** (no pnpm). La referencia v0 usa **pnpm**. Las dependencias se migrarán a npm.
- El archivo `AGENTS.md` contiene reglas específicas para Next.js 16. Revisarlo antes de escribir código nuevo.
- El endpoint `test-groq` ya existe y funciona. Puede eliminarse opcionalmente al finalizar la implementación.
- `next.config.ts` (TypeScript) vs `next.config.mjs` (JavaScript): el proyecto actual usa `.ts`, se mantiene así.
- Los estilos de la referencia usan **OKLCH** para los colores del tema. Es un formato de color moderno que Tailwind v4 soporta.
- No se requiere ruta `/api/test-groq` en producción; es solo para verificación de conectividad.

---

## 14. 📦 INVENTARIO DE COMPONENTES DE LA REFERENCIA V0

### 14.1 Componentes que se copian tal cual (sin cambios)

| # | Componente | Archivo origen (v0) | Archivo destino |
|---|---|---|---|
| 1 | `lib/chat-types.ts` | `lib/chat-types.ts` | `src/lib/chat-types.ts` |
| 2 | `lib/utils.ts` | `lib/utils.ts` | `src/lib/utils.ts` |
| 3 | `ChatMessage` + `AssistantAvatar` | `components/chat/chat-message.tsx` | `src/components/chat/chat-message.tsx` |
| 4 | `ChatContainer` | `components/chat/chat-container.tsx` | `src/components/chat/chat-container.tsx` |
| 5 | `ChatHeader` | `components/chat/chat-header.tsx` | `src/components/chat/chat-header.tsx` |
| 6 | `EmptyChatState` | `components/chat/empty-chat-state.tsx` | `src/components/chat/empty-chat-state.tsx` |
| 7 | `ErrorMessage` | `components/chat/error-message.tsx` | `src/components/chat/error-message.tsx` |
| 8 | `LoadingIndicator` | `components/chat/loading-indicator.tsx` | `src/components/chat/loading-indicator.tsx` |
| 9 | `MessageComposer` | `components/chat/message-composer.tsx` | `src/components/chat/message-composer.tsx` |
| 10 | `ClearConversationButton` | `components/chat/clear-conversation-button.tsx` | `src/components/chat/clear-conversation-button.tsx` |
| 11 | `MetricCard` | `components/chat/metric-card.tsx` | `src/components/chat/metric-card.tsx` |
| 12 | `TokenUsagePanel` | `components/chat/token-usage-panel.tsx` | `src/components/chat/token-usage-panel.tsx` |
| 13 | `AppSidebar` | `components/chat/app-sidebar.tsx` | `src/components/chat/app-sidebar.tsx` |
| 14 | `globals.css` (tema shadcn) | `app/globals.css` | `src/app/globals.css` |
| 15 | `layout.tsx` (metadatos) | `app/layout.tsx` | `src/app/layout.tsx` |
| 16 | `page.tsx` (página única) | `app/page.tsx` | `src/app/page.tsx` |

### 14.2 Componentes que requieren adaptación

| # | Componente | Cambio necesario | Por qué |
|---|---|---|---|
| 1 | `components/ui/button.tsx` | Reemplazar `import { Button as ButtonPrimitive } from '@base-ui/react/button'` por `<button>` HTML nativo manteniendo `cva` para variants | `@base-ui/react` **no se instala** por posible incompatibilidad con React 19 y peso innecesario. El sistema de variants (`default`, `outline`, `ghost`, `destructive`, `link`, `icon`, `xs`, `sm`, `lg`) se mantiene con `class-variance-authority` |
| 2 | `app/layout.tsx` | Eliminar import y uso de `@vercel/analytics` | No necesario para el ejercicio |
| 3 | `public/` (assets) | Copiar iconos y placeholders desde la referencia | La referencia incluye: `apple-icon.png`, `icon-dark-32x32.png`, `icon-light-32x32.png`, `icon.svg`, `placeholder-logo.png`, `placeholder-logo.svg`, `placeholder-user.jpg`, `placeholder.jpg`, `placeholder.svg` |

### 14.3 Componentes que se crean desde cero (no existen en la referencia v0)

| # | Componente | Archivo | Descripción |
|---|---|---|---|
| 1 | `app/api/chat/route.ts` | `src/app/api/chat/route.ts` | API Route POST que recibe el historial, llama a Groq y devuelve la respuesta. No existe ni siquiera como esqueleto en la referencia |
| 2 | `ChatApp` funcional | `src/components/chat/chat-app.tsx` | La referencia tiene una **versión placeholder** con datos hardcodeados (messages = `[]`, status = `'idle'`, usage/metrics iniciales). **No hay lógica real**: ni `useState` dinámico, ni `sendMessage()`, ni `useEffect`, ni conexión a `fetch`. Hay que reescribir completamente |

### 14.4 Estado de la lógica en la referencia v0 (lo que NO existe)

| Funcionalidad | En referencia v0 |
|---|---|
| `useState` con valores reales | ❌ Placeholder hardcodeado (`const messages: ChatMessageData[] = []`) |
| `sendMessage()` con fetch | ❌ No existe |
| `useEffect` | ❌ No existe en ningún componente |
| Llamada a API Route `/api/chat` | ❌ No existe la ruta |
| Cálculo de `responseTimeMs` | ❌ No existe |
| Cálculo de `tokensPerSecond` | ❌ No existe |
| Acumulación de tokens | ❌ No existe |
| Persistencia en localStorage | ❌ No existe |
| Restauración desde localStorage | ❌ No existe |
| Conexión `onSubmit` → sendMessage | ❌ Suelto (no conectado) |
| Conexión `onRetry` → reenviar | ❌ Suelto (no conectado) |
| Conexión `onClear` → reset | ❌ Suelto (no conectado) |
| Conexión `onSelectSuggestion` | ❌ Suelto (no conectado) |

---

## 15. 🔄 INTERACCIONES DEL SISTEMA (DETALLADO)

### 15.1 Enviar mensaje

```
[MessageComposer]
  1. Usuario escribe en textarea
  2. Presiona Enter (sin Shift) o clic en botón ArrowUp
  3. handleSubmit() previene submit por defecto
  4. Si canSend (value.trim().length > 0 && !busy):
     → onSubmit?.()

[ChatApp]
  5. sendMessage(mensaje):
     a. setStatus('sending')
     b. setMessages(prev => [...prev, { id, role:'user', content: mensaje }])
     c. setDraft('')
     d. setStatus('waiting')
     e. const inicio = performance.now()
     f. fetch POST /api/chat con body: { messages: historialCompleto }
     g. const respuesta = await response.json()
     h. const responseTimeMs = performance.now() - inicio

[API Route /api/chat]
  6. POST request llega al servidor
     a. Lee process.env.GROQ_API_KEY
     b. Construye body para Groq:
        { model: "qwen/qwen3.8-27b", messages: [...], max_tokens: 800 }
     c. fetch POST https://api.groq.com/openai/v1/chat/completions
        Headers: { Authorization: `Bearer ${apiKey}`, Content-Type: 'application/json' }
     d. Responde con:
        { success: true, content, model, usage: { promptTokens, completionTokens, totalTokens } }
        O error: { success: false, error, code }

[ChatApp - continuación]
  7. if (respuesta.success):
     a. tokensPerSecond = respuesta.usage.completionTokens / (responseTimeMs / 1000)
     b. setUsage(prev => ({
          promptTokens: prev.promptTokens + respuesta.usage.promptTokens,
          completionTokens: prev.completionTokens + respuesta.usage.completionTokens,
          totalTokens: prev.totalTokens + respuesta.usage.totalTokens
        }))
     c. setMetrics({
          model: respuesta.model,
          responseTimeMs,
          tokensPerSecond
        })
     d. setMessages(prev => [...prev, {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: respuesta.content
        }])
     e. setStatus('idle')

  8. if (respuesta.error):
     a. setStatus('error')
     b. setError(respuesta.error)
     c. NO se persiste en localStorage

[Re-render automático]
  9. ChatContainer se actualiza con nuevos mensajes
  10. TokenUsagePanel se actualiza con nuevas métricas
  11. LoadingIndicator se oculta (status !== 'waiting')
```

### 15.2 Reintentar tras error

```
1. ErrorMessage muestra mensaje de error + botón "Reintentar"
2. Usuario hace clic en "Reintentar"
3. ChatApp.onRetry():
   a. Reenvía el último mensaje del usuario (sendMessage con ese contenido)
   b. Opcionalmente elimina el mensaje de error y deja solo el último user message
   c. Sigue el mismo flujo que 15.1 desde el paso 5
```

### 15.3 Limpiar conversación

```
1. ChatHeader.render() muestra ClearConversationButton
2. Usuario hace clic
3. ChatApp.onClear():
   a. setMessages([])
   b. setUsage(initialTokenUsage)
   c. setMetrics(initialResponseMetrics)
   d. setStatus('idle')
   e. setError(undefined)
   f. localStorage.removeItem('chat-history')
```

### 15.4 Persistencia automática (useEffect)

```
[Carga inicial - useEffect #1]
  1. Al montar ChatApp:
     a. const stored = localStorage.getItem('chat-history')
     b. if (stored):
        try {
          const parsed = JSON.parse(stored)
          setMessages(parsed.messages)
          setUsage(parsed.usage)
        } catch {
          // Datos corruptos → ignorar y empezar de cero
          localStorage.removeItem('chat-history')
        }

[Guardado automático - useEffect #2]
  2. Cada que messages o usage cambien (y status !== 'error'):
     a. localStorage.setItem('chat-history', JSON.stringify({
          messages,
          usage,
          timestamp: Date.now()
        }))
     b. En caso de error de escritura (localStorage lleno):
        - Capturar excepción
        - No interrumpir la experiencia del usuario
```

### 15.5 Sugerencias de mensajes iniciales

```
1. EmptyChatState renderiza 4 sugerencias hardcodeadas
2. Usuario hace clic en una sugerencia
3. ChatApp.onSelectSuggestion(texto):
   a. setDraft(texto)  → MessageComposer se rellena automáticamente
   b. El usuario puede editar antes de enviar
4. Las 4 sugerencias:
   - "Explícame un concepto complejo de forma sencilla."
   - "Ayúdame a organizar mis ideas."
   - "Resume un texto."
   - "Dame ideas para un proyecto."
```

---

## 16. 🎨 AJUSTES VISUALES RESPECTO A LA REFERENCIA V0

### 16.1 Resumen visual

| Aspecto | Referencia v0 | Proyecto actual | Acción |
|---|---|---|---|
| Tema CSS | Tema shadcn completo (OKLCH, dark mode, 50+ variables) | Tema mínimo (5 variables CSS, sin dark mode) | 🔴 Reemplazar `globals.css` |
| Layout | Metadata completa, fuentes Geist, viewport, iconos | Metadata genérica "Create Next App" | 🔴 Actualizar `layout.tsx` |
| Página principal | `<ChatApp />` simple | Landing page de template con logo Next.js | 🔴 Reemplazar `page.tsx` |
| Botones | Button con 6 variants + 6 tamaños + iconos | No existe | 🔴 Crear `button.tsx` (adaptado) |
| Iconos | lucide-react (Sparkles, Menu, ArrowUp, etc.) | No existen | 🔴 Instalar dependencia + copiar componentes |
| Animaciones | bounce, pulse, spin con tw-animate-css | No existen | 🔴 Instalar dependencia |
| Assets públicos | 9 archivos (iconos, logos, placeholder) | No existen | 🟡 Copiar desde referencia |
| Responsive | Sidebar mobile/desktop, métricas compact/sidebar | No existe | 🟡 Se resuelve al copiar componentes |

### 16.2 Cambios específicos en button.tsx (única adaptación estructural)

```typescript
// REFERENCIA v0 (USA @base-ui/react):
import { Button as ButtonPrimitive } from '@base-ui/react/button'
// ❌ No se puede usar porque @base-ui/react no se instala

// ADAPTACIÓN (usa <button> nativo + cva):
// Mantener: buttonVariants con todas las variants y sizes
// Cambiar: el wrapper para que renderice <button> nativo
//   con las clases generadas por cva()
// Conservar: todas las variants (default, outline, secondary, ghost, destructive, link)
//   y todos los sizes (default, xs, sm, lg, icon, icon-xs, icon-sm, icon-lg)
```

---

## 17. 📊 RESUMEN COMPARATIVO: REFERENCIA VS. META

```
┌──────────────────────────────────────────────────────────────────────────────┐
│                    ESTADO ACTUAL vs. ESTADO META (spec.md)                    │
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Proyecto actual:     template create-next-app (página default + un endpoint)│
│  + endpoint test-groq (creado y verificado ✅ el 2026-11-27)                 │
│                                                                              │
│  Lo que ya funciona:                                                         │
│  ┌──────────────────────────────────────────────────────────────────────┐    │
│  │ ✅ Servidor Next.js 16 arranca sin errores                           │    │
│  │ ✅ Endpoint /api/test-groq funcional y verificado contra Groq        │    │
│  │ ✅ GROQ_API_KEY configurada en .env                                  │    │
│  └──────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│  Lo que aporta la referencia v0 (reutilizable):                              │
│  ┌──────────────────────────────────────────────────────────────────────┐    │
│  │ 📦 13 archivos de componentes visuales listos para copiar             │    │
│  │ 📦 Tema shadcn completo (globals.css, ~200 líneas)                    │    │
│  │ 📦 Layout con metadatos, fuentes, viewport                            │    │
│  │ 📦 9 assets públicos (iconos, placeholders)                           │    │
│  └──────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│  Lo que hay que implementar desde cero (no existe en referencia v0 ni actual):│
│  ┌──────────────────────────────────────────────────────────────────────┐    │
│  │ 🆕 app/api/chat/route.ts    → Endpoint POST que llama a Groq         │    │
│  │ 🆕 chat-app.tsx funcional   → useState, useEffect, fetch, callbacks  │    │
│  │ 🆕 button.tsx adaptado      → Sin @base-ui, con <button> nativo      │    │
│  └──────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
└──────────────────────────────────────────────────────────────────────────────┘
```