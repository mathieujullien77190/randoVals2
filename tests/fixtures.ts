/** Données inventées, au format des tableaux. */
import { vi } from 'vitest'

export const HEADER = 'Jour,Date,Type,H. départ,Animateurs,Tél.,Info,Lieu,AR,Covoit.,Nbre'

export const csv = (...lines: string[]): string => ['Planning', HEADER, ...lines].join('\n')

export const tabsHtml = (...tabs: [name: string, gid: string][]): string =>
  tabs.map(([name, gid]) => `items.push({name: "${name}", pageUrl: "x", gid: "${gid}"});`).join('\n')

/** Remplace fetch par des réponses choisies selon l'adresse demandée. */
export const stubSheets = (html: string, sheets: Record<string, string>) => {
  const fetchMock = vi.fn(async (url: string) => {
    const gid = url.match(/gid=(\d+)/)?.[1]
    return new Response(gid ? sheets[gid] : html)
  })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}
