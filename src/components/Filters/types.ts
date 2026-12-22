export type Period = 'upcoming' | 'all'

/** Une chaîne vide signifie « pas de filtre ». */
export interface Filters {
  period: Period
  year: string
  quarter: string
  /** Bornes au format AAAA-MM-JJ, celui des champs date. */
  from: string
  to: string
  category: string
}

export interface FiltersProps {
  years: string[]
  categories: string[]
  filters: Filters
  onFilterChange: (changes: Partial<Filters>) => void
  onReset: () => void
}

export type FiltersUIProps = FiltersProps
