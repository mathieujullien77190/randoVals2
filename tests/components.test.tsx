import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import HikeCard, { type Hike } from '@/components/HikeCard'
import Button from '@/components/UI/Button'
import Chip from '@/components/UI/Chip'
import Field from '@/components/UI/Field'

const hike: Hike = {
  id: '1',
  type: 'Moyenne',
  time: '14h',
  leaders: 'Anne Durand - Paul Petit',
  phone: '06 11 22 33 44',
  info: 'Tour du lac',
  meetingPoint: 'Parking',
  distance: '30',
  carpool: '3',
  count: '8',
}

describe('HikeCard', () => {
  it('propose Google Maps seulement avec un point GPS', () => {
    const { rerender } = render(<HikeCard hike={hike} />)
    expect(screen.queryByRole('link', { name: 'Carte : ouvrir dans Google Maps' })).toBeNull()

    rerender(<HikeCard hike={{ ...hike, meetingPoint: 'Parking GPS : 45.0895,3.7440' }} />)
    expect(screen.getByRole('link', { name: 'Carte : ouvrir dans Google Maps' }).getAttribute('href')).toContain('45.0895,3.7440')
  })

  it('affiche toute la rando', () => {
    render(<HikeCard hike={hike} />)

    expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(['Anne Durand', 'Paul Petit'])
    expect(screen.getByRole('link', { name: 'Appeler 06 11 22 33 44' })).toHaveAttribute('href', 'tel:0611223344')
    expect(screen.getByText('30 km')).toBeInTheDocument()
    expect(screen.getByText('3 €')).toBeInTheDocument()
    expect(screen.queryByText('Annulée')).not.toBeInTheDocument()
  })

  it('affiche une annulation en texte simple', () => {
    render(<HikeCard hike={{ ...hike, type: '', time: '', info: '', meetingPoint: '', phone: '', distance: '', carpool: '', count: '', leaders: 'ANNULE pluie' }} />)

    expect(screen.getByText('Sortie')).toBeInTheDocument()
    expect(screen.getByText('Annulée')).toBeInTheDocument()
    expect(screen.getByText('ANNULE pluie')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})

describe('briques UI', () => {
  it('Button indique s’il est sélectionné et réagit au clic', async () => {
    const onClick = vi.fn()
    render(<Button active onClick={onClick}>Tout</Button>)

    await userEvent.click(screen.getByRole('button', { pressed: true }))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('Chip et Field ont des valeurs par défaut', () => {
    render(
      <>
        <Chip>gris</Chip>
        <Field label="Nom">
          <input />
        </Field>
      </>,
    )

    expect(screen.getByText('gris')).toHaveClass('bg-stone-100', 'font-medium')
    expect(screen.getByLabelText('Nom')).toBeInTheDocument()
  })
})
