import { PAGE_CLASS } from './constants'
import type { AccessGateUIProps } from './types'

const AccessGateUI = ({ message }: AccessGateUIProps) => <main className={PAGE_CLASS}>{message}</main>

export default AccessGateUI
