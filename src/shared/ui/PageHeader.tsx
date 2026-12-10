import type { ReactNode } from 'react'
import { Sparkle } from './Sparkle'

interface PageHeaderProps {
  eyebrow?: string
  title: string
  intro?: ReactNode
  children?: ReactNode
}

export const PageHeader = ({ eyebrow, title, intro, children }: PageHeaderProps) => (
  <header className="bg-dreamy relative overflow-hidden border-b border-blush-100">
    <Sparkle chrome className="animate-twinkle absolute top-6 right-[8%] size-8 opacity-80" />
    <Sparkle className="animate-twinkle absolute bottom-6 left-[6%] size-4 text-lilac-300 [animation-delay:1.2s]" />
    <div className="container-page py-10 sm:py-14">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h1 className="font-display text-4xl leading-[1.05] text-ink sm:text-5xl lg:text-6xl">{title}</h1>
      {intro && <p className="mt-4 max-w-2xl text-base text-ink-soft sm:text-lg">{intro}</p>}
      {children}
    </div>
  </header>
)
