export interface DateInputProps {
  label: string
  /** Au format AAAA-MM-JJ, vide si aucune date. */
  value: string
  onChange: (value: string) => void
}

export type DateInputUIProps = DateInputProps
