import type { CSSProperties } from 'react'
import { scripts } from '../../content'
import type { ScriptKey } from '../../content'
import { variants } from '../../lib/transliterate'
import './style.css'

interface LogogramBoxProps {
  script: ScriptKey
  symbol?: string | null
  /** position in the journey, used to stagger the entrance animation */
  index?: number
}

export const LogogramBox = ({ script, symbol, index = 0 }: LogogramBoxProps) => {
  const { label, era, blurb } = scripts[script]
  const [main, ...others] = script === 'greek' || script === 'latin' ? variants(symbol) : [symbol ?? '']
  const missing = !main

  return (
    <figure
      className={`logogram logogram--${script}${missing ? ' logogram--missing' : ''}`}
      style={{ '--i': index } as CSSProperties}
    >
      <div className={`logogram__glyph glyph--${script}`} aria-hidden="true">
        {missing ? '\u2014' : main}
      </div>
      <figcaption className="logogram__caption">
        <span className="logogram__script">{label}</span>
        <span className="logogram__era">{era}</span>
        <span className="logogram__blurb">
          {missing ? 'Never made the trip.' : blurb}
        </span>
        {others.length > 0 && <span className="logogram__also">also {others.join('  ')}</span>}
      </figcaption>
      {/* screen readers get the glyph as text, once */}
      <span className="sr-only">{missing ? 'none' : [main, ...others].join(', ')}</span>
    </figure>
  )
}
