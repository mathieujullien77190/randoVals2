import DaySection from '@/components/DaySection'
import Filters from '@/components/Filters'
import { CONTAINER_CLASS, HEADER_CLASS } from './constants'
import type { PlanningUIProps } from './types'

const PlanningUI = (props: PlanningUIProps) => (
  <div className="min-h-dvh pb-8">
    <header className={HEADER_CLASS}>
      <div className={CONTAINER_CLASS}>
        <h1 className="text-lg font-extrabold sm:text-2xl tracking-tight">🥾 Planning rando</h1>
        <p className="text-xs text-emerald-100" aria-live="polite">
          {props.loading ? 'Chargement…' : props.updatedAt && `Mis à jour le ${props.updatedAt}`}
        </p>
      </div>
    </header>

    <div className={CONTAINER_CLASS}>
      <Filters
        years={props.years}
        categories={props.categories}
        filters={props.filters}
        onFilterChange={props.onFilterChange}
        onReset={props.onReset}
      />
    </div>

    <main className={`${CONTAINER_CLASS} space-y-6 p-3`}>
      {props.error && (
        <p role="alert" className="rounded-xl bg-red-100 p-3 text-sm text-red-800">{props.error}</p>
      )}
      {!props.loading && !props.error && props.days.length === 0 && (
        <p className="p-6 text-center text-stone-500">Aucune rando renseignée pour cette sélection.</p>
      )}
      {!props.loading && props.count > 0 && (
        <p className="text-sm text-stone-500" aria-live="polite">{props.count} rando{props.count > 1 ? 's' : ''}</p>
      )}
      {props.days.map((day) => (
        <DaySection key={day.id} day={day} />
      ))}
    </main>
  </div>
)

export default PlanningUI
