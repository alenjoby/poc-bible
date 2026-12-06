import type { BookMeta } from '../types';

export interface PlanChapterRef {
  bookId: number;
  chapter: number;
}

export interface PlanDay {
  day: number;
  titleEn: string;
  titleMl: string;
  chapters: PlanChapterRef[];
}

export interface ReadingPlan {
  id: string;
  titleEn: string;
  titleMl: string;
  descEn: string;
  descMl: string;
  totalDays: number;
  buildDays: (books: BookMeta[]) => PlanDay[];
}

function sliceBookRangeAcrossDays(
  books: BookMeta[],
  startBookId: number,
  endBookId: number,
  totalDays: number
): PlanDay[] {
  const allChapters: { bookId: number; chapter: number; enName: string; mlName: string }[] = [];
  for (const b of books) {
    if (b.id < startBookId || b.id > endBookId) continue;
    const chCount = b.chaptersMl || b.chapters;
    for (let c = 1; c <= chCount; c++) {
      allChapters.push({ bookId: b.id, chapter: c, enName: b.enName, mlName: b.mlName });
    }
  }

  const days: PlanDay[] = [];
  for (let d = 0; d < totalDays; d++) {
    const startIdx = Math.floor((d * allChapters.length) / totalDays);
    const endIdx = Math.floor(((d + 1) * allChapters.length) / totalDays);
    const slice = allChapters.slice(startIdx, Math.max(startIdx + 1, endIdx));
    const first = slice[0];
    const last = slice[slice.length - 1];
    if (!first) continue;

    const sameBook = first.bookId === last.bookId;
    const titleEn = sameBook
      ? first.chapter === last.chapter
        ? `${first.enName} ${first.chapter}`
        : `${first.enName} ${first.chapter}-${last.chapter}`
      : `${first.enName} ${first.chapter} - ${last.enName} ${last.chapter}`;
    const titleMl = sameBook
      ? first.chapter === last.chapter
        ? `${first.mlName} ${first.chapter}`
        : `${first.mlName} ${first.chapter}-${last.chapter}`
      : `${first.mlName} ${first.chapter} - ${last.mlName} ${last.chapter}`;

    days.push({
      day: d + 1,
      titleEn,
      titleMl,
      chapters: slice.map((s) => ({ bookId: s.bookId, chapter: s.chapter })),
    });
  }
  return days;
}

export const READING_PLANS: ReadingPlan[] = [
  {
    id: 'psalms-peace',
    titleEn: 'Psalms for Peace (7 Days)',
    titleMl: 'സമാധാനത്തിനായുള്ള സങ്കീർത്തനങ്ങൾ (7 ദിവസം)',
    descEn: 'Calming daily Psalms for evening family prayer and trust in God.',
    descMl: 'കുടുംബപ്രാർത്ഥനയ്ക്കും മനസ്സമാധാനത്തിനുമുള്ള തിരഞ്ഞെടുത്ത സങ്കീർത്തനങ്ങൾ.',
    totalDays: 7,
    buildDays: () => [
      { day: 1, titleEn: 'Psalm 23', titleMl: 'സങ്കീർത്തനം 23', chapters: [{ bookId: 23, chapter: 23 }] },
      { day: 2, titleEn: 'Psalm 91', titleMl: 'സങ്കീർത്തനം 91', chapters: [{ bookId: 23, chapter: 91 }] },
      { day: 3, titleEn: 'Psalm 27', titleMl: 'സങ്കീർത്തനം 27', chapters: [{ bookId: 23, chapter: 27 }] },
      { day: 4, titleEn: 'Psalm 46', titleMl: 'സങ്കീർത്തനം 46', chapters: [{ bookId: 23, chapter: 46 }] },
      { day: 5, titleEn: 'Psalm 121', titleMl: 'സങ്കീർത്തനം 121', chapters: [{ bookId: 23, chapter: 121 }] },
      { day: 6, titleEn: 'Psalm 139', titleMl: 'സങ്കീർത്തനം 139', chapters: [{ bookId: 23, chapter: 139 }] },
      { day: 7, titleEn: 'Psalm 103', titleMl: 'സങ്കീർത്തനം 103', chapters: [{ bookId: 23, chapter: 103 }] },
    ],
  },
  {
    id: 'gospels-30',
    titleEn: 'Four Gospels in 30 Days',
    titleMl: 'നാല് സുവിശേഷങ്ങൾ 30 ദിവസത്തിൽ',
    descEn: 'Read or listen through Matthew, Mark, Luke, and John (~3 chapters/day).',
    descMl: 'മത്തായി, മർക്കോസ്, ലൂക്കാ, യോഹന്നാൻ സുവിശേഷങ്ങൾ 30 ദിവസത്തിനുള്ളിൽ പൂർത്തിയാക്കുക.',
    totalDays: 30,
    buildDays: (books) => sliceBookRangeAcrossDays(books, 47, 50, 30),
  },
  {
    id: 'catholic-wisdom',
    titleEn: 'Catholic Wisdom Treasures (14 Days)',
    titleMl: 'കത്തോലിക്കാ ജ്ഞാനഗ്രന്ഥങ്ങൾ (14 ദിവസം)',
    descEn: 'Journey through Tobit, Judith, Wisdom, Sirach, and Maccabees.',
    descMl: 'തോബിത്, യൂദിത്ത്, ജ്ഞാനം, പ്രഭാഷകൻ, മക്കബായർ ഗ്രന്ഥങ്ങളിലൂടെ 14 ദിവസം.',
    totalDays: 14,
    buildDays: () => [
      { day: 1, titleEn: 'Tobit 1-4', titleMl: 'തോബിത് 1-4', chapters: [{ bookId: 17, chapter: 1 }, { bookId: 17, chapter: 2 }, { bookId: 17, chapter: 3 }, { bookId: 17, chapter: 4 }] },
      { day: 2, titleEn: 'Tobit 12-14', titleMl: 'തോബിത് 12-14', chapters: [{ bookId: 17, chapter: 12 }, { bookId: 17, chapter: 13 }, { bookId: 17, chapter: 14 }] },
      { day: 3, titleEn: 'Judith 8-9', titleMl: 'യൂദിത്ത് 8-9', chapters: [{ bookId: 18, chapter: 8 }, { bookId: 18, chapter: 9 }] },
      { day: 4, titleEn: 'Judith 15-16', titleMl: 'യൂദിത്ത് 15-16', chapters: [{ bookId: 18, chapter: 15 }, { bookId: 18, chapter: 16 }] },
      { day: 5, titleEn: 'Wisdom 1-3', titleMl: 'ജ്ഞാനം 1-3', chapters: [{ bookId: 27, chapter: 1 }, { bookId: 27, chapter: 2 }, { bookId: 27, chapter: 3 }] },
      { day: 6, titleEn: 'Wisdom 7-9', titleMl: 'ജ്ഞാനം 7-9', chapters: [{ bookId: 27, chapter: 7 }, { bookId: 27, chapter: 8 }, { bookId: 27, chapter: 9 }] },
      { day: 7, titleEn: 'Sirach 1-3', titleMl: 'പ്രഭാഷകൻ 1-3', chapters: [{ bookId: 28, chapter: 1 }, { bookId: 28, chapter: 2 }, { bookId: 28, chapter: 3 }] },
      { day: 8, titleEn: 'Sirach 6 & 15', titleMl: 'പ്രഭാഷകൻ 6, 15', chapters: [{ bookId: 28, chapter: 6 }, { bookId: 28, chapter: 15 }] },
      { day: 9, titleEn: 'Sirach 24 & 38', titleMl: 'പ്രഭാഷകൻ 24, 38', chapters: [{ bookId: 28, chapter: 24 }, { bookId: 28, chapter: 38 }] },
      { day: 10, titleEn: 'Sirach 44 & 51', titleMl: 'പ്രഭാഷകൻ 44, 51', chapters: [{ bookId: 28, chapter: 44 }, { bookId: 28, chapter: 51 }] },
      { day: 11, titleEn: 'Baruch 3-5', titleMl: 'ബാറൂക്ക് 3-5', chapters: [{ bookId: 32, chapter: 3 }, { bookId: 32, chapter: 4 }, { bookId: 32, chapter: 5 }] },
      { day: 12, titleEn: '1 Maccabees 1-2', titleMl: '1 മക്കബായർ 1-2', chapters: [{ bookId: 20, chapter: 1 }, { bookId: 20, chapter: 2 }] },
      { day: 13, titleEn: '2 Maccabees 7', titleMl: '2 മക്കബായർ 7', chapters: [{ bookId: 21, chapter: 7 }] },
      { day: 14, titleEn: '2 Maccabees 12', titleMl: '2 മക്കബായർ 12', chapters: [{ bookId: 21, chapter: 12 }] },
    ],
  },
  {
    id: 'nt-90',
    titleEn: 'New Testament in 90 Days',
    titleMl: 'പുതിയ നിയമം 90 ദിവസത്തിൽ',
    descEn: 'Complete all 27 books of the New Testament (~3 chapters/day).',
    descMl: 'പുതിയ നിയമത്തിലെ 27 പുസ്തകങ്ങളും 90 ദിവസങ്ങൾക്കുള്ളിൽ വായിക്കാം.',
    totalDays: 90,
    buildDays: (books) => sliceBookRangeAcrossDays(books, 47, 73, 90),
  },
  {
    id: 'bible-365',
    titleEn: '73-Book Bible in a Year',
    titleMl: 'സമ്പൂർണ്ണ ബൈബിൾ ഒരു വർഷത്തിൽ (73 പുസ്തകങ്ങൾ)',
    descEn: 'Walk through the entire 73-book Catholic Bible in 365 days.',
    descMl: '73 പുസ്തകങ്ങളുമടങ്ങിയ സമ്പൂർണ്ണ കത്തോലിക്കാ ബൈബിൾ 365 ദിവസത്തിൽ.',
    totalDays: 365,
    buildDays: (books) => sliceBookRangeAcrossDays(books, 1, 73, 365),
  },
];

export interface MemoryVerseCard {
  id: string;
  bookId: number;
  chapter: number;
  verse: number;
  refEn: string;
  refMl: string;
}

export const MEMORY_VERSES: MemoryVerseCard[] = [
  { id: 'jn-3-16', bookId: 50, chapter: 3, verse: 16, refEn: 'John 3:16', refMl: 'യോഹന്നാൻ 3:16' },
  { id: 'ps-23-1', bookId: 23, chapter: 23, verse: 1, refEn: 'Psalm 23:1', refMl: 'സങ്കീർത്തനം 23:1' },
  { id: 'phil-4-13', bookId: 57, chapter: 4, verse: 13, refEn: 'Philippians 4:13', refMl: 'ഫിലിപ്പി 4:13' },
  { id: 'rom-8-28', bookId: 52, chapter: 8, verse: 28, refEn: 'Romans 8:28', refMl: 'റോമാ 8:28' },
  { id: 'mt-11-28', bookId: 47, chapter: 11, verse: 28, refEn: 'Matthew 11:28', refMl: 'മത്തായി 11:28' },
  { id: 'sir-2-1', bookId: 28, chapter: 2, verse: 1, refEn: 'Sirach 2:1', refMl: 'പ്രഭാഷകൻ 2:1' },
  { id: 'wis-3-1', bookId: 27, chapter: 3, verse: 1, refEn: 'Wisdom 3:1', refMl: 'ജ്ഞാനം 3:1' },
  { id: '1cor-13-4', bookId: 53, chapter: 13, verse: 4, refEn: '1 Corinthians 13:4', refMl: '1 കൊറിന്തോസ് 13:4' },
];
