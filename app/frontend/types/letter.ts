// Mirrors Letter#public_attributes in app/models/letter.rb.
// While sealed, the server leaves `body` out entirely.
type LetterBase = {
  sealed_on: string
  opens_on: string
  days_until_open: number
}

export type SealedLetter = LetterBase & { sealed: true }
export type OpenedLetter = LetterBase & { sealed: false; body: string }
export type Letter = SealedLetter | OpenedLetter
