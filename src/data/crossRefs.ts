export interface CrossRefTarget {
  bookId: number;
  chapter: number;
  verse: number;
  labelEn: string;
  labelMl: string;
}

/**
 * Curated cross-reference links keyed by `${bookId}:${chapter}:${verse}`.
 */
export const CROSS_REFS: Record<string, CrossRefTarget[]> = {
  '1:1:1': [
    { bookId: 50, chapter: 1, verse: 1, labelEn: 'John 1:1', labelMl: 'യോഹന്നാൻ 1:1' },
    { bookId: 65, chapter: 11, verse: 3, labelEn: 'Hebrews 11:3', labelMl: 'ഹെബ്രായർ 11:3' },
    { bookId: 23, chapter: 33, verse: 6, labelEn: 'Psalm 33:6', labelMl: 'സങ്കീർത്തനം 33:6' },
  ],
  '50:1:1': [
    { bookId: 1, chapter: 1, verse: 1, labelEn: 'Genesis 1:1', labelMl: 'ഉല്പത്തി 1:1' },
    { bookId: 69, chapter: 1, verse: 1, labelEn: '1 John 1:1', labelMl: '1 യോഹന്നാൻ 1:1' },
    { bookId: 73, chapter: 19, verse: 13, labelEn: 'Revelation 19:13', labelMl: 'വെളിപാട് 19:13' },
  ],
  '50:3:16': [
    { bookId: 52, chapter: 5, verse: 8, labelEn: 'Romans 5:8', labelMl: 'റോമാ 5:8' },
    { bookId: 69, chapter: 4, verse: 9, labelEn: '1 John 4:9', labelMl: '1 യോഹന്നാൻ 4:9' },
    { bookId: 56, chapter: 2, verse: 4, labelEn: 'Ephesians 2:4', labelMl: 'എഫേസോസ് 2:4' },
  ],
  '23:23:1': [
    { bookId: 50, chapter: 10, verse: 11, labelEn: 'John 10:11', labelMl: 'യോഹന്നാൻ 10:11' },
    { bookId: 29, chapter: 40, verse: 11, labelEn: 'Isaiah 40:11', labelMl: 'ഏശയ്യാ 40:11' },
    { bookId: 73, chapter: 7, verse: 17, labelEn: 'Revelation 7:17', labelMl: 'വെളിപാട് 7:17' },
  ],
  '50:10:11': [
    { bookId: 23, chapter: 23, verse: 1, labelEn: 'Psalm 23:1', labelMl: 'സങ്കീർത്തനം 23:1' },
    { bookId: 33, chapter: 34, verse: 11, labelEn: 'Ezekiel 34:11', labelMl: 'എസെക്കിയേൽ 34:11' },
  ],
  '47:11:28': [
    { bookId: 28, chapter: 51, verse: 26, labelEn: 'Sirach 51:26', labelMl: 'പ്രഭാഷകൻ 51:26' },
    { bookId: 30, chapter: 6, verse: 16, labelEn: 'Jeremiah 6:16', labelMl: 'ജെറെമിയ 6:16' },
  ],
  '50:14:6': [
    { bookId: 51, chapter: 4, verse: 12, labelEn: 'Acts 4:12', labelMl: 'അപ്പ. 4:12' },
    { bookId: 65, chapter: 10, verse: 20, labelEn: 'Hebrews 10:20', labelMl: 'ഹെബ്രായർ 10:20' },
  ],
  '50:15:5': [
    { bookId: 57, chapter: 4, verse: 13, labelEn: 'Philippians 4:13', labelMl: 'ഫിലിപ്പി 4:13' },
    { bookId: 23, chapter: 80, verse: 8, labelEn: 'Psalm 80:8', labelMl: 'സങ്കീർത്തനം 80:8' },
  ],
  '52:8:28': [
    { bookId: 30, chapter: 29, verse: 11, labelEn: 'Jeremiah 29:11', labelMl: 'ജെറെമിയ 29:11' },
    { bookId: 1, chapter: 50, verse: 20, labelEn: 'Genesis 50:20', labelMl: 'ഉല്പത്തി 50:20' },
  ],
  '49:1:28': [
    { bookId: 7, chapter: 6, verse: 12, labelEn: 'Judges 6:12', labelMl: 'ന്യായാധിപന്മാർ 6:12' },
    { bookId: 43, chapter: 3, verse: 14, labelEn: 'Zephaniah 3:14', labelMl: 'സെഫാനിയ 3:14' },
  ],
};

export function getCrossRefs(bookId: number, chapter: number, verse: number): CrossRefTarget[] {
  return CROSS_REFS[`${bookId}:${chapter}:${verse}`] ?? [];
}
