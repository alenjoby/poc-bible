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
  'ട': 'd', 'ഠ': 'th', 'ഡ': 'd', 'ഢ': 'dh', 'ണ': 'n',
  'ത': 'th', 'ഥ': 'th', 'ദ': 'd', 'ധ': 'dh', 'ന': 'n',
  'പ': 'p', 'ഫ': 'ph', 'ബ': 'b', 'ഭ': 'bh', 'മ': 'm',
  'യ': 'y', 'ര': 'r', 'ല': 'l', 'വ': 'v',
  'ശ': 'sh', 'ഷ': 'sh', 'സ': 's', 'ഹ': 'h',
  'ള': 'l', 'ഴ': 'zh', 'റ': 'r',
  'ൻ': 'n', 'ർ': 'r', 'ൽ': 'l', 'ൾ': 'l', 'ൺ': 'n',
};

const VIRAMA = '്';

export function cleanMalayalamChillus(input: string): string {
  return input
    .replace(/ണ്‍/g, 'ൺ')
    .replace(/ന്‍/g, 'ൻ')
    .replace(/ര്‍/g, 'ർ')
    .replace(/ല്‍/g, 'ൽ')
    .replace(/ള്‍/g, 'ൾ')
    .replace(/[\u200B-\u200D\uFEFF]/g, '');
}

/**
 * Converts Malayalam Unicode string to a phonetic Latin/Manglish string.
 */
export function malayalamToManglish(rawInput: string): string {
  const input = cleanMalayalamChillus(rawInput);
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
        i++; // skip virama
      } else if (next && VOWEL_SIGNS[next] && next !== 'ം' && next !== 'ഃ') {
        // explicit vowel sign follows
      } else if (!['ൻ', 'ർ', 'ൽ', 'ൾ', 'ൺ'].includes(ch)) {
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
 * Normalizes Manglish/English search strings to forgiving phonetic tokens
 * (e.g., t/d merged, k/g merged, p/b merged, aa->a, ee/y->i, oo->u).
 */
export function normalizePhonetic(s: string): string {
  return s
    .toLowerCase()
    .replace(/aa/g, 'a')
    .replace(/ee/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/th/g, 't')
    .replace(/dh/g, 't')
    .replace(/d/g, 't')
    .replace(/bh/g, 'p')
    .replace(/ph/g, 'p')
    .replace(/b/g, 'p')
    .replace(/kh/g, 'k')
    .replace(/gh/g, 'k')
    .replace(/g/g, 'k')
    .replace(/sh/g, 's')
    .replace(/zh/g, 'l')
    .replace(/y/g, 'i')
    .replace(/w/g, 'v')
    .replace(/(.)\1+/g, '$1')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const COMMON_ABBR_TO_ID: Record<string, number> = {
  gn: 1, gen: 1, ulpathi: 1,
  ex: 2, exod: 2, purappad: 2,
  lv: 3, lev: 3, nm: 4, num: 4, dt: 5, deut: 5,
  jos: 6, josh: 6, jdg: 7, judg: 7, ru: 8, ruth: 8,
  '1sam': 9, '1sa': 9, '2sam': 10, '2sa': 10, '1kgs': 11, '1ki': 11, '2kgs': 12, '2ki': 12,
  tob: 17, tobit: 17, jdt: 18, judith: 18, est: 19, esther: 19,
  '1mac': 20, '1macc': 20, '2mac': 21, '2macc': 21,
  ps: 23, psa: 23, psalm: 23, psalms: 23, sankeerthanam: 23,
  prov: 24, pr: 24, eccl: 25, wis: 27, sir: 28,
  isa: 29, is: 29, jer: 30, ez: 33, ezek: 33, dan: 34, dn: 34,
  mt: 47, matt: 47, mathai: 47,
  mk: 48, mrk: 48, markos: 48,
  lk: 49, luk: 49, luke: 49, looka: 49, lukka: 49,
  jn: 50, jhn: 50, yohannan: 50,
  acts: 51, ac: 51, rom: 52, rm: 52, '1cor': 53, '2cor': 54, gal: 55, eph: 56,
  phil: 57, php: 57, col: 58, '1th': 59, '2th': 60, '1tim': 61, '2tim': 62,
  heb: 65, jas: 66, '1pet': 67, '1pt': 67, '2pet': 68, '2pt': 68,
  '1jn': 69, '2jn': 70, '3jn': 71, rev: 73, rv: 73, velipad: 73,
};

/**
 * Matches books by English name, Malayalam name, abbreviation, or Manglish spelling (e.g. "luke", "looka", "ലൂക്കാ").
 */
export function findMatchingBooks(query: string, books: BookMeta[]): BookMeta[] {
  const q = cleanMalayalamChillus(query).trim().toLowerCase();
  if (!q) return [];
  const compact = q.replace(/\s+/g, '');
  const qNorm = normalizePhonetic(q);

  const exactId = COMMON_ABBR_TO_ID[compact];
  const scored: { book: BookMeta; score: number }[] = [];

  for (const b of books) {
    const en = b.enName.toLowerCase();
    const enAbbr = b.enAbbr.toLowerCase();
    const ml = cleanMalayalamChillus(b.mlName).toLowerCase();
    const mlAbbr = cleanMalayalamChillus(b.mlAbbr).toLowerCase();
    const mlManglish = normalizePhonetic(malayalamToManglish(b.mlName));

    let score = 0;
    if (b.id === exactId || en === q || enAbbr === q || ml === q || mlAbbr === q) {
      score = 100;
    } else if (en.startsWith(q) || ml.startsWith(q)) {
      score = 80;
    } else if (qNorm.length >= 3 && mlManglish.startsWith(qNorm)) {
      score = 70;
    } else if (en.includes(q) || ml.includes(q) || (qNorm.length >= 3 && mlManglish.includes(qNorm))) {
      score = 50;
    }

    if (score > 0) scored.push({ book: b, score });
  }

  return scored.sort((a, b) => b.score - a.score).map((s) => s.book);
}

/**
 * Parses quick Bible references like "Jn 3:16", "Luke 2", "ps 23", "1 cor 13 4", "യോഹ 3:16".
 */
export function parseReference(query: string, books: BookMeta[], mode: 'ml' | 'en' = 'ml'): VerseRef | null {
  const trimmed = cleanMalayalamChillus(query).trim();
  if (!trimmed) return null;

  const match = trimmed.match(/^(.+?)\s+(\d+)(?:[:.\s]+(\d+))?$/);
  if (!match) return null;

  const bookPart = match[1].trim();
  const chapter = Number(match[2]);
  const verse = match[3] ? Number(match[3]) : undefined;
  if (!chapter || chapter < 1) return null;

  const matched = findMatchingBooks(bookPart, books);
  const found = matched[0];
  if (!found) return null;
  const maxCh = mode === 'ml' ? found.chaptersMl : found.chaptersEn;
  if (chapter > maxCh) return null;
  return { bookId: found.id, chapter, verse };
}
