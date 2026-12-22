export interface Hike {
  id: string
  type: string
  time: string
  leaders: string
  phone: string
  info: string
  meetingPoint: string
  distance: string
  carpool: string
  count: string
}

export interface HikeCardProps {
  hike: Hike
}

export interface PhoneLink {
  label: string
  href: string
}

export interface HikeCardUIProps {
  hike: Hike
  badgeClass: string
  cancelled: boolean
  cardClass: string
  phones: PhoneLink[]
  /** Absent si le lieu de départ ne contient pas de point GPS. */
  mapsLink?: string
  /** Vide si la cellule contient une annulation plutôt que des noms. */
  leaders: string[]
}
