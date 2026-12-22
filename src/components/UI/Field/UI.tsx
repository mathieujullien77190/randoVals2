import { fieldClass } from './helpers'
import type { FieldUIProps } from './types'

const FieldUI = ({ label, className, children }: FieldUIProps) => (
  <label className={fieldClass(className)}>
    {label}
    {children}
  </label>
)

export default FieldUI
