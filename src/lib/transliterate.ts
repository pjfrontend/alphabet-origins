import { Language } from '../store/types'
import type { LogogramType } from '../store/types'

/** One slot in the output: a letter id, or `null` for a gap between words. */
export type Slot = number | null

/** Turn typed text into a list of letter ids (null = space between words). */
export const toSlots = (text: string, letterMappings: Record<string, number>): Slot[] => {
  const slots: Slot[] = []
  for (const char of text.toLowerCase()) {
    if (/\s/.test(char)) {
      // collapse runs of whitespace and ignore leading gaps
      if (slots.length > 0 && slots[slots.length - 1] !== null) slots.push(null)
      continue
    }
    const id = letterMappings[char]
    if (id !== undefined) slots.push(id)
  }
  while (slots.length > 0 && slots[slots.length - 1] === null) slots.pop()
  return slots
}

/** Greek and Latin entries hold variants like "Cc, Gg" - we show the first one. */
export const firstVariant = (value?: string | null): string =>
  value ? value.split(',')[0].trim() : ''

/**
 * The glyph to show for a letter in a given script. Hieroglyphs and Phoenician are
 * single characters; for Greek and Latin we show just the capital of the first variant
 * ("Cc, Gg" becomes "C").
 */
export const glyphFor = (script: Language, logogram: LogogramType): string => {
  const value = logogram[script as keyof LogogramType] as string | null | undefined
  if (script === Language.PHOEN || script === Language.HIERO) return value ?? ''
  return Array.from(firstVariant(value))[0] ?? ''
}

/** Split a flat list of slots into words (arrays of letter ids). */
export const toWords = (slots: Slot[]): number[][] => {
  const words: number[][] = []
  let current: number[] = []
  for (const slot of slots) {
    if (slot === null) {
      if (current.length) words.push(current)
      current = []
    } else {
      current.push(slot)
    }
  }
  if (current.length) words.push(current)
  return words
}

/** Split "Vv, Ff, Uu" into ["Vv", "Ff", "Uu"]. */
export const variants = (value?: string | null): string[] =>
  value ? value.split(',').map((v) => v.trim()).filter(Boolean) : []
