import { rootReducer, initialState } from './reducers'
import { setId, setSearch } from './actions'
import type { ActionType } from './types'

describe('rootReducer', () => {
  it('returns the initial state', () => {
    expect(rootReducer(undefined, { type: '@@init' } as unknown as ActionType)).toEqual(initialState)
  })

  it('sets an id', () => {
    expect(rootReducer(undefined, setId(2)).id).toBe(2)
  })

  it('sets the search text', () => {
    expect(rootReducer(undefined, setSearch('hello')).search).toBe('hello')
  })

  it('ships all 22 letters', () => {
    expect(initialState.logograms).toHaveLength(22)
  })
})
