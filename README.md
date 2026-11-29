# 🗣️ Habla con la Máquina

Una interfaz de chat conversacional con inteligencia artificial a través de la API de Groq, construida con **Next.js 16 + React 19 + TypeScript**. Incluye métricas de consumo de tokens en tiempo real, historial de conversaciones persistido en localStorage, y un diseño responsive con tema claro/oscuro basado en shadcn/ui.

---

## ✨ Características

| # | Funcionalidad | Estado |
|---|---|---|
| 1 | Enviar mensajes al modelo de IA ([Qwen 3 27B](https://qwen.readthedocs.io/)) | ✅ |
| 2 | Formato conversacional usuario/asistente | ✅ |
| 3 | Contexto completo del historial en cada petición | ✅ |
| 4 | Indicador de carga "La IA está pensando…" | ✅ |
| 5 | Gestión de errores de API con mensajes en español | ✅ |
| 6 | Botón de reintentar tras un error | ✅ |
| 7 | Limpiar / reiniciar la conversación | ✅ |
| 8 | Persistencia automática en localStorage (al recargar se recupera todo) | ✅ |
| 9 | Métricas de tokens: entrada, salida y total acumulado | ✅ |
| 10 | Métricas de rendimiento: modelo, tiempo de respuesta, tokens/segundo | ✅ |
| 11 | Sugerencias de mensajes iniciales en estado vacío | ✅ |
| 12 | Conversaciones anteriores: guardar al iniciar una nueva | ✅ |
| 13 | Lista de conversaciones anteriores con título, extracto y fecha relativa | ✅ |
| 14 | Cargar conversación anterior con mensajes y métricas | ✅ |
| 15 | Límite de 20 conversaciones guardadas (las más antiguas se descartan) | ✅ |
| 16 | Diseño responsive: móvil, tablet y escritorio | ✅ |
| 17 | Traducción de errores de Groq (inglés → español) | ✅ |

---

## 🛠️ Stack Tecnológico

| Componente | Tecnología |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org) (App Router) con Turbopack |
| **Lenguaje** | TypeScript 5 (tipado estricto, sin `any`) |
| **Frontend** | React 19 (functional components, hooks) |
| **Estilos** | Tailwind CSS v4 + [shadcn/ui](https://ui.shadcn.com) theme (OKLCH) |
| **Animaciones** | `tw-animate-css` |
| **Iconos** | [Lucide React](https://lucide.dev) |
| **Utilidades** | `class-variance-authority` + `clsx` + `tailwind-merge` |
| **API de IA** | [Groq Cloud](https://console.groq.com) (`qwen/qwen3.8-27b`) |
| **Persistencia** | localStorage (navegador) |
| **Fuentes** | [Geist](https://vercel.com/font) (Vercel) |

---

## 🏗️ Arquitectura

```
Navegador (Cliente)                        Servidor Next.js
┌──────────────────────────────┐           ┌──────────────────────┐
│  ChatApp (estado global)     │           │  /api/chat (route.ts)│
│  ┌──────────┐ ┌───────────┐  │  POST     │  ┌────────────────┐  │
│  │Message   │ │ChatCont.  │──┼──────────▶│  │fetch → Groq API│  │
│  │Composer  │ │ainer      │  │           │  │chat/completions│  │
│  └──────────┘ └─────┬─────┘  │           │  └────────────────┘  │
│                     │         │           └──────────────────────┘
│  ┌──────────────────▼──────┐  │
│  │  TokenUsagePanel        │  │
│  │  (métricas + rendim.)   │  │
│  └─────────────────────────┘  │
│                                │
│  ┌──────────────────────────┐  │
│  │  AppSidebar              │  │
│  │  (conversaciones anter.) │  │
│  └──────────────────────────┘  │
│                                │
│  localStorage (persistencia)   │
└────────────────────────────────┘
```

### Flujo de un mensaje

1. El usuario escribe en `MessageComposer` y pulsa Enter
2. `ChatApp.sendMessage()` agrega el mensaje a `messages[]`, cambia el estado a `sending` → `waiting` y mide el tiempo
3. Se hace un `fetch POST` a `/api/chat` con el historial completo
4. La **API Route** del servidor reenvía la petición a Groq (la API Key nunca sale del servidor)
5. Groq responde con el texto generado y el desglose de tokens
6. El servidor devuelve `{ content, model, usage }` al cliente
7. El cliente acumula los tokens, calcula `responseTimeMs` y `tokensPerSecond`, y muestra la respuesta
8. Un `useEffect` persiste automáticamente los datos en localStorage

---

## 🚀 Primeros Pasos

### Prerrequisitos

- **Node.js** 20 o superior
- **npm** (gestor de paquetes)
- Una **cuenta gratuita en [Groq Cloud](https://console.groq.com)** para obtener una API Key

### Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/tuusuario/habla-con-la-maquina.git
cd habla-con-la-maquina

# 2. Instalar dependencias
npm install

# 3. Configurar variable de entorno
echo "GROQ_API_KEY=tu_api_key_aqui" > .env.local
```

### Ejecutar en desarrollo

```bash
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

### Construir para producción

```bash
npm run build
npm start
```

---

## 🧱 Estructura del Proyecto

```
nextjs-Interfaz-de-Chat/
├── public/                          # Archivos estáticos (favicons, SVGs)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── chat/
│   │   │   │   └── route.ts         # ← API Route: proxy a Groq
│   │   │   └── test-groq/
│   │   │       └── route.ts         # Endpoint de diagnóstico
│   │   ├── globals.css              # Tema shadcn/ui (OKLCH) + Tailwind
│   │   ├── tw-animate.css           # Copia local de tw-animate-css
│   │   ├── layout.tsx               # Layout raíz (metadatos, fuentes)
│   │   └── page.tsx                 # Página principal → ChatApp
│   ├── components/
│   │   └── chat/
│   │       ├── chat-app.tsx          # ← Orquestador principal
│   │       ├── chat-container.tsx    # Lista de mensajes con scroll
│   │       ├── chat-header.tsx       # Título + acciones
│   │       ├── chat-message.tsx      # Burbuja de mensaje
│   │       ├── message-composer.tsx  # Textarea + botón enviar
│   │       ├── empty-chat-state.tsx  # Estado vacío con sugerencias
│   │       ├── error-message.tsx     # Mensaje de error + reintentar
│   │       ├── loading-indicator.tsx # Indicador "pensando"
│   │       ├── clear-conversation-button.tsx
│   │       ├── token-usage-panel.tsx # Panel de métricas
│   │       ├── metric-card.tsx       # Tarjeta de métrica individual
│   │       └── app-sidebar.tsx       # Panel lateral de historial
│   └── lib/
│       ├── chat-types.ts            # Tipos compartidos
│       └── utils.ts                 # Utilidades (cva, cn)
├── specs/
│   └── Interfaz-Chat/
│       ├── spec.md                  # Especificación completa
│       ├── task.md                  # Lista de tareas verificables
│       └── plan.md                  # Plan de implementación
├── next.config.ts                   # Configuración Next.js + Turbopack
├── eslint.config.mjs                # Configuración ESLint
├── tsconfig.json                    # TypeScript estricto
└── package.json
```

---

## 📡 API Routes

### `POST /api/chat`

Envía un historial de mensajes al modelo de Groq y recibe la respuesta generada.

**Request body:**
```json
{
  "messages": [
    { "role": "user", "content": "Hola" },
    { "role": "assistant", "content": "¡Hola! ¿En qué puedo ayudarte?" }
  ]
}
```

**Response exitosa (200):**
```json
{
  "success": true,
  "content": "¡Claro! Te explico…",
  "model": "qwen/qwen3.8-27b",
  "usage": {
    "promptTokens": 45,
    "completionTokens": 120,
    "totalTokens": 165
  }
}
```

**Response error (ej. 429):**
```json
{
  "success": false,
  "error": "Límite de velocidad alcanzado. Espera unos segundos y vuelve a intentar.",
  "code": 429
}
```

---

## 🔧 Configuración

### Variables de entorno

| Variable | Descripción | Obligatoria |
|---|---|---|
| `GROQ_API_KEY` | Clave de API de Groq Cloud | ✅ Sí |

Crea un archivo `.env.local` en la raíz del proyecto:
```
GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Modelo de IA

Por defecto se usa `qwen/qwen3.8-27b`. Puedes cambiarlo editando `src/app/api/chat/route.ts`:

```typescript
const MODEL = 'tu-modelo-aqui'
```

Modelos compatibles con Groq (verifica disponibilidad en [console.groq.com](https://console.groq.com)):
- `qwen/qwen3.8-27b` (predeterminado)
- `llama-3.3-70b-versatile`
- `mixtral-8x7b-32768`
- `gemma2-9b-it`

---

## 🌐 Endpoints de Diagnóstico

- `GET /api/test-groq` — Verifica conectividad con Groq y muestra el modelo activo y límites.

---

## 📱 Responsive Design

| Dispositivo | Comportamiento |
|---|---|
| **Móvil** (< 768 px) | Sidebar oculta, métricas en formato compacto (3 columnas) |
| **Tablet** (768–1024 px) | Layout adaptable con breakpoints intermedios |
| **Escritorio** (> 1024 px) | Sidebar visible, panel de métricas completo |

---

## ♿ Accesibilidad

- `aria-label` en todos los botones interactivos (enviar, limpiar, toggle sidebar)
- `role="alert"` en mensajes de error
- Contraste suficiente en modo claro y oscuro (tema shadcn/ui con OKLCH)
- Textos visibles para lectores de pantalla (`sr-only`)

---

## 📸 Capturas de Pantalla

*(Pendiente — añadir capturas de la interfaz)*

---

## 📄 Licencia

Este proyecto es de código abierto. Consulta el archivo `LICENSE` para más detalles (si aplica).

---

## 👨‍💻 Desarrollo

### Comandos útiles

```bash
npm run dev        # Iniciar servidor de desarrollo con Turbopack
npm run build      # Construir para producción
npm run start      # Iniciar servidor de producción
npm run lint       # Ejecutar ESLint
```

### Especificaciones

Toda la documentación detallada se encuentra en `specs/Interfaz-Chat/`:
- **[spec.md](specs/Interfaz-Chat/spec.md)** — Especificación completa con requisitos, flujos y contratos.
- **[task.md](specs/Interfaz-Chat/task.md)** — Lista de tareas verificables (122 tareas, 100 % completadas).
- **plan.md** — Plan de implementación detallado.
