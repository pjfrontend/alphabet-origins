import { useDispatch, useSelector } from 'react-redux'
import type { StateType } from './types'

export const useAppSelector = <T,>(selector: (state: StateType) => T): T =>
  useSelector<StateType, T>(selector)

export const useAppDispatch = () => useDispatch()
