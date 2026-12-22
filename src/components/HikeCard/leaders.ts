/**
 * Découpe la cellule « Animateurs », saisie à la main, en une personne par élément.
 * Les couples (« Anne et Paul Durand ») restent sur une seule ligne.
 */

/** Tiret entouré d'au moins une espace, barre, « $ », double espace, ou point après un mot. */
const SEPARATORS = /\s+-\s*|-\s+|\s*[/$]\s*|\s{2,}|(?<=\p{L}{3})\.(?:\s+|$)/u

/** « Jean Pierre » est un seul prénom, et « J,Pierre » une faute de frappe pour « J-Pierre ». */
const clean = (raw: string): string =>
  raw
    .replace(/(?<!\p{L})(\p{L}),(?=\p{L})/gu, '$1-')
    .replace(/(?<!\p{L})(jean) (louis|luc|marc|marie|paul|pierre)(?!\p{L})/giu, '$1-$2')
    .replace(/^(?:[\s,&]|et\s)+|[\s,]+$/g, '')

/** « et » sépare deux personnes si la première a déjà un prénom et un nom. */
const splitPairs = (chunk: string): string[] => {
  const [first, ...rest] = chunk.split(/\s+(?:et|&)\s+|\s*&\s*(?=\p{L}\.)/u)
  return rest.length && first.split(' ').length > 1 ? [first, ...splitPairs(rest.join(' et '))] : [chunk]
}

/** Sans séparateur, quatre mots ou plus font au moins deux personnes. */
/** « Paul et Anne   Durand » : le nom isolé par un double espace appartient au couple qui précède. */
const joinSurnames = (chunks: string[]): string[] =>
  chunks.reduce<string[]>((joined, chunk) => {
    const previous = joined.at(-1)
    if (previous && /\s(et|&)\s/.test(previous) && !chunk.includes(' ')) return [...joined.slice(0, -1), `${previous} ${chunk}`]
    return [...joined, chunk]
  }, [])

const splitWords = (chunk: string): string[] => {
  const words = chunk.split(' ')
  if (words.length < 4 || /\s(et|&)\s/.test(chunk)) return [chunk]
  return [words.slice(0, 2).join(' '), ...splitWords(words.slice(2).join(' '))]
}

/** « DURAND » et « durand » deviennent « Durand » ; les initiales comme « JP » restent telles quelles. */
const capitalize = (name: string): string =>
  name.replace(/\p{L}+/gu, (word) => {
    if (word === 'et') return word
    const uniform = (word.length > 2 && word === word.toLowerCase()) || (word.length > 2 && word === word.toUpperCase())
    return uniform ? word[0].toUpperCase() + word.slice(1).toLowerCase() : word
  })

export const toLeaders = (raw: string): string[] =>
  joinSurnames(clean(raw).split(SEPARATORS).map(clean).filter(Boolean)).flatMap(splitPairs).flatMap(splitWords).map(capitalize)
