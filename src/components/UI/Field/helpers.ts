import { LABEL_CLASS } from './constants'

export const fieldClass = (extra?: string): string => (extra ? `${LABEL_CLASS} ${extra}` : LABEL_CLASS)
