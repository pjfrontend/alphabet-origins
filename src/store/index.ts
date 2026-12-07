import { legacy_createStore as createStore } from 'redux'
import { rootReducer } from './reducers'

// `legacy_createStore` is the same function as the old `createStore`, minus the
// deprecation strikethrough. Swap to Redux Toolkit's configureStore if this grows.
const store = createStore(rootReducer)

export default store
