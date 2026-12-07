import { toSlots, toWords, glyphFor, firstVariant, variants } from './transliterate'
import { Language } from '../store/types'
import latinMappings from '../data/latin_id.json'
import logograms from '../data/phoenician.json'

describe('toSlots', () => {
  it('maps letters to ids, ignoring case', () => {
    expect(toSlots('AbC', latinMappings)).toEqual([1, 2, 3])
  })

  it('keeps a single gap between words and trims the ends', () => {
    expect(toSlots('  a   b  ', latinMappings)).toEqual([1, null, 2])
  })

  it('drops characters it has no mapping for', () => {
    expect(toSlots('a1!b', latinMappings)).toEqual([1, 2])
  })

  it('folds letters that share an ancestor', () => {
    expect(toSlots('cg', latinMappings)).toEqual([3, 3])
    expect(toSlots('uvw', latinMappings)).toEqual([6, 6, 6])
  })

  it('returns nothing for empty input', () => {
    expect(toSlots('', latinMappings)).toEqual([])
  })
})

describe('toWords', () => {
  it('splits slots on gaps', () => {
    expect(toWords([1, 2, null, 3])).toEqual([[1, 2], [3]])
  })
})

describe('glyphFor / variants', () => {
  const cLetter = logograms.find((l) => l.id === 3)!

  it('returns whole glyphs for hieroglyphs and Phoenician', () => {
    expect(glyphFor(Language.HIERO, cLetter)).toBe(cLetter.hieroglyph)
    expect(glyphFor(Language.PHOEN, cLetter)).toBe(cLetter.phoenician)
  })

  it('returns the first capital for Greek and Latin', () => {
    expect(glyphFor(Language.LATIN, cLetter)).toBe('C')
    expect(glyphFor(Language.GREEK, cLetter)).toBe('\u0393')
  })

  it('splits variant lists', () => {
    expect(firstVariant('Cc, Gg')).toBe('Cc')
    expect(variants('Vv, Ff, Uu')).toEqual(['Vv', 'Ff', 'Uu'])
    expect(variants(null)).toEqual([])
  })
})

describe('data', () => {
  it('every letter has the fields the UI relies on', () => {
    for (const l of logograms) {
      expect(l.name).toBeTruthy()
      expect(l.hieroglyph).toBeTruthy()
      expect(l.phoenician).toBeTruthy()
      expect(l.greek).toBeTruthy()
    }
  })
})
