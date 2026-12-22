import { chipClass } from './helpers'
import type { ChipUIProps } from './types'

const ChipUI = ({ icon, colorClass, strong = false, children }: ChipUIProps) => (
  <span className={chipClass(strong, colorClass)}>
    {icon ? (
      <>
        <span className="leading-none">{icon}</span>
        <span className="leading-none">{children}</span>
      </>
    ) : (
      children
    )}
  </span>
)

export default ChipUI
