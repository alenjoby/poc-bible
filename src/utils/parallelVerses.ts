import type { BookData, ReadingMode } from '../types';

export interface VerseReference {
  chapter: number;
  verse: number;
}

export interface ParallelVerse extends VerseReference {
  text: string;
}

// Verified against the POC and CPDV texts. Verse offsets account for
// superscriptions numbered as separate verses in CPDV.
const PSALM_PARALLELS = [
  { ml: 22, en: 21, count: 31, offset: 1 },
  { ml: 23, en: 22, count: 6, offset: 0 },
  { ml: 24, en: 23, count: 10, offset: 0 },
  { ml: 46, en: 45, count: 11, offset: 1 },
  { ml: 121, en: 120, count: 8, offset: 0 },
] as const;

export function getParallelVerse(
  book: BookData | null | undefined,
  from: ReadingMode,
  chapter: number,
  verse: number,
): ParallelVerse | undefined {
  if (!book) return;
  const to = from === 'ml' ? 'en' : 'ml';
  let targetChapter = chapter;
  let targetVerse = verse;
  if (book.id === 23) {
    const match = PSALM_PARALLELS.find((entry) => entry[from] === chapter);
    if (!match) return; // Never guess an unverified Psalm's numbering.
    const mlVerse = from === 'ml' ? verse : verse - match.offset;
    if (mlVerse < 1 || mlVerse > match.count) return;
    targetChapter = match[to];
    targetVerse = to === 'en' ? mlVerse + match.offset : mlVerse;
  }

  const chapters = to === 'en' ? book.enChapters : book.mlChapters;
  const text = chapters?.find((item) => item.chapter === targetChapter)
    ?.verses.find((item) => item.v === targetVerse)?.text;
  if (!text) return;
  return { chapter: targetChapter, verse: targetVerse, text };
}
