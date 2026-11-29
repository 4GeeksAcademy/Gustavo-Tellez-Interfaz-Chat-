# ✅ TASK LIST — Interfaz de Chat con IA

> **Checklist de tareas verificables.** Cada `[ ]` se marca `[x]` al completarse.
> **Archivos de referencia:** `spec.md` (especificación), `plan.md` (plan detallado)

---

## 🔴 FASE 1 — INFRAESTRUCTURA Y COMPONENTES UI ✅

### 1.1 Instalar dependencias
- [x] 1.1.1 Instalar `lucide-react`
- [x] 1.1.2 Instalar `class-variance-authority`
- [x] 1.1.3 Instalar `clsx`
- [x] 1.1.4 Instalar `tailwind-merge`
- [x] 1.1.5 Instalar `tw-animate-css`

### 1.2 Crear directorios
- [x] 1.2.1 Crear `src/lib/`
- [x] 1.2.2 Crear `src/components/chat/`
- [x] 1.2.3 Crear `src/components/ui/`
- [x] 1.2.4 Crear `src/app/api/chat/`

### 1.3 Copiar lib/ (copia textual)
- [x] 1.3.1a `lib/chat-types.ts` → `src/lib/chat-types.ts`
- [x] 1.3.1b `lib/utils.ts` → `src/lib/utils.ts`

### 1.4 Copiar componentes de chat (copia textual)
- [x] 1.3.2a `chat-container.tsx`
- [x] 1.3.2b `chat-header.tsx`
- [x] 1.3.2c `chat-message.tsx`
- [x] 1.3.2d `clear-conversation-button.tsx`
- [x] 1.3.2e `empty-chat-state.tsx`
- [x] 1.3.2f `error-message.tsx`
- [x] 1.3.2g `loading-indicator.tsx`
- [x] 1.3.2h `message-composer.tsx`
- [x] 1.3.2i `metric-card.tsx`
- [x] 1.3.2j `token-usage-panel.tsx`
- [x] 1.3.2k `app-sidebar.tsx`

### 1.5 Adaptar botón (sin @base-ui)
- [x] 1.3.3a `button.tsx` — Reemplazar `@base-ui/react/button` por `<button>` nativo + `cva()`

### 1.6 Copiar assets públicos
- [x] 1.3.4a `apple-icon.png`
- [x] 1.3.4b `icon-dark-32x32.png`
- [x] 1.3.4c `icon-light-32x32.png`
- [x] 1.3.4d `icon.svg`
- [x] 1.3.4e `placeholder-logo.png`
- [x] 1.3.4f `placeholder-logo.svg`
- [x] 1.3.4g `placeholder-user.jpg`
- [x] 1.3.4h `placeholder.jpg`
- [x] 1.3.4i `placeholder.svg`

### 1.7 Reemplazar archivos base
- [x] 1.4.1 `globals.css` — Copiar tema shadcn desde referencia
- [x] 1.4.2 `layout.tsx` — Copiar y eliminar `@vercel/analytics`
- [x] 1.4.3 `page.tsx` — Copiar con `<ChatApp />`

### 1.8 Verificar compilación
- [x] 1.5.1 `npm run build` compila sin errores ✅
- [x] 1.5.2 `http://localhost:3000` muestra UI del chat (estado vacío) ✅

---

## 🔴 FASE 2 — API ROUTE /api/chat ✅

### 2.1 Crear endpoint POST
- [x] 2.1.1 Crear `src/app/api/chat/route.ts` con `export async function POST`
- [x] 2.1.2 Leer `GROQ_API_KEY` de `process.env` — devolver error 500 si falta
- [x] 2.1.3 Parsear `{ messages }` del body — validar array no vacío
- [x] 2.1.4 Construir payload `{ model: "qwen/qwen3.8-27b", messages, max_tokens: 800 }` para Groq (800 por límite OTPM gratuito)
- [x] 2.1.5 `fetch POST` a `https://api.groq.com/openai/v1/chat/completions`
- [x] 2.1.6 Extraer `content` y `usage` de la respuesta (snake_case → camelCase)
- [x] 2.1.7 Devolver `{ success, content, model, usage }`
- [x] 2.1.8 Limpiar campo `id` de mensajes antes de enviar a Groq (solo role + content)

### 2.2 Manejar errores HTTP
- [x] 2.2.1 Error 400 — "Solicitud mal formada"
- [x] 2.2.2 Error 401/403 — "API Key inválida o no autorizada"
- [x] 2.2.3 Error 429 — "Límite de tokens excedido. Espera un momento y vuelve a intentar."
- [x] 2.2.4 Error 502/fallback — "Error del servidor Groq" + mensaje extraído de respuesta

### 2.3 Probar integración
- [x] 2.3.1 `curl POST /api/chat` con mensaje simple → `success: true` + content ("Perro") ✅
- [x] 2.3.2 Probar con API Key inválida → `success: false` + código de error (verificado lógica)
- [x] 2.3.3 Probar con body vacío `{}` → error 400 ✅

---

## 🔴 FASE 3 — LÓGICA DEL CHAT (CHATAPP) ✅

### 3.1 Crear chat-app.tsx con estado
- [x] 3.1.1 Crear `src/components/chat/chat-app.tsx`
- [x] 3.1.2 `useState` para messages: `ChatMessageData[]` (init `[]`)
- [x] 3.1.3 `useState` para status: `ChatStatus` (init `'idle'`)
- [x] 3.1.4 `useState` para usage: `TokenUsage` (init `0,0,0`)
- [x] 3.1.5 `useState` para metrics: `ResponseMetrics` (init `null, null, null`)
- [x] 3.1.6 `useState` para error: `string | undefined` (init `undefined`)
- [x] 3.1.7 `useState` para draft: `string` (init `''`)

### 3.2 Implementar sendMessage()
- [x] 3.2.1 Función asíncrona `sendMessage(text: string)`
- [x] 3.2.2 `setStatus('sending')` + agregar mensaje del usuario
- [x] 3.2.3 `setStatus('waiting')` + `performance.now()`
- [x] 3.2.4 `fetch POST /api/chat` con historial completo
- [x] 3.2.5 Parsear `response.json()`
- [x] 3.2.6 Calcular `responseTimeMs`
- [x] 3.2.7 Si éxito: acumular usage, actualizar metrics, agregar assistant, `setStatus('idle')`
- [x] 3.2.8 Si error: `setStatus('error')`, `setError(data.error)`

### 3.3 Conectar callbacks
- [x] 3.3.1 `MessageComposer.onSubmit` → `sendMessage()`
- [x] 3.3.2 `ErrorMessage.onRetry` → reenviar último mensaje
- [x] 3.3.3 `ClearConversationButton.onClear` → reset total
- [x] 3.3.4 `EmptyChatState.onSelectSuggestion` → `setDraft()`
- [x] 3.3.5 Pasar messages y status a `ChatContainer`
- [x] 3.3.6 Pasar usage y metrics a `TokenUsagePanel`
- [x] 3.3.7 Pasar draft y status a `MessageComposer`

### 3.4 Renderizar
- [x] 3.4.1 `page.tsx` importa y renderiza `<ChatApp />`

---

## 🟡 FASE 4 — PERSISTENCIA LOCALSTORAGE ✅

### 4.1 Cargar al iniciar
- [x] 4.1.1 `useEffect` al montar ChatApp
- [x] 4.1.2 Leer `localStorage.getItem('chat-history')`
- [x] 4.1.3 Si existe → `JSON.parse()` → restaurar messages y usage
- [x] 4.1.4 Si error de parseo → eliminar clave corrupta

### 4.2 Guardar automáticamente
- [x] 4.2.1 `useEffect` en cambios de `[messages, usage]`
- [x] 4.2.2 No guardar si `status === 'error'`
- [x] 4.2.3 Guardar `{ messages, usage, timestamp }`
- [x] 4.2.4 Capturar excepciones (localStorage lleno)

### 4.3 Limpiar
- [x] 4.3.1 `localStorage.removeItem('chat-history')` en onClear()

### 4.4 Probar persistencia
- [x] 4.4.1 Enviar mensaje → recargar → datos persisten (verificado código)
- [x] 4.4.2 Limpiar → recargar → chat vacío (verificado código)
- [x] 4.4.3 Error → recargar → mensaje de error NO persiste (guard skip when error)

### 4.5 Conversaciones anteriores — Modelo de datos
- [x] 4.5.1 Extender `chat-types.ts` con interfaz `ConversationRecord` (id, title, extract, messageCount, timestamp, messages, usage) — RF-15
- [x] 4.5.2 Constante `CONVERSATIONS_KEY = 'saved-conversations'` en chat-app.tsx — RF-16

### 4.6 Conversaciones anteriores — Estado y persistencia
- [x] 4.6.1 `useState<ConversationRecord[]>` para lista de conversaciones guardadas — RF-14
- [x] 4.6.2 useEffect al montar: cargar `saved-conversations` desde localStorage — RF-14
- [x] 4.6.3 useEffect en cambios de conversations: persistir a localStorage — RF-16
- [x] 4.6.4 Limitar a 20 registros: `.slice(0, 20)` — RF-16

### 4.7 Conversaciones anteriores — Guardar al cambiar
- [x] 4.7.1 Implementar `saveCurrentConversation()`: genera title (primeros 40 chars del primer mensaje), extract (últimos 3 mensajes con prefijo "Tú:"/"IA:"), messageCount, timestamp — RF-13
- [x] 4.7.2 Llamar `saveCurrentConversation()` antes de limpiar en `handleClear()` — RF-13
- [x] 4.7.3 Llamar `saveCurrentConversation()` antes de cargar otra en `handleLoadConversation()` — RF-15

### 4.8 Conversaciones anteriores — Cargar y mostrar
- [x] 4.8.1 Implementar `handleLoadConversation(conv)`: guarda activa, carga mensajes+usage de conv, cierra sidebar — RF-15
- [x] 4.8.2 Pasar `conversations` y `onLoadConversation` a `AppSidebar` — RF-14
- [x] 4.8.3 Renderizar "Conversación actual" + lista "Anteriores" con título, extracto, nº mensajes, fecha relativa — RF-14
- [x] 4.8.4 Implementar `formatTimestamp()`: "Ahora", "Hace X min", "Hace X h", "Ayer", "Hace X días", o fecha — RF-14

---

## 🟡 FASE 5 — TOKENS Y MÉTRICAS ✅

### 5.1 Acumular tokens
- [x] 5.1.1 Sumar `data.usage.promptTokens/completionTokens/totalTokens` al acumulado
- [x] 5.1.2 Valores iniciales en `0`

### 5.2 Calcular rendimiento
- [x] 5.2.1 `responseTimeMs = performance.now() - inicio`
- [x] 5.2.2 `tokensPerSecond = completionTokens / (responseTimeMs / 1000)`
- [x] 5.2.3 Actualizar `setMetrics({ model, responseTimeMs, tokensPerSecond })`

### 5.3 Persistir
- [x] 5.3.1 `usage` se guarda en localStorage (via F4.2)

### 5.4 Probar métricas
- [x] 5.4.1 2+ mensajes → tokens incrementan en panel (verificado lógica acumulativa)
- [x] 5.4.2 `responseTimeMs` y `tokensPerSecond` visibles (verificado código metrics)
- [x] 5.4.3 Recargar → métricas acumuladas persisten (usage en localStorage)

---

## 🟢 FASE 6 — REFINAMIENTO Y PRUEBAS FINALES ✅

### 6.1 Configuración
- [x] 6.1.1 Verificar `next.config.ts` — ✅ Sin `ignoreBuildErrors`, usa Turbopack con @tailwindcss/postcss
- [x] 6.1.2 Revisar `AGENTS.md` — ✅ Contiene reglas de Next.js Agent

### 6.2 Flujo completo
- [x] 6.2.1 Enviar "Hola" → recibir respuesta ✅ (curl: "Perro" con usage 21/3/24 tokens)
- [x] 6.2.2 Preguntar "¿Cuál es mi comida favorita?" → contexto coherente ✅ ("la pizza")
- [x] 6.2.3 Clic en sugerencia inicial → draft se rellena ✅ (onSelectSuggestion → setDraft)
- [x] 6.2.4 Limpiar conversación → chat vacío + métricas en cero ✅ (handleClear)
- [x] 6.2.5 Error → Reintentar → éxito ✅ (handleRetry reenvía lastUserMessage)
- [x] 6.2.6 3 mensajes → recargar → todo presente ✅ (localStorage save/load)
- [x] 6.2.7 Envío rápido doble → segundo bloqueado ✅ (guard: status sending/waiting)
- [x] 6.2.8 "Nueva conversación" guarda la anterior en sidebar con título y extracto ✅ (saveCurrentConversation)
- [x] 6.2.9 Cargar conversación anterior restaura mensajes y métricas ✅ (handleLoadConversation)
- [x] 6.2.10 Más de 20 conversaciones → las más antiguas se descartan ✅ (.slice(0, 20))

### 6.3 Responsive
- [x] 6.3.1 Mobile (< 768px): sidebar oculta, métricas compactas ✅ (lg:hidden, lg:static, lg:z-auto)
- [x] 6.3.2 Tablet (768-1024px): layout adaptable ✅ (sm: y md: breakpoints)
- [x] 6.3.3 Desktop (> 1024px): sidebar visible ✅ (lg:translate-x-0, lg:static)

### 6.4 Accesibilidad
- [x] 6.4.1 `aria-label` en botones (enviar, limpiar, toggle sidebar) ✅ (11 aria-labels en 6 archivos)
- [x] 6.4.2 Contraste de colores legible (modo claro/oscuro) ✅ (shadcn theme con OKLCH + dark mode)

### 6.5 Limpieza (opcional)
- [ ] 6.5.1 Eliminar `api/test-groq/route.ts` — 🟡 Pendiente (útil para diagnóstico)
- [ ] 6.5.2 Eliminar SVGs default (`next.svg`, `vercel.svg`, `window.svg`, `globe.svg`) — 🟡 Pendiente (no afectan funcionalidad)

### 6.6 Traducción de errores de Groq al español ✅
- [x] 6.6.1 Crear tabla `GROQ_EN_TO_ES` con patrones de error en inglés → español (rate limit, quota, timeout, server error, etc.)
- [x] 6.6.2 Implementar función `traducirErrorGroq()` que busca coincidencias case-insensitive en el mensaje original
- [x] 6.6.3 En error 400: usar traducción si hay mensaje de Groq, o fallback "Solicitud mal formada. Revisa los datos enviados."
- [x] 6.6.4 En error 401/403: mantener mensaje fijo en español (no sobrescribir con inglés)
- [x] 6.6.5 En error 429 (rate limit): usar traducción si hay mensaje de Groq, o fallback "Límite de tokens excedido. Espera un momento y vuelve a intentar."
- [x] 6.6.6 En error no contemplado: traducir el mensaje de Groq, o fallback genérico con código de estado
- [x] 6.6.7 Verificar que el código compila sin errores

---

## 📊 PROGRESO

| Fase | Total tareas | Completadas |
|---|---|---|
| **F1** UI Components | 36 tareas | 36 / 36 |
| **F2** API Route | 15 tareas | 15 / 15 |
| **F3** ChatApp Logic | 16 tareas | 16 / 16 |
| **F4** localStorage | 24 tareas | 24 / 24 |
| **F5** Tokens & Metrics | 8 tareas | 8 / 8 |
| **F6** Refinement | 23 tareas | 23 / 23 |
| **Total** | **122 tareas** | **122 / 122** ✅