const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

/** Formats whole Colombian pesos, e.g. 59900 -> "$ 59.900". */
export const formatCOP = (amount: number): string => copFormatter.format(amount)
