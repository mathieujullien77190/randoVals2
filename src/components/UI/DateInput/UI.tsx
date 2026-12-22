import Field, { CONTROL_CLASS } from '@/components/UI/Field'
import type { DateInputUIProps } from './types'

const DateInputUI = ({ label, value, onChange }: DateInputUIProps) => (
  <Field label={label}>
    <input type="date" className={CONTROL_CLASS} value={value} onChange={(e) => onChange(e.target.value)} />
  </Field>
)

export default DateInputUI
