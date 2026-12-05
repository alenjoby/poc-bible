export interface PlanDay {
  day: number;
  labelEn: string;
  labelMl: string;
  bookId: number;
  chapter: number;
}

export interface ReadingPlan {
  id: string;
  titleEn: string;
  titleMl: string;
  descEn: string;
  descMl: string;
  days: PlanDay[];
}

export const READING_PLANS: ReadingPlan[] = [
  {
    id: 'psalms-peace',
    titleEn: 'Psalms for Peace (7 Days)',
    titleMl: 'സമാധാനത്തിനായുള്ള സങ്കീർത്തനങ്ങൾ (7 ദിവസം)',
    descEn: 'Calming daily Psalms for evening family prayer and trust in God.',
    descMl: 'കുടുംബപ്രാർത്ഥനയ്ക്കും മനസ്സമാധാനത്തിനുമുള്ള തിരഞ്ഞെടുത്ത സങ്കീർത്തനങ്ങൾ.',
    days: [
      { day: 1, labelEn: 'Psalm 23: The Good Shepherd', labelMl: 'സങ്കീർത്തനം 23: നല്ല ഇടയൻ', bookId: 23, chapter: 23 },
      { day: 2, labelEn: 'Psalm 91: Under His Wings', labelMl: 'സങ്കീർത്തനം 91: അത്യുന്നതന്റെ സംരക്ഷണം', bookId: 23, chapter: 91 },
      { day: 3, labelEn: 'Psalm 27: The Lord is My Light', labelMl: 'സങ്കീർത്തനം 27: കർത്താവ് എന്റെ പ്രകാശം', bookId: 23, chapter: 27 },
      { day: 4, labelEn: 'Psalm 46: God is Our Refuge', labelMl: 'സങ്കീർത്തനം 46: ദൈവം നമ്മുടെ അഭയം', bookId: 23, chapter: 46 },
      { day: 5, labelEn: 'Psalm 121: Help from Above', labelMl: 'സങ്കീർത്തനം 121: മലകളിലേക്കു കണ്ണുയർത്തുന്നു', bookId: 23, chapter: 121 },
      { day: 6, labelEn: 'Psalm 139: Wonderfully Made', labelMl: 'സങ്കീർത്തനം 139: ദൈവത്തിന്റെ സർവ്വജ്ഞാനം', bookId: 23, chapter: 139 },
      { day: 7, labelEn: 'Psalm 103: Bless the Lord', labelMl: 'സങ്കീർത്തനം 103: കർത്താവിനെ വാഴ്ത്തുക', bookId: 23, chapter: 103 },
    ],
  },
  {
    id: 'gospel-john',
    titleEn: 'Highlights of John (7 Days)',
    titleMl: 'യോഹന്നാന്റെ സുവിശേഷ യാത്ര (7 ദിവസം)',
    descEn: 'Walk through the seven signs and I AM teachings of Jesus.',
    descMl: 'ഈശോയുടെ അടയാളങ്ങളിലൂടെയും സ്നേഹപ്രബോധനങ്ങളിലൂടെയും ഒരു യാത്ര.',
    days: [
      { day: 1, labelEn: 'John 1: The Word Made Flesh', labelMl: 'യോഹന്നാൻ 1: വചനം മാംസമായി', bookId: 50, chapter: 1 },
      { day: 2, labelEn: 'John 3: Born Again in Spirit', labelMl: 'യോഹന്നാൻ 3: ദൈവസ്നേഹത്തിന്റെ ആഴം', bookId: 50, chapter: 3 },
      { day: 3, labelEn: 'John 6: Bread of Life', labelMl: 'യോഹന്നാൻ 6: ജീവന്റെ അപ്പം', bookId: 50, chapter: 6 },
      { day: 4, labelEn: 'John 10: The Good Shepherd', labelMl: 'യോഹന്നാൻ 10: നല്ല ഇടയൻ', bookId: 50, chapter: 10 },
      { day: 5, labelEn: 'John 14: The Way, Truth & Life', labelMl: 'യോഹന്നാൻ 14: വഴിയും സത്യവും ജീവനും', bookId: 50, chapter: 14 },
      { day: 6, labelEn: 'John 15: The True Vine', labelMl: 'യോഹന്നാൻ 15: സാക്ഷാൽ മുന്തിരിച്ചെടി', bookId: 50, chapter: 15 },
      { day: 7, labelEn: 'John 20: The Resurrection', labelMl: 'യോഹന്നാൻ 20: ഉത്ഥാനം', bookId: 50, chapter: 20 },
    ],
  },
  {
    id: 'catholic-wisdom',
    titleEn: 'Deuterocanonical Treasures (6 Days)',
    titleMl: 'കത്തോലിക്കാ ജ്ഞാനഗ്രന്ഥങ്ങൾ (6 ദിവസം)',
    descEn: 'Discover Tobit, Wisdom, Sirach, Judith and Maccabees.',
    descMl: 'തോബിത്, ജ്ഞാനം, പ്രഭാഷകൻ, യൂദിത്ത്, മക്കബായർ ഗ്രന്ഥങ്ങളിലൂടെ.',
    days: [
      { day: 1, labelEn: 'Tobit 4: A Father’s Counsel', labelMl: 'തോബിത് 4: പിതാവിന്റെ ഉപദേശം', bookId: 17, chapter: 4 },
      { day: 2, labelEn: 'Wisdom 3: Souls of the Just', labelMl: 'ജ്ഞാനം 3: നീതിമാന്മാരുടെ ആത്മാക്കൾ', bookId: 27, chapter: 3 },
      { day: 3, labelEn: 'Sirach 2: Trust in Trials', labelMl: 'പ്രഭാഷകൻ 2: പരീക്ഷണങ്ങളിലെ വിശ്വസ്തത', bookId: 28, chapter: 2 },
      { day: 4, labelEn: 'Sirach 6: True Friendship', labelMl: 'പ്രഭാഷകൻ 6: വിശ്വസ്തനായ സുഹൃത്ത്', bookId: 28, chapter: 6 },
      { day: 5, labelEn: 'Judith 16: Song of Victory', labelMl: 'യൂദിത്ത് 16: വിജയഗീതം', bookId: 18, chapter: 16 },
      { day: 6, labelEn: '2 Maccabees 7: Courage in Faith', labelMl: '2 മക്കബായർ 7: വിശ്വാസത്തിലെ ധൈര്യം', bookId: 21, chapter: 7 },
    ],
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
