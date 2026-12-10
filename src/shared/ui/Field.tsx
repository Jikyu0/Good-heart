import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { cn } from '../lib/cn'

const controlClasses = (invalid: boolean) =>
  cn(
    'w-full rounded-2xl border bg-white/90 px-4 py-3 text-base text-ink shadow-[inset_0_1px_2px_rgb(43_24_48/0.05)] transition placeholder:text-ink-soft/70 focus:border-blush-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blush-300 sm:text-sm',
    invalid ? 'border-blush-600 bg-blush-50' : 'border-ink/15 hover:border-ink/30',
  )

interface FieldShellProps {
  label: string
  error?: string
  hint?: string
  optionalLabel?: string
  className?: string
  children: (ids: { id: string; describedBy?: string; invalid: boolean }) => ReactNode
}

const FieldShell = ({ label, error, hint, optionalLabel, className, children }: FieldShellProps) => {
  const id = useId()
  const hintId = hint ? `${id}-hint` : undefined
  const errorId = error ? `${id}-error` : undefined
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-sm font-semibold text-ink">
        {label}
        {optionalLabel && <span className="ml-1 font-normal text-ink-soft">({optionalLabel})</span>}
      </label>
      {children({ id, describedBy, invalid: Boolean(error) })}
      {hint && (
        <p id={hintId} className="text-xs text-ink-soft">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="flex items-center gap-1 text-xs font-semibold text-blush-700">
          {error}
        </p>
      )}
    </div>
  )
}

type CommonProps = Omit<FieldShellProps, 'children'>

export const TextField = ({ label, error, hint, optionalLabel, className, ...input }: CommonProps & InputHTMLAttributes<HTMLInputElement>) => (
  <FieldShell label={label} error={error} hint={hint} optionalLabel={optionalLabel} className={className}>
    {({ id, describedBy, invalid }) => (
      <input id={id} aria-invalid={invalid} aria-describedby={describedBy} className={controlClasses(invalid)} {...input} />
    )}
  </FieldShell>
)

export const SelectField = ({
  label,
  error,
  hint,
  optionalLabel,
  className,
  children,
  ...select
}: CommonProps & SelectHTMLAttributes<HTMLSelectElement>) => (
  <FieldShell label={label} error={error} hint={hint} optionalLabel={optionalLabel} className={className}>
    {({ id, describedBy, invalid }) => (
      <select id={id} aria-invalid={invalid} aria-describedby={describedBy} className={cn(controlClasses(invalid), 'appearance-none bg-[url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%235f4a66%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22/%3E%3C/svg%3E")] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10')} {...select}>
        {children}
      </select>
    )}
  </FieldShell>
)

export const TextAreaField = ({ label, error, hint, optionalLabel, className, ...textarea }: CommonProps & TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <FieldShell label={label} error={error} hint={hint} optionalLabel={optionalLabel} className={className}>
    {({ id, describedBy, invalid }) => (
      <textarea id={id} aria-invalid={invalid} aria-describedby={describedBy} className={cn(controlClasses(invalid), 'min-h-32 resize-y')} {...textarea} />
    )}
  </FieldShell>
)
