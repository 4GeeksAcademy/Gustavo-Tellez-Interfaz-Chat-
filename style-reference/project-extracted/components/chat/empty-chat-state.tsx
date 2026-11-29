import { BookOpen, FileText, Lightbulb, ListTree, Sparkles } from 'lucide-react'

const suggestions = [
  { icon: BookOpen, text: 'Explícame un concepto complejo de forma sencilla.' },
  { icon: ListTree, text: 'Ayúdame a organizar mis ideas.' },
  { icon: FileText, text: 'Resume un texto.' },
  { icon: Lightbulb, text: 'Dame ideas para un proyecto.' },
]

interface EmptyChatStateProps {
  onSelectSuggestion?: (text: string) => void
}

export function EmptyChatState({ onSelectSuggestion }: EmptyChatStateProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-10">
      <span className="mb-5 flex size-11 items-center justify-center rounded-xl border border-border bg-card text-primary shadow-xs">
        <Sparkles className="size-5" aria-hidden="true" />
      </span>
      <h2 className="text-balance text-center text-2xl font-semibold tracking-tight sm:text-3xl">
        ¿En qué puedo ayudarte hoy?
      </h2>
      <p className="mt-2 max-w-md text-pretty text-center text-sm leading-relaxed text-muted-foreground">
        Escribe una pregunta y comienza una conversación con la inteligencia artificial.
      </p>

      <ul className="mt-8 grid w-full max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-2">
        {suggestions.map(({ icon: Icon, text }) => (
          <li key={text}>
            <button
              type="button"
              onClick={() => onSelectSuggestion?.(text)}
              className="group flex h-full w-full items-start gap-3 rounded-xl border border-border bg-card p-3.5 text-left text-sm leading-snug text-foreground transition-colors outline-none hover:border-primary/30 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <Icon
                className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                aria-hidden="true"
              />
              <span>{text}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
