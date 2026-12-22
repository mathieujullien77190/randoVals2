import { useEffect, useState } from 'react'
import { openVault, type Season } from '@/lib/vault'
import AccessGateUI from './UI'
import { DENIED_MESSAGE } from './constants'
import { readUrlKey } from './helpers'
import type { AccessGateProps } from './types'

const AccessGate = ({ children }: AccessGateProps) => {
  const [seasons, setSeasons] = useState<Season[]>()
  const [denied, setDenied] = useState(false)

  useEffect(() => {
    const key = readUrlKey()
    if (!key) return setDenied(true)
    openVault(key).then(setSeasons, () => setDenied(true))
  }, [])

  if (seasons) return children(seasons)

  // Page blanche pendant la vérification.
  return <AccessGateUI message={denied ? DENIED_MESSAGE : ''} />
}

export default AccessGate
