import type { ReactNode } from 'react'

export interface ChipProps {
  /** Emoji affiché avant le texte. */
  icon?: string
  /** Classes de fond et de texte ; gris par défaut. */
  colorClass?: string
  /** Texte en gras. */
  strong?: boolean
  children: ReactNode
}

export type ChipUIProps = ChipProps
