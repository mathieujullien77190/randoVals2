import { buttonClass } from './helpers'
import type { ButtonUIProps } from './types'

const ButtonUI = ({ active = false, className, ...props }: ButtonUIProps) => (
  <button type="button" aria-pressed={active} className={buttonClass(active, className)} {...props} />
)

export default ButtonUI
