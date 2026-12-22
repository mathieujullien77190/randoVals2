import type { ReactNode } from 'react'
import type { Season } from '@/lib/vault'

export interface AccessGateProps {
  /** Contenu affiché une fois la clé acceptée. */
  children: (seasons: Season[]) => ReactNode
}

export interface AccessGateUIProps {
  message: string
}
