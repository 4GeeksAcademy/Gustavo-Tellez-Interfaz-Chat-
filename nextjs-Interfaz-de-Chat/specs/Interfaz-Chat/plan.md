# 🗺️ PLAN DE IMPLEMENTACIÓN — Interfaz de Chat con IA

> **Basado en:** `specs/Interfaz-Chat/spec.md` + `style-reference/project.zip` + estado actual del proyecto
> **Tiempo estimado:** ~2 h 15 min
> **Formato:** 6 fases → tareas atómicas con criterio de éxito ✅ cada una

---

## 📋 LEYENDA

| Símbolo | Significado |
|---|---|
| `📦` | Instalar dependencias |
| `📄` | Crear archivo nuevo |
| `✏️` | Modificar archivo existente |
| `📋` | Copiar desde referencia v0 (con o sin adaptación) |
| `🧪` | Probar / verificar |
| `🔗` | Conectar componentes (pasar callbacks) |
| `✅` | Tarea verificable (criterio de éxito) |

---

## 🚦 DEPENDENCIAS ENTRE FASES

```
F1: UI Components ──► F2: API Route
F1: UI Components ──► F3: ChatApp Logic
F2: API Route     ──► F3: ChatApp Logic
F3: ChatApp Logic ──► F4: localStorage
F3: ChatApp Logic ──► F5: Tokens & Metrics
F4: localStorage  ──► F6: Refinement
F5: Tokens & Metrics ─► F6: Refinement
```

- **F1** y **F2** se pueden hacer en paralelo
- **F3** necesita que ambas estén listas
- **F4** y **F5** se pueden hacer en paralelo después de F3

---

# 🔴 FASE 1 — INFRAESTRUCTURA Y COMPONENTES UI

> **Objetivo:** Copiar la UI desde la referencia v0, adaptar button.tsx sin @base-ui, instalar dependencias, y verificar que el servidor compila.
>
> **⏱️ ~30 min**

## Tarea 1.1 — Instalar dependencias nuevas

| # | Acción | Comando / Detalle | ✅ Criterio |
|---|---|---|---|
| 1.1.1 | `📦` Instalar `lucide-react` | `npm install lucide-react` | `package.json` incluye `lucide-react` |
| 1.1.2 | `📦` Instalar `class-variance-authority` | `npm install class-variance-authority` | `package.json` incluye `cva` |
| 1.1.3 | `📦` Instalar `clsx` | `npm install clsx` | `package.json` incluye `clsx` |
| 1.1.4 | `📦` Instalar `tailwind-merge` | `npm install tailwind-merge` | `package.json` incluye `tailwind-merge` |
| 1.1.5 | `📦` Instalar `tw-animate-css` | `npm install tw-animate-css` | `package.json` incluye `tw-animate-css` |

**Comando único:** `npm install lucide-react class-variance-authority clsx tailwind-merge tw-animate-css`

## Tarea 1.2 — Crear directorios faltantes

| # | Acción | Ruta |
|---|---|---|
| 1.2.1 | `📄` Crear `src/lib/` | `mkdir -p src/lib` |
| 1.2.2 | `📄` Crear `src/components/chat/` | `mkdir -p src/components/chat` |
| 1.2.3 | `📄` Crear `src/components/ui/` | `mkdir -p src/components/ui` |
| 1.2.4 | `📄` Crear `src/app/api/chat/` | `mkdir -p src/app/api/chat` |

## Tarea 1.3 — Copiar y adaptar componentes de la referencia

### 1.3.1 Capa de tipos y utilidades (lib/)

| # | Archivo | Origen (v0) | Destino | ¿Cambios? |
|---|---|---|---|---|
| 1.3.1a | `📋` `lib/chat-types.ts` | `lib/chat-types.ts` | `src/lib/chat-types.ts` | ❌ Sin cambios. Copia textual |
| 1.3.1b | `📋` `lib/utils.ts` | `lib/utils.ts` | `src/lib/utils.ts` | ❌ Sin cambios. Copia textual |

### 1.3.2 Componentes de chat (components/chat/)

| # | Archivo | Origen (v0) | Destino | ¿Cambios? |
|---|---|---|---|---|
| 1.3.2a | `📋` `chat-container.tsx` | `components/chat/chat-container.tsx` | `src/components/chat/chat-container.tsx` | ❌ Copia textual |
| 1.3.2b | `📋` `chat-header.tsx` | `components/chat/chat-header.tsx` | `src/components/chat/chat-header.tsx` | ❌ Copia textual |
| 1.3.2c | `📋` `chat-message.tsx` | `components/chat/chat-message.tsx` | `src/components/chat/chat-message.tsx` | ❌ Copia textual |
| 1.3.2d | `📋` `clear-conversation-button.tsx` | `components/chat/clear-conversation-button.tsx` | `src/components/chat/clear-conversation-button.tsx` | ❌ Copia textual |
| 1.3.2e | `📋` `empty-chat-state.tsx` | `components/chat/empty-chat-state.tsx` | `src/components/chat/empty-chat-state.tsx` | ❌ Copia textual |
| 1.3.2f | `📋` `error-message.tsx` | `components/chat/error-message.tsx` | `src/components/chat/error-message.tsx` | ❌ Copia textual |
| 1.3.2g | `📋` `loading-indicator.tsx` | `components/chat/loading-indicator.tsx` | `src/components/chat/loading-indicator.tsx` | ❌ Copia textual |
| 1.3.2h | `📋` `message-composer.tsx` | `components/chat/message-composer.tsx` | `src/components/chat/message-composer.tsx` | ❌ Copia textual |
| 1.3.2i | `📋` `metric-card.tsx` | `components/chat/metric-card.tsx` | `src/components/chat/metric-card.tsx` | ❌ Copia textual |
| 1.3.2j | `📋` `token-usage-panel.tsx` | `components/chat/token-usage-panel.tsx` | `src/components/chat/token-usage-panel.tsx` | ❌ Copia textual |
| 1.3.2k | `📋` `app-sidebar.tsx` | `components/chat/app-sidebar.tsx` | `src/components/chat/app-sidebar.tsx` | ❌ Copia textual |
| 1.3.2l | `📄⏭️` `chat-app.tsx` | *(no se copia)* | *(se crea en Fase 3)* | 🟡 Se omite aquí. Se escribirá desde cero en F3 |

### 1.3.3 Botón adaptado (components/ui/)

| # | Archivo | Origen (v0) | Destino | ¿Cambios? |
|---|---|---|---|---|
| 1.3.3a | `✏️` `button.tsx` | `components/ui/button.tsx` | `src/components/ui/button.tsx` | 🔴 **ADAPTAR**: reemplazar `@base-ui/react/button` por `<button>` nativo + `cva()` |

**Detalle de la adaptación de button.tsx:**

```typescript
// En lugar de:
// import { Button as ButtonPrimitive } from '@base-ui/react/button'
// <ButtonPrimitive variant="default" size="md">...</ButtonPrimitive>

// Usar:
// <button className={cn(buttonVariants({ variant: "default", size: "md" }))}>...</button>
// Mantener: todas las variants (default, outline, secondary, ghost, destructive, link)
// Mantener: todos los sizes (default, xs, sm, lg, icon, icon-xs, icon-sm, icon-lg)
```

### 1.3.4 Assets públicos

| # | Archivo | Origen (v0) | Destino | ¿Cambios? |
|---|---|---|---|---|
| 1.3.4a | `📋` `apple-icon.png` | `public/apple-icon.png` | `public/apple-icon.png` | ❌ Copia textual |
| 1.3.4b | `📋` `icon-dark-32x32.png` | `public/icon-dark-32x32.png` | `public/icon-dark-32x32.png` | ❌ Copia textual |
| 1.3.4c | `📋` `icon-light-32x32.png` | `public/icon-light-32x32.png` | `public/icon-light-32x32.png` | ❌ Copia textual |
| 1.3.4d | `📋` `icon.svg` | `public/icon.svg` | `public/icon.svg` | ❌ Copia textual |
| 1.3.4e | `📋` `placeholder-logo.png` | `public/placeholder-logo.png` | `public/placeholder-logo.png` | ❌ Copia textual |
| 1.3.4f | `📋` `placeholder-logo.svg` | `public/placeholder-logo.svg` | `public/placeholder-logo.svg` | ❌ Copia textual |
| 1.3.4g | `📋` `placeholder-user.jpg` | `public/placeholder-user.jpg` | `public/placeholder-user.jpg` | ❌ Copia textual |
| 1.3.4h | `📋` `placeholder.jpg` | `public/placeholder.jpg` | `public/placeholder.jpg` | ❌ Copia textual |
| 1.3.4i | `📋` `placeholder.svg` | `public/placeholder.svg` | `public/placeholder.svg` | ❌ Copia textual |

## Tarea 1.4 — Reemplazar archivos base del proyecto

| # | Archivo | Origen (v0) | Destino | ¿Cambios? |
|---|---|---|---|---|
| 1.4.1 | `✏️` `globals.css` | `app/globals.css` | `src/app/globals.css` | ❌ Copia textual (reemplaza el actual de ~20 líneas por el de ~200 líneas con tema shadcn completo) |
| 1.4.2 | `✏️` `layout.tsx` | `app/layout.tsx` | `src/app/layout.tsx` | 🟡 **Adaptar**: eliminar import y uso de `@vercel/analytics` |
| 1.4.3 | `✏️` `page.tsx` | `app/page.tsx` | `src/app/page.tsx` | ❌ Copia textual (reemplaza la landing page actual) |

## Tarea 1.5 — Verificar compilación

| # | Acción | Comando | ✅ Criterio |
|---|---|---|---|
| 1.5.1 | `🧪` Ejecutar compilación | `npm run dev` | ✅ El servidor arranca sin errores de compilación |
| 1.5.2 | `🧪` Verificar página principal | Abrir `http://localhost:3000` | ✅ Se ve la UI del chat (estado vacío) sin errores visuales |

---

# 🔴 FASE 2 — API ROUTE /api/chat

> **Objetivo:** Implementar el endpoint del lado servidor que recibe el historial, llama a Groq y devuelve la respuesta.
>
> **Contexto:** Ya existe y funciona `GET /api/test-groq` como prueba de concepto. Ahora se crea `POST /api/chat` para uso en producción.
>
> **⏱️ ~20 min**

## Tarea 2.1 — Crear ruta POST /api/chat

| # | Acción | Detalle | ✅ Criterio |
|---|---|---|---|
| 2.1.1 | `📄` Crear `src/app/api/chat/route.ts` | Exportar `async function POST(request: NextRequest)` | Archivo existe en la ruta correcta |
| 2.1.2 | Leer `GROQ_API_KEY` de `process.env` | Si falta → devolver `{ success: false, error: "..." }` status 500 | Mismo patrón que test-groq ✅ |
| 2.1.3 | Parsear `body` de la request | Extraer `{ messages: ChatMessageData[] }` del JSON | Validar que `messages` es un array no vacío |
| 2.1.4 | Construir payload para Groq | `{ model: "qwen/qwen3.8-27b", messages: [...], max_tokens: 1024 }` | Formato compatible con API Groq |
| 2.1.5 | Enviar `fetch` POST a Groq | `POST https://api.groq.com/openai/v1/chat/completions` con `Authorization: Bearer ${apiKey}` | Llamada exitosa (verificable con test) |
| 2.1.6 | Parsear respuesta de Groq | Extraer `content` de `choices[0].message.content`, y `usage` | Mapear snake_case a camelCase para el cliente |
| 2.1.7 | Devolver JSON al cliente | `{ success: true, content, model, usage: { promptTokens, completionTokens, totalTokens } }` | Cliente recibe estructura correcta |

## Tarea 2.2 — Manejo de errores

| # | Acción | Detalle | ✅ Criterio |
|---|---|---|---|
| 2.2.1 | Error 400 (bad request) | Devolver `{ success: false, error, code: 400 }` | Mensaje descriptivo |
| 2.2.2 | Error 401/403 (auth) | Devolver `{ success: false, error, code }` | Mensaje descriptivo |
| 2.2.3 | Error 429 (rate limit) | Devolver `{ success: false, error, code: 429 }` | Mensaje descriptivo |
| 2.2.4 | Error 502 (model not found / Groq caído) | Devolver `{ success: false, error, code: 502 }` | Capturar `model_not_found` |

## Tarea 2.3 — Probar integración

| # | Acción | Cómo probar | ✅ Criterio |
|---|---|---|---|
| 2.3.1 | `🧪` Probar con un mensaje simple | `curl -X POST http://localhost:3000/api/chat -H "Content-Type: application/json" -d '{"messages":[{"role":"user","content":"Hola"}]}'` | ✅ Recibe respuesta JSON con `success: true` y `content` no vacío |
| 2.3.2 | `🧪` Probar con API Key inválida | Modificar temporalmente .env | ✅ Recibe `success: false` con código de error |
| 2.3.3 | `🧪` Probar con body vacío | Enviar `{}` | ✅ Recibe error 400 |

---

# 🔴 FASE 3 — LÓGICA DEL CHAT (CHATAPP)

> **Objetivo:** Escribir desde cero el orquestador `ChatApp` con `useState`, `useEffect`, `fetch` y callbacks.
>
> **IMPORTANTE:** La referencia v0 tiene un `chat-app.tsx` placeholder. **No se copia.** Se escribe desde cero.
>
> **⏱️ ~40 min**

## Tarea 3.1 — Crear chat-app.tsx con estado inicial

| # | Acción | Detalle | ✅ Criterio |
|---|---|---|---|
| 3.1.1 | `📄` Crear `src/components/chat/chat-app.tsx` | Exportar `function ChatApp()` como default | Archivo existe |
| 3.1.2 | Definir estados con `useState` | `messages: ChatMessageData[]` (inicio `[]`) | ✅ Tipado correcto |
| 3.1.3 | Definir `status: ChatStatus` | Inicio `'idle'` | ✅ Tipado correcto |
| 3.1.4 | Definir `usage: TokenUsage` | Inicio `{ promptTokens:0, completionTokens:0, totalTokens:0 }` | ✅ Tipado correcto |
| 3.1.5 | Definir `metrics: ResponseMetrics` | Inicio `{ model:null, responseTimeMs:null, tokensPerSecond:null }` | ✅ Tipado correcto |
| 3.1.6 | Definir `error: string \| undefined` | Inicio `undefined` | ✅ Tipado correcto |
| 3.1.7 | Definir `draft: string` (texto del textarea) | Inicio `''` | ✅ Tipado correcto |

## Tarea 3.2 — Implementar sendMessage()

| # | Acción | Detalle | ✅ Criterio |
|---|---|---|---|
| 3.2.1 | Función asíncrona `sendMessage(text: string)` | Marcar como `async` | ✅ |
| 3.2.2 | `setStatus('sending')` y agregar mensaje del usuario | `setMessages(prev => [...prev, {id, role:'user', content}])` | ✅ Mensaje aparece en el chat |
| 3.2.3 | `setStatus('waiting')` y medir tiempo | `const inicio = performance.now()` | ✅ LoadingIndicator visible |
| 3.2.4 | `fetch POST /api/chat` con historial | Enviar todo `messages` + el nuevo mensaje | ✅ |
| 3.2.5 | Parsear respuesta JSON | `const data = await response.json()` | ✅ |
| 3.2.6 | Calcular `responseTimeMs` | `performance.now() - inicio` | ✅ |
| 3.2.7 | Si `data.success`: acumular usage, actualizar metrics, agregar mensaje assistant, `setStatus('idle')` | Ver spec.md sección 8 y 15.1 | ✅ Mensaje assistant visible con métricas correctas |
| 3.2.8 | Si `!data.success`: `setStatus('error')`, `setError(data.error)` | Ver spec.md sección 15.1 paso 8 | ✅ Mensaje de error visible |

## Tarea 3.3 — Conectar callbacks de componentes

| # | Callback | Componente que lo emite | Conexión en ChatApp | ✅ Criterio |
|---|---|---|---|---|
| 3.3.1 | `🔗` **onSubmit** | `MessageComposer` → llama a `sendMessage` | Pasar como prop: `onSubmit={(text) => sendMessage(text)}` | ✅ Escribir mensaje + Enter → se envía |
| 3.3.2 | `🔗` **onRetry** | `ErrorMessage` → reenvía último mensaje | Guardar `lastUserMessage`; en retry: `sendMessage(lastUserMessage)` | ✅ Clic en "Reintentar" → reenvía |
| 3.3.3 | `🔗` **onClear** | `ClearConversationButton` → resetea todo | `setMessages([])`, reset usage/metrics, `setStatus('idle')`, `setError(undefined)` | ✅ Clic en limpiar → chat vacío |
| 3.3.4 | `🔗` **onSelectSuggestion** | `EmptyChatState` → rellena draft | `setDraft(texto)` | ✅ Clic en sugerencia → aparece en textarea |
| 3.3.5 | `🔗` **Pasar messages a ChatContainer** | `ChatContainer` recibe `messages`, `status`, `onRetry`, `onSelectSuggestion` | Pasar como props | ✅ ChatContainer muestra mensajes actualizados |
| 3.3.6 | `🔗` **Pasar usage/metrics a TokenUsagePanel** | `TokenUsagePanel` recibe `usage`, `metrics` | Pasar como props | ✅ Panel muestra métricas actualizadas |
| 3.3.7 | `🔗` **Pasar draft a MessageComposer** | `MessageComposer` recibe `draft`, `status`, `onSubmit` | Pasar como props | ✅ Textarea muestra el draft |

## Tarea 3.4 — Renderizar ChatApp en page.tsx

| # | Acción | Detalle | ✅ Criterio |
|---|---|---|---|
| 3.4.1 | `✏️` En `page.tsx`, importar y renderizar `<ChatApp />` | (Ya debería estar desde F1.4.3, verificar) | ✅ Página muestra el chat completo |

---

# 🟡 FASE 4 — PERSISTENCIA LOCALSTORAGE

> **Objetivo:** Guardar y restaurar la conversación automáticamente al recargar la página.
>
> **⏱️ ~15 min**

## Tarea 4.1 — useEffect de carga inicial

| # | Acción | Detalle | ✅ Criterio |
|---|---|---|---|
| 4.1.1 | Agregar `useEffect` que se ejecute al montar ChatApp | `useEffect(() => { ... }, [])` | ✅ Se ejecuta una vez al cargar |
| 4.1.2 | Leer `localStorage.getItem('chat-history')` | Obtener string JSON | ✅ |
| 4.1.3 | Si existe: `JSON.parse()` y restaurar `messages` y `usage` | `setMessages(parsed.messages)`, `setUsage(parsed.usage)` | ✅ Conversación previa visible |
| 4.1.4 | Si hay error de parseo: eliminar clave corrupta | `localStorage.removeItem('chat-history')` | ✅ No se rompe por datos corruptos |

## Tarea 4.2 — useEffect de guardado automático

| # | Acción | Detalle | ✅ Criterio |
|---|---|---|---|
| 4.2.1 | Agregar `useEffect` que persista cada vez que cambien `messages` o `usage` | `useEffect(() => { localStorage.setItem('chat-history', JSON.stringify(...)) }, [messages, usage])` | ✅ Datos persisten tras cada mensaje |
| 4.2.2 | **No guardar si `status === 'error'`** | Condición: `if (status !== 'error') { ... }` | ✅ Mensajes erróneos no se persisten |
| 4.2.3 | Guardar estructura: `{ messages, usage, timestamp }` | Ver spec.md sección 6.3 | ✅ |
| 4.2.4 | Capturar excepciones de localStorage | `try { ... } catch { /* ignorar */ }` | ✅ No se rompe si localStorage lleno |

## Tarea 4.3 — Limpiar localStorage al borrar conversación

| # | Acción | Detalle | ✅ Criterio |
|---|---|---|---|
| 4.3.1 | En `onClear()`, agregar `localStorage.removeItem('chat-history')` | (Ya se hace en F3.3.3, verificar) | ✅ Al limpiar, localStorage también se limpia |

## Tarea 4.4 — Probar persistencia

| # | Acción | Cómo probar | ✅ Criterio |
|---|---|---|---|
| 4.4.1 | `🧪` Enviar mensaje → recargar página | F5 en el navegador | ✅ Mensajes y métricas persisten |
| 4.4.2 | `🧪` Limpiar conversación → recargar | F5 en el navegador | ✅ Chat vacío |
| 4.4.3 | `🧪` Forzar error → recargar | Desconectar internet, enviar mensaje, reconectar, recargar | ✅ Mensaje de error NO persiste |

---

# 🟡 FASE 5 — TOKENS Y MÉTRICAS

> **Objetivo:** Cálculo correcto de métricas acumuladas y visualización en TokenUsagePanel.
>
> **⏱️ ~15 min**

## Tarea 5.1 — Acumular usage por respuesta

| # | Acción | Detalle | ✅ Criterio |
|---|---|---|---|
| 5.1.1 | En `sendMessage()`, al recibir respuesta exitosa: sumar usage | `promptTokens: prev + data.usage.promptTokens` (igual para completion y total) | ✅ Uso acumulado crece con cada mensaje |
| 5.1.2 | Verificar que `initialTokenUsage` es `{ promptTokens:0, completionTokens:0, totalTokens:0 }` | (Ya definido en F3.1.4) | ✅ |

## Tarea 5.2 — Calcular responseTimeMs y tokensPerSecond

| # | Acción | Detalle | ✅ Criterio |
|---|---|---|---|
| 5.2.1 | `responseTimeMs = performance.now() - inicio` | (Ya implementado en F3.2.6) | ✅ |
| 5.2.2 | `tokensPerSecond = data.usage.completionTokens / (responseTimeMs / 1000)` | Usar `completionTokens` de la respuesta actual (no el acumulado) | ✅ |
| 5.2.3 | Actualizar `metrics` | `setMetrics({ model: data.model, responseTimeMs, tokensPerSecond })` | ✅ |

## Tarea 5.3 — Persistir usage en localStorage

| # | Acción | Detalle | ✅ Criterio |
|---|---|---|---|
| 5.3.1 | Verificar que `usage` se guarda en localStorage | (useEffect de F4.2 ya guarda `usage`) | ✅ Al recargar, usage acumulado se restaura |

## Tarea 5.4 — Probar métricas

| # | Cómo probar | ✅ Criterio |
|---|---|---|
| 5.4.1 | `🧪` Enviar 2+ mensajes y observar TokenUsagePanel | ✅ Tokens prompt, completion y total incrementan |
| 5.4.2 | `🧪` Observar responseTimeMs y tokensPerSecond | ✅ Valores numéricos visibles y razonables |
| 5.4.3 | `🧪` Recargar página | ✅ Métricas acumuladas persisten |

---

# 🟢 FASE 6 — REFINAMIENTO Y PRUEBAS FINALES

> **Objetivo:** Pulir detalles, probar flujo completo y asegurar calidad.
>
> **⏱️ ~15 min**

## Tarea 6.1 — Ajustes de configuración

| # | Acción | Detalle | ✅ Criterio |
|---|---|---|---|
| 6.1.1 | `🧪` Verificar `next.config.ts` | Asegurar que NO tiene `ignoreBuildErrors: true` (actualmente no lo tiene) | ✅ |
| 6.1.2 | `🧪` Verificar `AGENTS.md` | Revisar reglas específicas de Next.js 16 | ✅ Conocimiento documentado |

## Tarea 6.2 — Probar flujo completo

| # | Prueba | Pasos | ✅ Criterio |
|---|---|---|---|
| 6.2.1 | `🧪` Enviar mensaje → recibir respuesta | Escribir "Hola" → Enter → esperar respuesta | ✅ Respuesta visible |
| 6.2.2 | `🧪` Contexto de conversación | Preguntar "¿Qué dije antes?" → debe referirse al mensaje anterior | ✅ Contexto mantenido |
| 6.2.3 | `🧪` Sugerencias iniciales | Estado vacío → clic en sugerencia → draft se rellena | ✅ |
| 6.2.4 | `🧪` Limpiar conversación | Clic en botón limpiar → chat vacío, métricas en cero | ✅ |
| 6.2.5 | `🧪` Reintentar tras error | Desconectar internet → enviar → error → conectar → Reintentar → éxito | ✅ |
| 6.2.6 | `🧪` Persistencia | Enviar 3 mensajes → recargar página → los 3 mensajes y métricas presentes | ✅ |
| 6.2.7 | `🧪` Múltiples envíos rápidos | Enviar mensaje → antes de recibir, intentar enviar otro | ✅ No se envía segundo (botón deshabilitado o Enter ignorado si `status !== 'idle'`) |

## Tarea 6.3 — Pruebas de responsive

| # | Prueba | ✅ Criterio |
|---|---|---|
| 6.3.1 | `🧪` Mobile (viewport < 768px) | Sidebar se oculta o muestra compacta, métricas en modo compacto |
| 6.3.2 | `🧪` Tablet (768px - 1024px) | Layout adaptable |
| 6.3.3 | `🧪` Desktop (> 1024px) | Sidebar visible, métricas en sidebar |

## Tarea 6.4 — Accesibilidad básica

| # | Acción | Detalle | ✅ Criterio |
|---|---|---|---|
| 6.4.1 | `🧪` Verificar `aria-label` en botones | Especialmente botón enviar, limpiar, toggle sidebar | ✅ |
| 6.4.2 | `🧪` Verificar contraste de colores | Texto sobre fondo en modo claro y oscuro | ✅ Legible |

## Tarea 6.5 — Limpieza final (opcional)

| # | Acción | Detalle |
|---|---|---|
| 6.5.1 | `✏️` Eliminar endpoint `api/test-groq/route.ts` | Si se desea limpiar antes de producción |
| 6.5.2 | `✏️` Eliminar assets no usados de `public/` | Los SVGs por defecto (`next.svg`, `vercel.svg`, etc.) pueden eliminarse |

---

# 📊 RESUMEN DE TAREAS

| Fase | Archivos creados | Archivos modificados | ⏱️ Estimado |
|---|---|---|---|
| **F1** UI Components | 27 (13 componentes + 9 assets + 3 base + 2 lib) | 3 (globals.css, layout.tsx, page.tsx) | ~30 min |
| **F2** API Route | 1 (api/chat/route.ts) | 0 | ~20 min |
| **F3** ChatApp Logic | 1 (chat-app.tsx) | 0 (page.tsx actualizado en F1) | ~40 min |
| **F4** localStorage | 0 (todo en chat-app.tsx) | 1 (chat-app.tsx) | ~15 min |
| **F5** Tokens & Metrics | 0 (todo en chat-app.tsx) | 1 (chat-app.tsx) | ~15 min |
| **F6** Refinement | 0 | 1 (opcional: test-groq) | ~15 min |

**Total: ~2 h 15 min**

---

# ⚠️ RIESGOS Y CONTINGENCIAS

| Riesgo | Probabilidad | Impacto | Plan de contingencia |
|---|---|---|---|
| `tw-animate-css` no compatible con Tailwind v4 | 🟡 Media | 🟡 Medio | Usar animaciones CSS manuales (@keyframes) |
| `lucide-react` cambia API entre versiones | 🟢 Baja | 🟡 Medio | Verificar imports contra docs |
| El modelo `qwen/qwen3.8-27b` deja de funcionar | 🟢 Baja | 🔴 Alto | El API Route puede intentar otro modelo de fallback |
| El historial largo excede límite de contexto del modelo | 🟡 Media | 🟡 Medio | Controlar `max_tokens` en el servidor; futuro: truncar historial |
| Error con `clsx` + `tailwind-merge` + `cva` combinados | 🟢 Baja | 🟢 Bajo | La referencia v0 ya usa esta combinación, es probada |