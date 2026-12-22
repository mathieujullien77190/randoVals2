import type { ReactNode } from 'react'

export interface FieldProps {
  label: string
  /** Classes de placement, ajoutées à celles du champ. */
  className?: string
  /** Le contrôle de saisie, à habiller avec CONTROL_CLASS. */
  children: ReactNode
}

export type FieldUIProps = FieldProps
