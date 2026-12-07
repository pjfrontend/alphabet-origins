import type { ReactElement } from 'react'
import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { legacy_createStore as createStore } from 'redux'
import { rootReducer } from './store/reducers'

/** Render with a fresh store and an in-memory router starting at `route`. */
export const renderWithProviders = (ui: ReactElement, route = '/') => {
  const store = createStore(rootReducer)
  const utils = render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
    </Provider>,
  )
  return { store, ...utils }
}
