import HikeCardUI from './UI'
import { badgeClass, cardClass, isCancelled, toPhoneLinks } from './helpers'
import { toLeaders } from './leaders'
import type { HikeCardProps } from './types'

const HikeCard = ({ hike }: HikeCardProps) => {
  const cancelled = isCancelled(hike)

  return (
    <HikeCardUI
      hike={hike}
      badgeClass={badgeClass(hike.type)}
      cancelled={cancelled}
      cardClass={cardClass(hike.type, cancelled)}
      phones={toPhoneLinks(hike.phone)}
      leaders={/annul/i.test(hike.leaders) ? [] : toLeaders(hike.leaders)}
    />
  )
}

export default HikeCard
