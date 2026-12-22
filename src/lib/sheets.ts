/**
 * Lecture seule des Google Sheets publics.
 * Ce fichier ne fait que des requêtes GET (export / affichage) : rien n'est écrit dans les tableaux.
 */
import Papa from 'papaparse'

export interface Tab {
  name: string
  gid: string
}

const BASE = 'https://docs.google.com/spreadsheets/d'

const readText = async (url: string, signal?: AbortSignal): Promise<string> => {
  const response = await fetch(url, { method: 'GET', cache: 'no-store', credentials: 'omit', signal })
  if (!response.ok) throw new Error(`Google Sheets a répondu ${response.status}`)
  return response.text()
}

/** Liste des onglets, lue dans la page d'affichage publique du tableau. */
export const fetchTabs = async (sheetId: string, signal?: AbortSignal): Promise<Tab[]> => {
  const html = await readText(`${BASE}/${sheetId}/htmlview`, signal)
  const matches = html.matchAll(/items\.push\(\{name: "((?:[^"\\]|\\.)*)"[^}]*?gid: "(\d+)"/g)
  const tabs = [...matches].map(([, name, gid]) => ({
    name: name
      .replace(/\\x([0-9a-f]{2})/gi, (_, hex: string) => String.fromCharCode(parseInt(hex, 16)))
      .replace(/\\(.)/g, '$1')
      .trim(),
    gid,
  }))
  if (tabs.length === 0) throw new Error('Aucun onglet trouvé dans le tableau')
  return tabs
}

/** Contenu d'un onglet sous forme de lignes de cellules. */
export const fetchRows = async (sheetId: string, gid: string, signal?: AbortSignal): Promise<string[][]> => {
  const csv = await readText(`${BASE}/${sheetId}/export?format=csv&gid=${gid}`, signal)
  return Papa.parse<string[]>(csv).data
}
