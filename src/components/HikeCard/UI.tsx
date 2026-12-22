import BulletList from '@/components/UI/BulletList'
import Chip from '@/components/UI/Chip'
import LinkButton from '@/components/UI/LinkButton'
import { MAPS_BUTTON_CLASS } from './constants'
import { withUnit } from './helpers'
import type { HikeCardUIProps } from './types'

const HikeCardUI = ({ hike, badgeClass, cancelled, cardClass, phones, mapsLink, leaders }: HikeCardUIProps) => (
  <article className={cardClass}>
    <header className="flex items-center gap-2">
      <Chip strong colorClass={badgeClass}>{hike.type || 'Sortie'}</Chip>
      {cancelled && <span className="text-xs font-bold uppercase text-red-700">Annulée</span>}
      {hike.time && <span className="ml-auto text-lg font-bold">{hike.time}</span>}
    </header>
    {hike.info && <p className="mt-2 font-medium">{hike.info}</p>}
    <dl className="mt-2 space-y-1 text-sm text-stone-600">
      {leaders.length > 0 && (
        <div>
          <dt className="font-semibold">Animateurs :</dt>
          <dd>
            <BulletList items={leaders} />
          </dd>
        </div>
      )}
      {leaders.length === 0 && hike.leaders && <div>{hike.leaders}</div>}
      {hike.meetingPoint && (
        <div>
          <dt className="inline font-semibold">Départ : </dt>
          <dd className="inline">
            {hike.meetingPoint}
            {mapsLink && (
              <a href={mapsLink} target="_blank" rel="noreferrer" className={MAPS_BUTTON_CLASS} aria-label="Carte : ouvrir dans Google Maps" title="Ouvrir dans Google Maps">
                🗺️ Carte
              </a>
            )}
          </dd>
        </div>
      )}
    </dl>
    {(hike.distance || hike.carpool || hike.count) && (
      <p className="mt-3 flex flex-wrap gap-2">
        {hike.distance && <Chip icon="🚗">{withUnit(hike.distance, 'km')}</Chip>}
        {hike.carpool && <Chip icon="💶">{withUnit(hike.carpool, '€')}</Chip>}
        {hike.count && <Chip icon="👥">{hike.count}</Chip>}
      </p>
    )}
    {phones.length > 0 && (
      <div className="mt-3 flex flex-wrap gap-2">
        {phones.map((phone) => (
          <LinkButton key={phone.href} href={phone.href}>
            Appeler {phone.label}
          </LinkButton>
        ))}
      </div>
    )}
  </article>
)

export default HikeCardUI
