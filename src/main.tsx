import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { HashRouter } from 'react-router-dom'
import store from './store'
import { App } from './containers/App'
import './index.css'

// Handy for poking around in the console while developing. Dev builds only.
if (import.meta.env.DEV) {
  ;(window as unknown as { store: typeof store }).store = store
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <HashRouter>
        <App />
      </HashRouter>
    </Provider>
  </StrictMode>,
)
