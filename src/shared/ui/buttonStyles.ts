import { cn } from '../lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'chrome'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide transition duration-300 ease-(--ease-soft) disabled:cursor-not-allowed disabled:opacity-50 select-none'

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-cream shadow-soft hover:bg-blush-700 hover:shadow-glow active:scale-[0.98]',
  secondary: 'border border-ink/15 bg-white/70 text-ink backdrop-blur hover:border-blush-400 hover:bg-white active:scale-[0.98]',
  ghost: 'text-ink hover:bg-blush-100',
  chrome: 'surface-chrome text-ink hover:text-blush-700 active:scale-[0.98]',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-4 text-xs',
  md: 'min-h-11 px-6 text-sm',
  lg: 'min-h-13 px-8 text-sm',
}

export const buttonClasses = (variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) =>
  cn(base, variants[variant], sizes[size], className)
