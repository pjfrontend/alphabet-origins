import { setId, setSearch } from './actions'

describe('actions', () => {
  it('setId creates the action', () => {
    expect(setId(2)).toEqual({ type: 'setId', payload: 2 })
  })

  it('setSearch creates the action', () => {
    expect(setSearch('abc')).toEqual({ type: 'setSearch', payload: 'abc' })
  })
})
