import { ACCENT_CLASSES, BADGE_CLASSES, CANCELLED_CARD_CLASS, CARD_CLASS, DEFAULT_ACCENT_CLASS, DEFAULT_BADGE_CLASS } from './constants'
import type { Hike, PhoneLink } from './types'

export const badgeClass = (type: string): string => BADGE_CLASSES[type.toLowerCase()] ?? DEFAULT_BADGE_CLASS

export const isCancelled = (hike: Hike): boolean => /annul/i.test(`${hike.time} ${hike.leaders} ${hike.info}`)

/** Une cellule peut contenir plusieurs numéros, avec des espaces ou des points. */
export const toPhoneLinks = (raw: string): PhoneLink[] =>
  (raw.match(/0\d(?:[ .]?\d{2}){4}/g) ?? []).map((label) => ({ label, href: `tel:${label.replace(/\D/g, '')}` }))

export const cardClass = (type: string, cancelled: boolean): string =>
  `${cancelled ? CANCELLED_CARD_CLASS : CARD_CLASS} ${ACCENT_CLASSES[type.toLowerCase()] ?? DEFAULT_ACCENT_CLASS}`

/** Ajoute l'unité à un nombre saisi seul : « 30 » devient « 30 km », « 30 km » reste tel quel. */
export const withUnit = (value: string, unit: string): string =>
  /^\d+([.,]\d+)?$/.test(value) ? `${value} ${unit}` : value
