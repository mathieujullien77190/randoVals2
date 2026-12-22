import type { Filters } from './types'

export const FILTERS_CLASS = 'grid grid-cols-2 items-end gap-2 pt-3 lg:grid-cols-4'
export const PERIOD_CLASS = 'col-span-2 grid grid-cols-2 gap-1 rounded-full bg-white p-1'
export const QUARTER_OPTIONS = ['1', '2', '3', '4'].map((quarter) => ({ value: quarter, label: `T${quarter}` }))
/** « À venir » efface les filtres de date, qui montreraient des randos passées. */
export const UPCOMING: Partial<Filters> = { period: 'upcoming', year: '', quarter: '', from: '', to: '' }
