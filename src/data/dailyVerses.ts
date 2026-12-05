export interface DailyVerseRef {
  bookId: number;
  chapter: number;
  verse: number;
  theme: string;
}

export const DAILY_VERSES: DailyVerseRef[] = [
  { bookId: 50, chapter: 3, verse: 16, theme: 'God’s Love' },
  { bookId: 23, chapter: 23, verse: 1, theme: 'The Good Shepherd' },
  { bookId: 57, chapter: 4, verse: 13, theme: 'Strength in Christ' },
  { bookId: 52, chapter: 8, verse: 28, theme: 'Providence' },
  { bookId: 47, chapter: 11, verse: 28, theme: 'Rest & Peace' },
  { bookId: 29, chapter: 41, verse: 10, theme: 'Courage' },
  { bookId: 30, chapter: 29, verse: 11, theme: 'Hope & Future' },
  { bookId: 24, chapter: 3, verse: 5, theme: 'Trust' },
  { bookId: 53, chapter: 13, verse: 4, theme: 'Love' },
  { bookId: 50, chapter: 14, verse: 27, theme: 'Peace of Christ' },
  { bookId: 23, chapter: 46, verse: 1, theme: 'Refuge' },
  { bookId: 28, chapter: 2, verse: 1, theme: 'Perseverance (Sirach)' },
  { bookId: 27, chapter: 3, verse: 1, theme: 'Eternal Hope (Wisdom)' },
  { bookId: 47, chapter: 5, verse: 14, theme: 'Light of the World' },
  { bookId: 49, chapter: 1, verse: 37, theme: 'Faith' },
  { bookId: 50, chapter: 1, verse: 5, theme: 'Light in Darkness' },
  { bookId: 23, chapter: 121, verse: 1, theme: 'Help from Above' },
  { bookId: 52, chapter: 12, verse: 12, theme: 'Joy & Prayer' },
  { bookId: 47, chapter: 6, verse: 33, theme: 'Kingdom First' },
  { bookId: 50, chapter: 15, verse: 5, theme: 'True Vine' },
];

export function getTodaysVerseRef(): DailyVerseRef {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return DAILY_VERSES[dayOfYear % DAILY_VERSES.length];
}
