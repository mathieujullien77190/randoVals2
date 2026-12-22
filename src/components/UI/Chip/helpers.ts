import { BASE_CLASS, NEUTRAL_CLASS } from './constants'

export const chipClass = (strong: boolean, colorClass = NEUTRAL_CLASS): string =>
  `${BASE_CLASS} ${strong ? 'font-bold' : 'font-medium'} ${colorClass}`
