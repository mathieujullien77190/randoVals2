import { describe, expect, it, vi } from 'vitest'
import { fetchRows, fetchTabs } from '@/lib/sheets'
import { openVault } from '@/lib/vault'
import { stubSheets, tabsHtml } from './fixtures'

// Un coffre chiffré avec la clé « bonne-cle », comme le ferait scripts/encrypt-sheets.mjs.
vi.mock('@/generated/vault.json', async () => {
  const salt = new Uint8Array(16)
  const iv = new Uint8Array(12)
  const encoder = new TextEncoder()
  const material = await crypto.subtle.importKey('raw', encoder.encode('bonne-cle'), 'PBKDF2', false, ['deriveKey'])
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 1 },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt'],
  )
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoder.encode('[{"id":"abc","label":"Saison"}]'))
  const base64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes))
  return { default: { iterations: 1, salt: base64(salt), iv: base64(iv), data: base64(new Uint8Array(data)) } }
})

describe('openVault', () => {
  it('ouvre avec la bonne clé seulement', async () => {
    await expect(openVault('bonne-cle')).resolves.toEqual([{ id: 'abc', label: 'Saison' }])
    await expect(openVault('mauvaise')).rejects.toThrow()
  })
})

describe('lecture des tableaux', () => {
  it('liste les onglets en décodant leurs noms', async () => {
    stubSheets(tabsHtml(['\\x41 \\/ T1 ', '7']), {})

    await expect(fetchTabs('abc')).resolves.toEqual([{ name: 'A / T1', gid: '7' }])
  })

  it('ne fait que des lectures', async () => {
    const fetchMock = stubSheets('', { '7': 'a,b\nc,d' })

    await expect(fetchRows('abc', '7')).resolves.toEqual([['a', 'b'], ['c', 'd']])
    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining('export?format=csv'), expect.objectContaining({ method: 'GET' }))
  })

  it('signale un tableau sans onglet ou inaccessible', async () => {
    stubSheets('', {})
    await expect(fetchTabs('abc')).rejects.toThrow('Aucun onglet')

    vi.stubGlobal('fetch', async () => new Response('', { status: 403 }))
    await expect(fetchTabs('abc')).rejects.toThrow('403')
  })
})
