import { Link } from 'react-router-dom'
import { Divider } from '../Divider'
import { LogogramBox } from '../LogogramBox'
import type { LogogramType } from '../../store/types'
import './style.css'

interface EtymologyCardProps {
  logogram: LogogramType
  total: number
  prevId: number
  nextId: number
}

export const EtymologyCard = ({ logogram, total, prevId, nextId }: EtymologyCardProps) => {
  const { id, name, sound, meaning, hieroglyph, phoenician, greek, latin, note } = logogram
  const extra = note ?? (!latin ? 'Latin never adopted a descendant of this letter.' : undefined)

  return (
    <article className="specimen" aria-labelledby="specimen-title">
      <header className="specimen__head">
        <p className="eyebrow">
          Letter {String(id).padStart(2, '0')} of {total}
        </p>
        <h3 id="specimen-title" className="specimen__name">
          {name}
          {sound && (
            <span className="specimen__sound" title="Approximate sound (IPA)">
              /{sound}/
            </span>
          )}
        </h3>
        <p className="specimen__meaning">
          means <em>&ldquo;{meaning}&rdquo;</em>
        </p>
      </header>

      {/* keyed on the letter so the entrance animation replays on every change */}
      <div className="journey" key={id}>
        <LogogramBox script="hieroglyph" symbol={hieroglyph} index={0} />
        <Divider />
        <LogogramBox script="phoenician" symbol={phoenician} index={1} />
        <Divider />
        <LogogramBox script="greek" symbol={greek} index={2} />
        <Divider />
        <LogogramBox script="latin" symbol={latin} index={3} />
      </div>

      {extra && <p className="specimen__note">{extra}</p>}

      <nav className="pager" aria-label="Previous and next letter">
        <Link to={`/hieroglyphics/${prevId}`} className="btn btn--ghost" rel="prev">
          <span aria-hidden="true">&larr;</span> Previous
        </Link>
        <Link to={`/hieroglyphics/${nextId}`} className="btn btn--ghost" rel="next">
          Next <span aria-hidden="true">&rarr;</span>
        </Link>
      </nav>
    </article>
  )
}
