/**
 * All the words on the site live here, so you can tweak the voice without
 * touching any components.
 */

export type ScriptKey = 'hieroglyph' | 'phoenician' | 'greek' | 'latin'

export const scripts: Record<ScriptKey, { label: string; era: string; blurb: string }> = {
  hieroglyph: {
    label: 'Egyptian',
    era: 'c. 3200 BCE',
    blurb: 'A picture of the thing itself.',
  },
  phoenician: {
    label: 'Phoenician',
    era: 'c. 1050 BCE',
    blurb: 'Boiled down to a few strokes, and now standing for a sound.',
  },
  greek: {
    label: 'Greek',
    era: 'c. 800 BCE',
    blurb: 'Borrowed, turned around, and given vowels.',
  },
  latin: {
    label: 'Latin',
    era: 'c. 700 BCE',
    blurb: 'Handed down via the Etruscans, all the way to this page.',
  },
}

export const hero = {
  eyebrow: 'A pocket history of the letter',
  title: 'The Hieroglyphic Origins of the Greek and Latin Alphabets',
  lead:
    'Every letter you are reading right now started life as a picture. ' +
    'This is a small, visual way to follow 22 of them on a journey of over two thousand years: ' +
    'from Egyptian hieroglyph, to Phoenician, to Greek, to Latin.',
  primaryCta: 'Explore the 22 letters',
  secondaryCta: 'Write something',
}

export const fieldNotes = [
  {
    kicker: 'The idea',
    title: 'What I was trying to do',
    body:
      'Wikipedia\u2019s page on the Phoenician alphabet has a brilliant table of where every letter came from, ' +
      'but it is a dense read. I wanted to pare it down to the one idea I found most fun: pick a letter ' +
      'and watch a picture of an ox slowly turn into the letter A.',
  },
  {
    kicker: 'The trick',
    title: 'Letters were once words',
    body:
      'Phoenician letters were named after everyday things (ox, house, water, eye) and each one stands for the ' +
      'first sound of its name. The Greeks borrowed the set around the 8th century BCE and recycled consonants ' +
      'they had no use for as vowels, which is how the \u201cox\u201d consonant became the vowel A. Latin inherited it from there.',
  },
  {
    kicker: 'The small print',
    title: 'A deliberately simplified story',
    body:
      'The real history is messier. There were intermediate stages I skip (like Proto-Sinaitic), scholars still ' +
      'debate some of the hieroglyph-to-letter links, and the Write page is just a gimmick, not how any of these ' +
      'scripts were actually written.',
  },
]

export const atlas = {
  eyebrow: 'The atlas',
  title: 'Pick a letter, follow the journey',
  hint: 'Tap any picture. Use \u2190 and \u2192 to move through the alphabet.',
}

export const write = {
  eyebrow: 'The scribe\u2019s desk',
  title: 'Write in Hieroglyphics and Phoenician',
  intro:
    'Type anything and see it spelled with the ancestors of each letter. Tap a glyph to see where it came from.',
  disclaimer:
    'Disclaimer: this is a fun little gimmick, not an accurate representation of how Ancient Latin, Greek, ' +
    'Phoenician and Egyptian hieroglyphics were actually written.',
  placeholder: 'Type your name\u2026',
  examples: ['alphabet', 'hello world', 'ox house water'],
  empty: 'Nothing yet. Type above and watch your words turn into pictures.',
}

export const footer = {
  source: 'Information taken from',
  sourceLabel: 'Wikipedia\u2019s Phoenician Alphabet',
  sourceUrl: 'https://en.wikipedia.org/wiki/Phoenician_alphabet',
  sourceSuffix: 'page.',
  fonts: 'Glyphs set in Noto Sans Egyptian Hieroglyphs and Noto Sans Phoenician.',
}
