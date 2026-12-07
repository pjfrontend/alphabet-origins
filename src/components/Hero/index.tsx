import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { hero, scripts } from '../../content'
import type { ScriptKey } from '../../content'
import type { LogogramType } from '../../store/types'
import { firstVariant } from '../../lib/transliterate'
import './style.css'

const order: ScriptKey[] = ['hieroglyph', 'phoenician', 'greek', 'latin']

/** Guarded because jsdom has no scrollIntoView. */
const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView?.({ behavior: 'smooth', block: 'start' })
}

export const Hero = ({ sample }: { sample: LogogramType }) => {
  const glyph = (key: ScriptKey) =>
    key === 'greek' || key === 'latin' ? firstVariant(sample[key]) : (sample[key] ?? '')

  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 id="hero-title" className="hero__title">{hero.title}</h1>
        <p className="hero__lead">{hero.lead}</p>
        <div className="hero__actions">
          <button type="button" className="btn btn--primary" onClick={() => scrollToId('atlas')}>
            {hero.primaryCta}
          </button>
          <Link to="/write" className="btn btn--ghost">{hero.secondaryCta}</Link>
        </div>
      </div>

      <div className="hero__visual" aria-hidden="true">
        <div className="loop">
          {order.map((key, i) => (
            <div className="loop__step" key={key}>
              <div className={`loop__cell loop__cell--${key}`} style={{ '--i': i } as CSSProperties}>
                <span className={`loop__glyph glyph--${key}`}>{glyph(key)}</span>
                <span className="loop__label">{scripts[key].label}</span>
              </div>
              {i < order.length - 1 && <span className="loop__arrow">&rarr;</span>}
            </div>
          ))}
        </div>
        <p className="loop__caption">
          {sample.name} was a picture of <em>{sample.meaning}</em>.
        </p>
      </div>
    </section>
  )
}
