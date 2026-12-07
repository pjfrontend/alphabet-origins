export interface LogogramType {
  id?: number
  name?: string
  sound?: string
  phoenician?: string
  meaning?: string
  hieroglyph?: string
  greek?: string
  latin?: string | null
  note?: string
}

export interface StateType {
  logograms: LogogramType[]
  id: number
  letterMappings: Record<string, number>
  search: string
}

export type ActionType =
  | { type: 'setId'; payload: number }
  | { type: 'setSearch'; payload: string }

export interface ParamType {
  id?: string
}

export enum Language {
  LATIN = 'latin',
  GREEK = 'greek',
  PHOEN = 'phoenician',
  HIERO = 'hieroglyph',
}
