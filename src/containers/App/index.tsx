import { Route, Routes } from 'react-router-dom'
import { footer } from '../../content'
import { SiteHeader } from '../../components/SiteHeader'
import { EtymologyPage } from '../EtymologyPage'
import { WriteHieroglyphics } from '../WriteHieroglyphics'
import './style.css'

export const App = () => (
  <div className="App">
    <SiteHeader />
    <main>
      <Routes>
        <Route path="/write" element={<WriteHieroglyphics />} />
        <Route path="/hieroglyphics/:id" element={<EtymologyPage />} />
        <Route path="*" element={<EtymologyPage />} />
      </Routes>
    </main>
    <footer className="site-footer">
      <div className="shell">
        <p>
          {footer.source}{' '}
          <a href={footer.sourceUrl} target="_blank" rel="noreferrer">{footer.sourceLabel}</a>{' '}
          {footer.sourceSuffix}
        </p>
        <p className="site-footer__fonts">{footer.fonts}</p>
      </div>
    </footer>
  </div>
)
