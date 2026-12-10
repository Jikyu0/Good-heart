import { describe, expect, it } from 'vitest'
import { isValidEmail } from './validation'

describe('isValidEmail', () => {
  it.each(['hola@goodheart.example', 'a.b+c@mail.co'])('accepts %s', (email) => {
    expect(isValidEmail(email)).toBe(true)
  })

  it.each(['', 'hola', 'hola@', '@mail.com', 'a b@mail.com', 'a@mail'])('rejects %s', (email) => {
    expect(isValidEmail(email)).toBe(false)
  })
})
