import type { Hike } from '@/components/HikeCard'
import type { Filters } from '@/components/Filters'
import type { Day } from './types'

/** Tolère les saisies du type « 10/082026 » ou « 14//09/2026 ». */
export const parseDate = (raw: string): Date | undefined => {
  const match = raw.match(/(\d{1,2})\/+(\d{2})\/*(\d{4})/)
  return match ? new Date(Number(match[3]), Number(match[2]) - 1, Number(match[1])) : undefined
}

/** « Mercredi 06 Janvier 2027 » */
export const formatDay = (date: Date): string =>
  date
    .toLocaleDateString('fr-FR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })
    .replace(/(^|\s)\p{Ll}/gu, (start) => start.toUpperCase())

/**
 * Colonnes : Jour, Date, Type, H. départ, Animateurs, Tél., Info, Lieu, AR, Covoit., Nbre.
 * La date est au milieu du bloc : les lignes « Dynamique » et « Grande » sans date
 * appartiennent à la date qui suit, les autres à la date qui précède.
 */
export const toDays = (rows: string[][]): Day[] => {
  const header = rows.findIndex((row) => row[0]?.trim().toLowerCase() === 'jour')
  if (header < 0) return []

  const days: Day[] = []
  let pending: Hike[] = []

  rows.slice(header + 1).forEach((row, index) => {
    const [weekday, rawDate, type, time, leaders, phone, info, meetingPoint, distance, carpool, count] = Array.from(
      { length: 11 },
      (_, i) => (row[i] ?? '').trim(),
    )
    const value = (cell: string) => (cell === '-' ? '' : cell)
    const hike = { id: String(index), type, time: /^x$/i.test(time) ? '' : time, leaders, phone, info, meetingPoint, distance: value(distance), carpool: value(carpool), count: value(count) }
    const filled = [time, leaders, phone, info, meetingPoint].some(Boolean)

    if (weekday || rawDate) {
      const date = parseDate(rawDate)
      const label = date ? formatDay(date) : `${weekday} ${rawDate}`.trim()
      days.push({ id: String(index), label, date, hikes: filled ? [...pending, hike] : pending })
      pending = []
    } else if (/^(dynamique|grande)$/i.test(type)) {
      if (filled) pending.push(hike)
    } else if (filled) {
      days.at(-1)?.hikes.push(hike)
    }
  })

  if (pending.length) days.push({ id: 'end', label: 'Date non précisée', hikes: pending })
  return days.filter((day) => day.hikes.length > 0)
}

const normalize = (text: string): string => text.trim().replace(/\s+/g, ' ').toLowerCase()

export const categoryOf = (hike: Hike): string => {
  const type = normalize(hike.type) || 'sortie'
  return type[0].toUpperCase() + type.slice(1)
}

/**
 * Réunit tous les onglets en une seule liste triée par date.
 * Une rando recopiée à l'identique d'un onglet à l'autre n'apparaît qu'une fois.
 */
export const mergeSheets = (sheets: Day[][]): Day[] => {
  const merged = new Map<string, Day>()
  const seen = new Set<string>()

  sheets.forEach((days, sheetIndex) => {
    days.forEach((day) => {
      const key = day.date ? String(day.date.getTime()) : day.label
      day.hikes.forEach((hike) => {
        const signature = normalize([key, hike.type, hike.time, hike.leaders, hike.info, hike.meetingPoint].join('|'))
        if (seen.has(signature)) return
        seen.add(signature)
        const target = merged.get(key) ?? { ...day, id: key, hikes: [] }
        target.hikes.push({ ...hike, id: `${sheetIndex}-${hike.id}` })
        merged.set(key, target)
      })
    })
  })

  return [...merged.values()].sort((a, b) => (a.date?.getTime() ?? Infinity) - (b.date?.getTime() ?? Infinity))
}

export const yearsOf = (days: Day[]): string[] =>
  [...new Set(days.flatMap((day) => (day.date ? [String(day.date.getFullYear())] : [])))].sort()

export const categoriesOf = (days: Day[]): string[] =>
  [...new Set(days.flatMap((day) => day.hikes.map(categoryOf)))].sort((a, b) => a.localeCompare(b, 'fr'))

const toInputDate = (date: Date): string =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

const matchesDate = (date: Date | undefined, filters: Filters, today: string): boolean => {
  // Sans date lisible, la rando n'est visible que si aucun filtre de date n'est posé.
  if (!date) return !filters.year && !filters.quarter && !filters.from && !filters.to
  const value = toInputDate(date)
  return (
    (filters.period === 'all' || value >= today) &&
    (!filters.year || String(date.getFullYear()) === filters.year) &&
    (!filters.quarter || String(Math.floor(date.getMonth() / 3) + 1) === filters.quarter) &&
    (!filters.from || value >= filters.from) &&
    (!filters.to || value <= filters.to)
  )
}

export const filterDays = (days: Day[], filters: Filters, now: Date): Day[] => {
  const today = toInputDate(now)

  return days
    .filter((day) => matchesDate(day.date, filters, today))
    .map((day) => ({
      ...day,
      hikes: day.hikes.filter((hike) => !filters.category || categoryOf(hike) === filters.category),
    }))
    .filter((day) => day.hikes.length > 0)
}
