import { useId } from 'react'
import { cn } from '../lib/cn'

interface SparkleProps {
  className?: string
  /** Uses the chrome gradient fill; otherwise inherits currentColor. */
  chrome?: boolean
}

/** Decorative four-point star, the brand's signature glyph. */
export const Sparkle = ({ className, chrome = false }: SparkleProps) => {
  const id = `sparkle-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={cn('inline-block', className)}>
      {chrome && (
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffe4f0" />
            <stop offset=".45" stopColor="#f48fbe" />
            <stop offset=".7" stopColor="#d9539a" />
            <stop offset="1" stopColor="#efe4ff" />
          </linearGradient>
        </defs>
      )}
      <path d="M32 2Q35.5 28.5 62 32 35.5 35.5 32 62 28.5 35.5 2 32 28.5 28.5 32 2Z" fill={chrome ? `url(#${id})` : 'currentColor'} />
    </svg>
  )
}
