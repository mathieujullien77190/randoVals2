import type { SelectOption } from '@/components/UI/Select'

export const toOptions = (values: string[]): SelectOption[] => values.map((value) => ({ value, label: value }))
