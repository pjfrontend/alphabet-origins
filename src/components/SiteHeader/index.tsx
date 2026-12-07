import { NavLink } from 'react-router-dom'
import './style.css'

export const SiteHeader = () => (
  <header className="site-header">
    <div className="shell site-header__inner">
      <NavLink to="/" className="brand" aria-label="Alphabet Origins, home">
        <span className="brand__mark glyph--phoenician" aria-hidden="true">{'\u{10900}'}</span>
        <span className="brand__text">Alphabet Origins</span>
      </NavLink>
      <nav className="site-nav" aria-label="Main">
        <NavLink to="/" end className="site-nav__link">Atlas</NavLink>
        <NavLink to="/write" className="site-nav__link">Write</NavLink>
      </nav>
    </div>
  </header>
)
