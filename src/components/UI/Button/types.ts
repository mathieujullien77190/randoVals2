import type { ButtonHTMLAttributes } from 'react'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Affiche le bouton comme sélectionné. */
  active?: boolean
}

export type ButtonUIProps = ButtonProps
