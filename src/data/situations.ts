export interface SituationTopic {
  id: string;
  titleEn: string;
  titleMl: string;
  verses: {
    bookId: number;
    chapter: number;
    verse: number;
    refEn: string;
    refMl: string;
  }[];
}

export const SITUATIONS: SituationTopic[] = [
  {
    id: 'peace',
    titleEn: 'Peace & Calm',
    titleMl: 'മനസ്സമാധാനം',
    verses: [
      { bookId: 50, chapter: 14, verse: 27, refEn: 'John 14:27', refMl: 'യോഹന്നാൻ 14:27' },
      { bookId: 57, chapter: 4, verse: 7, refEn: 'Philippians 4:7', refMl: 'ഫിലിപ്പി 4:7' },
      { bookId: 23, chapter: 23, verse: 1, refEn: 'Psalm 23:1', refMl: 'സങ്കീർത്തനം 23:1' },
      { bookId: 29, chapter: 26, verse: 3, refEn: 'Isaiah 26:3', refMl: 'ഏശയ്യാ 26:3' },
    ],
  },
  {
    id: 'work-stress',
    titleEn: 'Work & Anxiety',
    titleMl: 'ജോലിഭാരവും ഉത്കണ്ഠയും',
    verses: [
      { bookId: 47, chapter: 11, verse: 28, refEn: 'Matthew 11:28', refMl: 'മത്തായി 11:28' },
      { bookId: 67, chapter: 5, verse: 7, refEn: '1 Peter 5:7', refMl: '1 പത്രോസ് 5:7' },
      { bookId: 47, chapter: 6, verse: 34, refEn: 'Matthew 6:34', refMl: 'മത്തായി 6:34' },
      { bookId: 58, chapter: 3, verse: 23, refEn: 'Colossians 3:23', refMl: 'കൊളോസോസ് 3:23' },
    ],
  },
  {
    id: 'strength',
    titleEn: 'Strength & Courage',
    titleMl: 'ധൈര്യവും ശക്തിയും',
    verses: [
      { bookId: 57, chapter: 4, verse: 13, refEn: 'Philippians 4:13', refMl: 'ഫിലിപ്പി 4:13' },
      { bookId: 29, chapter: 41, verse: 10, refEn: 'Isaiah 41:10', refMl: 'ഏശയ്യാ 41:10' },
      { bookId: 6, chapter: 1, verse: 9, refEn: 'Joshua 1:9', refMl: 'ജോഷ്വാ 1:9' },
      { bookId: 28, chapter: 2, verse: 1, refEn: 'Sirach 2:1', refMl: 'പ്രഭാഷകൻ 2:1' },
    ],
  },
  {
    id: 'family',
    titleEn: 'Family & Home',
    titleMl: 'കുടുംബവും സ്നേഹവും',
    verses: [
      { bookId: 6, chapter: 24, verse: 15, refEn: 'Joshua 24:15', refMl: 'ജോഷ്വാ 24:15' },
      { bookId: 53, chapter: 13, verse: 4, refEn: '1 Corinthians 13:4', refMl: '1 കൊറിന്തോസ് 13:4' },
      { bookId: 58, chapter: 3, verse: 14, refEn: 'Colossians 3:14', refMl: 'കൊളോസോസ് 3:14' },
      { bookId: 23, chapter: 128, verse: 1, refEn: 'Psalm 128:1', refMl: 'സങ്കീർത്തനം 128:1' },
    ],
  },
  {
    id: 'healing',
    titleEn: 'Healing & Comfort',
    titleMl: 'സൗഖ്യവും ആശ്വാസവും',
    verses: [
      { bookId: 23, chapter: 147, verse: 3, refEn: 'Psalm 147:3', refMl: 'സങ്കീർത്തനം 147:3' },
      { bookId: 30, chapter: 17, verse: 14, refEn: 'Jeremiah 17:14', refMl: 'ജെറെമിയ 17:14' },
      { bookId: 23, chapter: 91, verse: 1, refEn: 'Psalm 91:1', refMl: 'സങ്കീർത്തനം 91:1' },
      { bookId: 66, chapter: 5, verse: 15, refEn: 'James 5:15', refMl: 'യാക്കോബ് 5:15' },
    ],
  },
  {
    id: 'gratitude',
    titleEn: 'Gratitude & Hope',
    titleMl: 'നന്ദിയും പ്രത്യാശയും',
    verses: [
      { bookId: 59, chapter: 5, verse: 18, refEn: '1 Thessalonians 5:18', refMl: '1 തെസലോനിക്കാ 5:18' },
      { bookId: 30, chapter: 29, verse: 11, refEn: 'Jeremiah 29:11', refMl: 'ജെറെമിയ 29:11' },
      { bookId: 52, chapter: 8, verse: 28, refEn: 'Romans 8:28', refMl: 'റോമാ 8:28' },
      { bookId: 23, chapter: 118, verse: 1, refEn: 'Psalm 118:1', refMl: 'സങ്കീർത്തനം 118:1' },
    ],
  },
];
