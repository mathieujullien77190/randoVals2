import Button from '@/components/UI/Button'
import DateInput from '@/components/UI/DateInput'
import Select from '@/components/UI/Select'
import { FILTERS_CLASS, PERIOD_CLASS, QUARTER_OPTIONS, UPCOMING } from './constants'
import { toOptions } from './helpers'
import type { FiltersUIProps } from './types'

const FiltersUI = ({ years, categories, filters, onFilterChange, onReset }: FiltersUIProps) => (
  <div className={FILTERS_CLASS}>
    <div className={PERIOD_CLASS}>
      <Button active={filters.period === 'upcoming'} onClick={() => onFilterChange(UPCOMING)}>À venir</Button>
      <Button active={filters.period === 'all'} onClick={() => onFilterChange({ period: 'all' })}>Tout</Button>
    </div>
    <Select label="Année" emptyLabel="Toutes" value={filters.year} options={toOptions(years)} onChange={(year) => onFilterChange({ year })} />
    <Select label="Trimestre" emptyLabel="Tous" value={filters.quarter} options={QUARTER_OPTIONS} onChange={(quarter) => onFilterChange({ quarter })} />
    <DateInput label="Du" value={filters.from} onChange={(from) => onFilterChange({ from })} />
    <DateInput label="Au" value={filters.to} onChange={(to) => onFilterChange({ to })} />
    <Select
      label="Catégorie"
      emptyLabel="Toutes"
      className="col-span-2 lg:col-span-1"
      value={filters.category}
      options={toOptions(categories)}
      onChange={(category) => onFilterChange({ category })}
    />
    <Button className="col-span-2 lg:col-span-3" onClick={onReset}>Réinitialiser les filtres</Button>
  </div>
)

export default FiltersUI
