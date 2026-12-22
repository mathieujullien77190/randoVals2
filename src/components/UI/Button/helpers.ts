import { ACTIVE_CLASS, BASE_CLASS, IDLE_CLASS } from './constants'

export const buttonClass = (active: boolean, extra = ''): string =>
  `${BASE_CLASS} ${active ? ACTIVE_CLASS : IDLE_CLASS} ${extra}`
