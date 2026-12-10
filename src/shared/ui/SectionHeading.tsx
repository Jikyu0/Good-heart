import type { ReactNode } from 'react'
import { cn } from '../lib/cn'
import { Sparkle } from './Sparkle'

interface SectionHeadingProps {
  id: string
  eyebrow?: string
  title: string
  action?: ReactNode
  align?: 'left' | 'center'
}

export const SectionHeading = ({ id, eyebrow, title, action, align = 'left' }: SectionHeadingProps) => (
  <div className={cn('mb-8 flex flex-col gap-4 sm:mb-10', align === 'center' ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between')}>
    <div>
      {eyebrow && (
        <p className={cn('eyebrow mb-2 flex items-center gap-2', align === 'center' && 'justify-center')}>
          <Sparkle className="size-3 text-blush-500" />
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
        {title}
      </h2>
    </div>
    {action}
  </div>
)
