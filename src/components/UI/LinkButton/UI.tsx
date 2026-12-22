import { LINK_CLASS } from './constants'
import type { LinkButtonUIProps } from './types'

const LinkButtonUI = ({ href, children }: LinkButtonUIProps) => (
  <a href={href} className={LINK_CLASS}>
    {children}
  </a>
)

export default LinkButtonUI
