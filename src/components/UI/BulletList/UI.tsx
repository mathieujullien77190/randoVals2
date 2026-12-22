import { LIST_CLASS } from './constants'
import type { BulletListUIProps } from './types'

const BulletListUI = ({ items }: BulletListUIProps) => (
  <ul className={LIST_CLASS}>
    {items.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
)

export default BulletListUI
