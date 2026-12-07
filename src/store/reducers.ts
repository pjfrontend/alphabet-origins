import logogramsData from '../data/phoenician.json'
import latinLettersMapping from '../data/latin_id.json'
import type { StateType, ActionType } from './types'
import { SET_ID, SET_SEARCH } from './constants'

export const initialState: StateType = {
  logograms: logogramsData,
  id: -1,
  letterMappings: latinLettersMapping,
  search: '',
}

export const rootReducer = (state: StateType = initialState, action: ActionType): StateType => {
  switch (action.type) {
    case SET_ID:
      return { ...state, id: action.payload }
    case SET_SEARCH:
      return { ...state, search: action.payload }
    default:
      return state
  }
}
