import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

export const AccordionItem = ({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) => (
  <details className="group border-b border-ink/10 py-1" open={defaultOpen}>
    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink">
      {title}
      <ChevronDown className="size-4 shrink-0 transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
    </summary>
    <div className="pb-4 text-sm leading-relaxed text-ink-soft">{children}</div>
  </details>
)
