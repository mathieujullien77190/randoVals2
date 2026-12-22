export interface SelectOption {
  value: string
  label: string
}

export interface SelectProps {
  label: string
  value: string
  /** Libellé du choix « pas de filtre », de valeur vide. */
  emptyLabel: string
  options: SelectOption[]
  onChange: (value: string) => void
  className?: string
}

export type SelectUIProps = SelectProps
