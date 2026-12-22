import HikeCard from '@/components/HikeCard'
import { CARDS_CLASS, DAY_CLASS } from './constants'
import type { DaySectionUIProps } from './types'

const DaySectionUI = ({ day }: DaySectionUIProps) => (
  <section>
    <h2 className={DAY_CLASS}>{day.label}</h2>
    <div className={CARDS_CLASS}>
      {day.hikes.map((hike) => (
        <HikeCard key={hike.id} hike={hike} />
      ))}
    </div>
  </section>
)

export default DaySectionUI
