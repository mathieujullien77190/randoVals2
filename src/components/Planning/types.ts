import type { Filters } from '@/components/Filters'
import type { Hike } from '@/components/HikeCard'
import type { Season } from '@/lib/vault'

export interface Day {
  id: string
  label: string
  /** Absente si la cellule date est vide ou illisible. */
  date?: Date
  hikes: Hike[]
}

export interface PlanningProps {
  seasons: Season[]
}

export interface PlanningUIProps {
  years: string[]
  categories: string[]
  filters: Filters
  days: Day[]
  count: number
  loading: boolean
  error: string
  updatedAt: string
  onFilterChange: (changes: Partial<Filters>) => void
  onReset: () => void
}
