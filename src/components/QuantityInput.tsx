import { Minus, Plus } from 'lucide-react'
import { MAX_QUANTITY, MIN_QUANTITY } from '../context/cartReducer'

interface QuantityInputProps {
  value: number
  onChange: (value: number) => void
  label: string
}

export function QuantityInput({ value, onChange, label }: QuantityInputProps) {
  return (
    <div className="quantity-control">
      <button type="button" aria-label={`Decrease ${label}`} disabled={value <= MIN_QUANTITY} onClick={() => onChange(value - 1)}><Minus aria-hidden="true" /></button>
      <input aria-label={label} type="number" min={MIN_QUANTITY} max={MAX_QUANTITY} value={value} onChange={(event) => onChange(Number(event.target.value))} />
      <button type="button" aria-label={`Increase ${label}`} disabled={value >= MAX_QUANTITY} onClick={() => onChange(value + 1)}><Plus aria-hidden="true" /></button>
    </div>
  )
}
