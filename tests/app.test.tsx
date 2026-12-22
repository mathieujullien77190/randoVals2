import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import AccessGate from '@/components/AccessGate'
import Planning from '@/components/Planning'
import { openVault } from '@/lib/vault'
import { csv, stubSheets, tabsHtml } from './fixtures'

vi.mock('@/lib/vault', () => ({ openVault: vi.fn() }))

const seasons = [{ id: 'abc', label: 'Saison' }]
const sheet = csv('Mercredi,08/07/2026,Balade,9h,Zoé', 'Mercredi,06/01/2027,Moyenne,14h,Paul')

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date(2026, 11, 1, 14, 30))
  window.history.replaceState(null, '', '/')
})

describe('AccessGate', () => {
  const gate = () => render(<AccessGate>{() => <p>ouvert</p>}</AccessGate>)

  it('refuse sans clé', () => {
    gate()
    expect(screen.getByText('Unauthorized')).toBeInTheDocument()
  })

  it('refuse une mauvaise clé', async () => {
    vi.mocked(openVault).mockRejectedValue(new Error('clé'))
    window.history.replaceState(null, '', '/?key=faux')
    gate()
    expect(await screen.findByText('Unauthorized')).toBeInTheDocument()
  })

  it('ouvre avec la bonne clé', async () => {
    vi.mocked(openVault).mockResolvedValue(seasons)
    window.history.replaceState(null, '', '/?key=vrai')
    gate()
    expect(await screen.findByText('ouvert')).toBeInTheDocument()
  })
})

describe('Planning', () => {
  const rando = () => screen.queryAllByRole('heading', { level: 2 }).map((title) => title.textContent)

  it('réunit les onglets sans les copies, puis filtre', async () => {
    const fetchMock = stubSheets(tabsHtml(['2026 T3', '1'], ['2027 T1', '2'], ['Copie de 2026 T3', '3']), { '1': sheet, '2': sheet })
    const user = userEvent.setup()
    render(<Planning seasons={seasons} />)

    expect(await screen.findByText('Mis à jour le Mardi 01 Décembre 2026 à 14:30')).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(3)
    expect(screen.getByText('1 rando')).toBeInTheDocument()

    await user.selectOptions(screen.getByLabelText('Année'), '2026')
    expect(rando()).toEqual(['Mercredi 08 Juillet 2026'])

    await user.click(screen.getByRole('button', { name: 'À venir' }))
    expect(rando()).toEqual(['Mercredi 06 Janvier 2027'])

    await user.click(screen.getByRole('button', { name: 'Tout' }))
    expect(screen.getByText('2 randos')).toBeInTheDocument()

    await user.selectOptions(screen.getByLabelText('Trimestre'), '3')
    await user.selectOptions(screen.getByLabelText('Catégorie'), 'Balade')
    await user.type(screen.getByLabelText('Du'), '2026-07-01')
    await user.type(screen.getByLabelText('Au'), '2026-07-31')
    expect(rando()).toEqual(['Mercredi 08 Juillet 2026'])

    await user.click(screen.getByRole('button', { name: 'Réinitialiser les filtres' }))
    expect(rando()).toEqual(['Mercredi 06 Janvier 2027'])
  })

  it('le dit quand il n’y a aucune rando', async () => {
    stubSheets(tabsHtml(['vide', '1']), { '1': csv() })
    render(<Planning seasons={seasons} />)

    expect(await screen.findByText('Aucune rando renseignée pour cette sélection.')).toBeInTheDocument()
  })

  it.each([new Error('panne'), 'panne'])('affiche l’erreur de lecture (%s)', async (cause) => {
    vi.stubGlobal('fetch', async () => Promise.reject(cause))
    render(<Planning seasons={seasons} />)

    expect(await screen.findByRole('alert')).toHaveTextContent('Lecture impossible : panne')
  })

  it.each(['réponse', 'erreur'])('ignore une %s arrivée après la fermeture', async (kind) => {
    let settle = () => {}
    const pending = new Promise<Response>((resolve, reject) => {
      settle = () => (kind === 'erreur' ? reject(new Error('trop tard')) : resolve(new Response(tabsHtml(['a', '1']))))
    })
    vi.stubGlobal('fetch', (url: string) => (url.includes('gid=') ? Promise.resolve(new Response(sheet)) : pending))
    const { unmount } = render(<Planning seasons={seasons} />)

    unmount()
    await act(async () => settle())

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})

describe('main', () => {
  it('démarre l’application et ouvre le planning', async () => {
    vi.mocked(openVault).mockResolvedValue(seasons)
    stubSheets(tabsHtml(['vide', '1']), { '1': csv() })
    window.history.replaceState(null, '', '/?key=vrai')
    document.body.innerHTML = '<div id="root"></div>'

    await act(() => import('@/main'))

    expect(await screen.findByRole('heading', { level: 1 })).toHaveTextContent('Planning rando')
  })
})
