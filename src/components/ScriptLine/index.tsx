import { Link } from 'react-router-dom'
import { scripts } from '../../content'
import type { ScriptKey } from '../../content'
import { Language } from '../../store/types'
import type { LogogramType } from '../../store/types'
import { glyphFor, toWords } from '../../lib/transliterate'
import type { Slot } from '../../lib/transliterate'
import './style.css'

const languageFor: Record<ScriptKey, Language> = {
  hieroglyph: Language.HIERO,
  phoenician: Language.PHOEN,
  greek: Language.GREEK,
  latin: Language.LATIN,
}

interface ScriptLineProps {
  script: ScriptKey
  slots: Slot[]
  logograms: LogogramType[]
  large?: boolean
}

export const ScriptLine = ({ script, slots, logograms, large }: ScriptLineProps) => {
  const { label, era } = scripts[script]
  return (
    <section className={`script-line script-line--${script}`} aria-label={label}>
      <header className="script-line__head">
        <span className="script-line__label">{label}</span>
        <span className="script-line__era">{era}</span>
      </header>
      <div className={`script-line__glyphs${large ? ' is-large' : ''}`}>
        {slots.length === 0 && (
          <span className="script-line__empty" aria-hidden="true">&middot;&nbsp;&middot;&nbsp;&middot;</span>
        )}
        {toWords(slots).map((word, w) => (
          <span key={w} className="script-line__word">
            {word.map((id, i) => {
              const logo = logograms.find((l) => l.id === id)
              if (!logo) return null
              return (
                <Link
                  key={i}
                  to={`/hieroglyphics/${logo.id}`}
                  className={`glyph-chip glyph--${script}`}
                  aria-label={`${label} ${logo.name}`}
                  title={logo.name}
                >
                  <span aria-hidden="true">{glyphFor(languageFor[script], logo)}</span>
                </Link>
              )
            })}
          </span>
        ))}
      </div>
    </section>
  )
}
