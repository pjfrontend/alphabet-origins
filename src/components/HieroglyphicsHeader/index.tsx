import { Link } from 'react-router-dom'
import { useAppSelector } from '../../store/hooks'
import './style.css'

/** The strip of 22 hieroglyphs that works as the letter picker. */
export const HieroglyphicsHeader = ({ activeId }: { activeId: number }) => {
  const logograms = useAppSelector((s) => s.logograms)

  return (
    <nav className="letter-grid" aria-label="Choose a letter">
      {logograms.map((logo) => {
        const active = logo.id === activeId
        return (
          <Link
            key={logo.id}
            to={`/hieroglyphics/${logo.id}`}
            className={`letter-tile${active ? ' is-active' : ''}`}
            aria-current={active ? 'true' : undefined}
            aria-label={`${logo.name}, ${logo.meaning}`}
          >
            <span className="letter-tile__glyph glyph--hieroglyph" aria-hidden="true">{logo.hieroglyph}</span>
            <span className="letter-tile__name" aria-hidden="true">{logo.name}</span>
          </Link>
        )
      })}
    </nav>
  )
}
