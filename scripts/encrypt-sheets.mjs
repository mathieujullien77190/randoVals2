// Chiffre les liens des tableaux avec la clé d'accès, avant la compilation.
// Variables : SHEETS_LINKS (« Libellé|lien », séparés par « ; » ou un retour à la ligne) et ACCESS_KEY.
import { webcrypto as crypto } from 'node:crypto'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'

const ITERATIONS = 600_000
const MIN_KEY_LENGTH = 12

if (existsSync('.env.local')) process.loadEnvFile('.env.local')

const fail = (message) => {
  console.error(`✗ ${message}`)
  process.exit(1)
}

const { SHEETS_LINKS, ACCESS_KEY } = process.env
if (!SHEETS_LINKS) fail('Variable SHEETS_LINKS manquante (voir .env.example)')
if (!ACCESS_KEY || ACCESS_KEY.length < MIN_KEY_LENGTH) fail(`ACCESS_KEY manquante ou trop courte (${MIN_KEY_LENGTH} caractères minimum)`)

const seasons = SHEETS_LINKS.split(/[;\n]/)
  .map((line) => line.trim())
  .filter(Boolean)
  .map((line, index) => {
    const [label, link] = line.split('|')
    const id = link?.match(/\/spreadsheets\/d\/([\w-]+)/)?.[1]
    if (!id) fail(`SHEETS_LINKS : entrée ${index + 1} invalide (attendu « Libellé|lien Google Sheets »)`)
    return { id, label: label.trim() }
  })

const encoder = new TextEncoder()
const salt = crypto.getRandomValues(new Uint8Array(16))
const iv = crypto.getRandomValues(new Uint8Array(12))
const material = await crypto.subtle.importKey('raw', encoder.encode(ACCESS_KEY), 'PBKDF2', false, ['deriveKey'])
const key = await crypto.subtle.deriveKey(
  { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITERATIONS },
  material,
  { name: 'AES-GCM', length: 256 },
  false,
  ['encrypt'],
)
const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoder.encode(JSON.stringify(seasons)))
const base64 = (bytes) => Buffer.from(bytes).toString('base64')

mkdirSync('src/generated', { recursive: true })
writeFileSync(
  'src/generated/vault.json',
  JSON.stringify({ iterations: ITERATIONS, salt: base64(salt), iv: base64(iv), data: base64(data) }),
)
console.log(`✓ ${seasons.length} tableau(x) chiffré(s)`)
