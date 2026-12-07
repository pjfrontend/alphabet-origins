import type { ActionType } from './types'
import { SET_ID, SET_SEARCH } from './constants'

export const setId = (payload: number): ActionType => ({ type: SET_ID, payload })

export const setSearch = (payload: string): ActionType => ({ type: SET_SEARCH, payload })
