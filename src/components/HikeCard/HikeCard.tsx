import HikeCardUI from './UI'
import { badgeClass, cardClass, isCancelled, toMapsLink, toPhoneLinks } from './helpers'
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
      mapsLink={toMapsLink(hike.meetingPoint)}
      leaders={/annul/i.test(hike.leaders) ? [] : toLeaders(hike.leaders)}
    />
  )
}

export default HikeCard
