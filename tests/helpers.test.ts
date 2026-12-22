import { describe, expect, it } from 'vitest'
import { cardClass, badgeClass, isCancelled, toMapsLink, toPhoneLinks, withUnit } from '@/components/HikeCard/helpers'
import { toLeaders } from '@/components/HikeCard/leaders'
import type { Filters } from '@/components/Filters'
import { DEFAULT_FILTERS } from '@/components/Planning/constants'
import { categoriesOf, categoryOf, filterDays, formatDay, mergeSheets, parseDate, toDays, yearsOf } from '@/components/Planning/helpers'
import { HEADER } from './fixtures'

const row = (line: string) => line.split(',')
const rows = (...lines: string[]) => [HEADER, ...lines].map(row)

describe('dates', () => {
  it('lit les saisies approximatives', () => {
    expect(parseDate('6/01/2027')).toEqual(new Date(2027, 0, 6))
    expect(parseDate('10/082026')).toEqual(new Date(2026, 7, 10))
    expect(parseDate('14//09/2026')).toEqual(new Date(2026, 8, 14))
    expect(parseDate('bientôt')).toBeUndefined()
  })

  it('les écrit toutes de la même façon', () => {
    expect(formatDay(new Date(2027, 0, 6))).toBe('Mercredi 06 Janvier 2027')
  })
})

describe('toDays', () => {
  it('rend une liste vide sans ligne d’en-tête', () => {
    expect(toDays([['rien'], []])).toEqual([])
  })

  it('rattache les lignes sans date au bon jour', () => {
    const days = toDays(
      rows(
        ',,Dynamique,8h,Anne',
        ',,Grande',
        'Mercredi,06/01/2027,Moyenne,X,Paul,,,,-,-,-',
        ',,Petite,14h,Zoé,,,,30,3,4',
        ',,Balade',
        'Jeudi,,Moyenne',
        ',,Grande,9h',
        ',,Petite,10h',
        'Dimanche,,Balade,11h',
        ',,Dynamique,7h',
      ),
    )

    expect(days.map((day) => day.label)).toEqual(['Mercredi 06 Janvier 2027', 'Jeudi', 'Dimanche', 'Date non précisée'])
    expect(days[0].hikes.map((hike) => hike.type)).toEqual(['Dynamique', 'Moyenne', 'Petite'])
    expect(days[0].hikes[1]).toMatchObject({ time: '', distance: '', carpool: '', count: '' })
  })

  it('accepte des lignes trop courtes', () => {
    expect(toDays([['Jour'], []])).toEqual([])
  })
})

const days = toDays(
  rows(
    'Mercredi,06/01/2027,  moyenne ,14h,Paul',
    'Mercredi,08/07/2026,,9h,Zoé',
    'Dimanche,,Balade,11h',
  ),
)

describe('fusion des onglets', () => {
  it('trie par date et ne garde qu’une fois les randos recopiées', () => {
    const merged = mergeSheets([days, days])

    expect(merged.map((day) => day.label)).toEqual(['Mercredi 08 Juillet 2026', 'Mercredi 06 Janvier 2027', 'Dimanche'])
    expect(merged.flatMap((day) => day.hikes)).toHaveLength(3)
    expect(mergeSheets([[days[2], days[0]]])[1].label).toBe('Dimanche')
    expect(mergeSheets([[days[2], { ...days[2], label: 'Lundi' }]])).toHaveLength(2)
  })

  it('liste les années et les catégories', () => {
    expect(yearsOf(days)).toEqual(['2026', '2027'])
    expect(categoriesOf(days)).toEqual(['Balade', 'Moyenne', 'Sortie'])
    expect(categoryOf(days[0].hikes[0])).toBe('Moyenne')
  })
})

describe('filterDays', () => {
  const labels = (changes: Partial<Filters>) =>
    filterDays(days, { ...DEFAULT_FILTERS, period: 'all', ...changes }, new Date(2026, 11, 1)).map((day) => day.label.split(' ').at(-1))

  it.each([
    [{}, ['2027', '2026', 'Dimanche']],
    [{ period: 'upcoming' as const }, ['2027', 'Dimanche']],
    [{ year: '2026' }, ['2026']],
    [{ quarter: '3' }, ['2026']],
    [{ from: '2027-01-01' }, ['2027']],
    [{ to: '2026-12-31' }, ['2026']],
    [{ category: 'Balade' }, ['Dimanche']],
  ])('%o', (changes, expected) => {
    expect(labels(changes)).toEqual(expected)
  })
})

describe('carte', () => {
  const hike = days[0].hikes[0]

  it('choisit les couleurs selon le type', () => {
    expect(badgeClass('Dynamique')).toContain('red')
    expect(badgeClass('autre')).toContain('stone')
    expect(cardClass('grande', false)).toContain('border-l-orange-500')
    expect(cardClass('autre', true)).toContain('bg-red-50')
  })

  it('repère les annulations', () => {
    expect(isCancelled(hike)).toBe(false)
    expect(isCancelled({ ...hike, info: 'ANNULÉ pluie' })).toBe(true)
  })

  it('extrait les téléphones', () => {
    expect(toPhoneLinks('06 11.22 33 44 / 0655667788')).toEqual([
      { label: '06 11.22 33 44', href: 'tel:0611223344' },
      { label: '0655667788', href: 'tel:0655667788' },
    ])
    expect(toPhoneLinks('aucun')).toEqual([])
  })

  it('ajoute l’unité aux nombres seuls', () => {
    expect(withUnit('30', 'km')).toBe('30 km')
    expect(withUnit('3,5', '€')).toBe('3,5 €')
    expect(withUnit('30 km', 'km')).toBe('30 km')
  })
})

describe('toLeaders', () => {
  it.each([
    ['', []],
    ['Anne Durand - Paul Petit', ['Anne Durand', 'Paul Petit']],
    ['anne DURAND et paul petit', ['Anne Durand', 'Paul Petit']],
    ['Anne et Paul Durand', ['Anne et Paul Durand']],
    ['Jean Louis et Zoé   Durand', ['Jean-Louis et Zoé Durand']],
    ['J,Paul Durand / Zoé Petit', ['J-Paul Durand', 'Zoé Petit']],
    ['anne durand paul petit', ['Anne Durand', 'Paul Petit']],
    ['D. Durand. & M. C Petit', ['D. Durand', 'M. C Petit']],
    ['JP&Anne Durand', ['JP&Anne Durand']],
    ['Anne Durand $ Guy    et Zoé Petit', ['Anne Durand', 'Guy', 'Zoé Petit']],
  ])('« %s »', (raw, expected) => {
    expect(toLeaders(raw)).toEqual(expected)
  })
})

describe('toMapsLink', () => {
  const base = 'https://www.google.com/maps/search/?api=1&query='

  it('lit un point GPS avec des points ou des virgules décimales', () => {
    expect(toMapsLink('Parking GPS :44.8399, 3.8197')).toBe(`${base}44.8399,3.8197`)
    expect(toMapsLink('Parking 45,081509, 3,893378')).toBe(`${base}45.081509,3.893378`)
    expect(toMapsLink('GPS : 45.0895,3.7440')).toBe(`${base}45.0895,3.7440`)
  })

  it('ne renvoie rien sans point GPS', () => {
    expect(toMapsLink('Parking D 28, 12,200 kms')).toBeUndefined()
  })
})
