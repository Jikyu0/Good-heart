import type { ReactNode } from 'react'
import { Sparkle } from './Sparkle'

interface EmptyStateProps {
  title: string
  body?: string
  action?: ReactNode
  headingLevel?: 'h2' | 'h3'
}

export const EmptyState = ({ title, body, action, headingLevel: Heading = 'h2' }: EmptyStateProps) => (
  <div className="flex flex-col items-center gap-3 rounded-[2rem] border border-dashed border-blush-200 bg-white/60 px-6 py-14 text-center">
    <Sparkle chrome className="size-10" />
    <Heading className="font-display text-3xl text-ink">{title}</Heading>
    {body && <p className="max-w-sm text-sm text-ink-soft">{body}</p>}
    {action && <div className="mt-3">{action}</div>}
  </div>
)
