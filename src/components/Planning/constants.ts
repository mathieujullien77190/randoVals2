import type { Filters } from '@/components/Filters'

export const DEFAULT_FILTERS: Filters = { period: 'upcoming', year: '', quarter: '', from: '', to: '', category: '' }
export const HEADER_CLASS =
  'sticky top-0 z-10 bg-linear-to-br from-emerald-900 to-emerald-700 py-2 pt-[max(0.5rem,env(safe-area-inset-top))] text-white shadow-lg'
export const CONTAINER_CLASS = 'mx-auto w-full max-w-6xl px-3'
