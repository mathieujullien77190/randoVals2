import Field, { CONTROL_CLASS } from '@/components/UI/Field'
import type { SelectUIProps } from './types'

const SelectUI = ({ label, value, emptyLabel, options, onChange, className }: SelectUIProps) => (
  <Field label={label} className={className}>
    <select className={CONTROL_CLASS} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{emptyLabel}</option>
      {options.map((option) => (
        <option key={option.value} value={option.value}>{option.label}</option>
      ))}
    </select>
  </Field>
)

export default SelectUI
