import type { BookMeta, VerseRef } from '../types';

const VOWELS: Record<string, string> = {
  'അ': 'a', 'ആ': 'aa', 'ഇ': 'i', 'ഈ': 'ee', 'ഉ': 'u', 'ഊ': 'oo',
  'ഋ': 'ri', 'എ': 'e', 'ഏ': 'e', 'ഐ': 'ai', 'ഒ': 'o', 'ഓ': 'o', 'ഔ': 'au',
};

const VOWEL_SIGNS: Record<string, string> = {
  'ാ': 'aa', 'ി': 'i', 'ീ': 'ee', 'ു': 'u', 'ൂ': 'oo',
  'ൃ': 'ri', 'െ': 'e', 'േ': 'e', 'ൈ': 'ai', 'ൊ': 'o', 'ോ': 'o', 'ൗ': 'au',
  'ം': 'm', 'ഃ': 'h',
};

const CONSONANTS: Record<string, string> = {
  'ക': 'k', 'ഖ': 'kh', 'ഗ': 'g', 'ഘ': 'gh', 'ങ': 'ng',
  'ച': 'ch', 'ഛ': 'chh', 'ജ': 'j', 'ഝ': 'jh', 'ഞ': 'nj',
  'ട': 't', 'ഠ': 'th', 'ഡ': 'd', 'ഢ': 'dh', 'ണ': 'n',
  'ത': 'th', 'ഥ': 'th', 'ദ': 'd', 'ധ': 'dh', 'ന': 'n',
  'പ': 'p', 'ഫ': 'ph', 'ബ': 'b', 'ഭ': 'bh', 'മ': 'm',
  'യ': 'y', 'ര': 'r', 'ല': 'l', 'വ': 'v',
  'ശ': 'sh', 'ഷ': 'sh', 'സ': 's', 'ഹ': 'h',
  'ള': 'l', 'ഴ': 'zh', 'റ': 'r',
  'ൻ': 'n', 'ർ': 'r', 'ൽ': 'l', 'ൾ': 'l', 'ൺ': 'n',
  '‍': '', '‌': '',
};

const VIRAMA = '്';

/**
 * Converts Malayalam Unicode string to a loose phonetic Latin string
 * so Manglish queries like "idayan", "sneham", "daivam", "yohannan" match Malayalam text.
 */
export function malayalamToManglish(input: string): string {
  let out = '';
  const chars = Array.from(input);
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (VOWELS[ch]) {
      out += VOWELS[ch];
    } else if (VOWEL_SIGNS[ch]) {
      out += VOWEL_SIGNS[ch];
    } else if (CONSONANTS[ch] !== undefined) {
      out += CONSONANTS[ch];
      const next = chars[i + 1];
      if (next === VIRAMA) {
        i++; // skip virama, no inherent 'a'
      } else if (next && VOWEL_SIGNS[next] && next !== 'ം' && next !== 'ഃ') {
        // explicit vowel sign follows
      } else if (!['ൻ', 'ർ', 'ൽ', 'ൾ', 'ൺ', '‍', '‌'].includes(ch)) {
        out += 'a';
      }
    } else if (ch === VIRAMA) {
      // handled above
    } else {
      out += ch.toLowerCase();
    }
  }
  return out;
}

/**
 * Normalizes Manglish/English search strings to forgiving phonetic keys
 * (e.g., aa->a, ee->i, oo->u, th->t, ph->f) so user spelling variations still match.
 */
export function normalizePhonetic(s: string): string {
  return s
    .toLowerCase()
    .replace(/aa/g, 'a')
    .replace(/ee/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/th/g, 't')
    .replace(/dh/g, 'd')
    .replace(/bh/g, 'b')
    .replace(/ph/g, 'f')
    .replace(/sh/g, 's')
    .replace(/zh/g, 'l')
    .replace(/y/g, 'i')
    .replace(/w/g, 'v')
    .replace(/(.)\1+/g, '$1')
    .replace(/[^a-z0-9\s]/g, '');
}

const COMMON_ABBR_TO_ID: Record<string, number> = {
  gn: 1, gen: 1, ex: 2, exod: 2, lv: 3, lev: 3, nm: 4, num: 4, dt: 5, deut: 5,
  jos: 6, josh: 6, jdg: 7, judg: 7, ru: 8, ruth: 8,
  '1sam': 9, '1sa': 9, '2sam': 10, '2sa': 10, '1kgs': 11, '1ki': 11, '2kgs': 12, '2ki': 12,
  ps: 23, psa: 23, psalm: 23, prov: 24, pr: 24, eccl: 25, wis: 27, sir: 28,
  isa: 29, is: 29, jer: 30, ez: 33, ezek: 33, dan: 34, dn: 34,
  mt: 47, matt: 47, mk: 48, mrk: 48, lk: 49, luk: 49, jn: 50, jhn: 50,
  acts: 51, ac: 51, rom: 52, rm: 52, '1cor': 53, '2cor': 54, gal: 55, eph: 56,
  phil: 57, php: 57, col: 58, '1th': 59, '2th': 60, '1tim': 61, '2tim': 62,
  heb: 65, jas: 66, '1pet': 67, '1pt': 67, '2pet': 68, '2pt': 68,
  '1jn': 69, '2jn': 70, '3jn': 71, rev: 73, rv: 73,
};

/**
 * Parses quick Bible references like "Jn 3:16", "ps 23", "1 cor 13 4", "യോഹ 3:16".
 */
export function parseReference(query: string, books: BookMeta[]): VerseRef | null {
  const trimmed = query.trim();
  if (!trimmed) return null;

  const match = trimmed.match(/^(.+?)\s+(\d+)(?:[:.\s]+(\d+))?$/);
  if (!match) return null;

  const bookPart = match[1].trim().toLowerCase();
  const compactPart = bookPart.replace(/\s+/g, '');
  const chapter = Number(match[2]);
  const verse = match[3] ? Number(match[3]) : undefined;
  if (!chapter || chapter < 1) return null;

  let found: BookMeta | undefined;

  // 1. Common standard abbreviations (e.g. "jn" -> John, not Wisdom/Jnanam)
  const mappedId = COMMON_ABBR_TO_ID[compactPart];
  if (mappedId) {
    found = books.find((b) => b.id === mappedId);
  }

  // 2. Exact English / Malayalam name or abbreviation
  if (!found) {
    found = books.find(
      (b) =>
        b.enName.toLowerCase() === bookPart ||
        b.enAbbr.toLowerCase() === bookPart ||
        b.mlName.toLowerCase() === bookPart ||
        b.mlAbbr.toLowerCase() === bookPart
    );
  }

  // 3. Prefix match on English / Malayalam
  if (!found) {
    found = books.find(
      (b) =>
        b.enName.toLowerCase().startsWith(bookPart) ||
        b.mlName.toLowerCase().startsWith(bookPart)
    );
  }

  // 4. Manglish fallback (only when 3+ chars)
  if (!found) {
    const qNorm = normalizePhonetic(bookPart);
    if (qNorm.length >= 3) {
      found = books.find((b) => normalizePhonetic(malayalamToManglish(b.mlName)).startsWith(qNorm));
    }
  }

  if (!found || chapter > found.chapters) return null;
  return { bookId: found.id, chapter, verse };
}
