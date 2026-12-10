const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

const pad = (value: number) => String(value).padStart(2, '0')

/** Human-friendly order number such as GH-261209-K7QD. */
export const createOrderNumber = (date: Date, random: () => number = Math.random): string => {
  const stamp = `${pad(date.getFullYear() % 100)}${pad(date.getMonth() + 1)}${pad(date.getDate())}`
  const suffix = Array.from({ length: 4 }, () => ALPHABET[Math.floor(random() * ALPHABET.length)]).join('')
  return `GH-${stamp}-${suffix}`
}
