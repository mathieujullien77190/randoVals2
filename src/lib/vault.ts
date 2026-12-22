/** Déchiffre la liste des tableaux avec la clé saisie par l'utilisateur. */
import vault from '@/generated/vault.json'

export interface Season {
  id: string
  label: string
}

const bytes = (base64: string) => Uint8Array.from(atob(base64), (char) => char.charCodeAt(0))

/** Rejette la promesse si la clé est fausse. */
export const openVault = async (accessKey: string): Promise<Season[]> => {
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(accessKey), 'PBKDF2', false, ['deriveKey'])
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt: bytes(vault.salt), iterations: vault.iterations },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt'],
  )
  const clear = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(vault.iv) }, key, bytes(vault.data))
  return JSON.parse(new TextDecoder().decode(clear)) as Season[]
}
