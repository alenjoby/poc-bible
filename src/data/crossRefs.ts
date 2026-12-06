export interface CrossRefTarget {
  bookId: number;
  chapter: number;
  verse: number;
  labelEn: string;
  labelMl: string;
}

/**
 * Curated Catholic & Biblical Cross-References keyed by `${bookId}:${chapter}:${verse}`.
 */
export const CROSS_REFS: Record<string, CrossRefTarget[]> = {
  // Genesis & Creation
  '1:1:1': [
    { bookId: 50, chapter: 1, verse: 1, labelEn: 'John 1:1', labelMl: 'യോഹന്നാൻ 1:1' },
    { bookId: 65, chapter: 11, verse: 3, labelEn: 'Hebrews 11:3', labelMl: 'ഹെബ്രായർ 11:3' },
    { bookId: 23, chapter: 33, verse: 6, labelEn: 'Psalm 33:6', labelMl: 'സങ്കീർത്തനം 33:6' },
  ],
  '1:1:27': [
    { bookId: 47, chapter: 19, verse: 4, labelEn: 'Matthew 19:4', labelMl: 'മത്തായി 19:4' },
    { bookId: 27, chapter: 2, verse: 23, labelEn: 'Wisdom 2:23', labelMl: 'ജ്ഞാനം 2:23' },
  ],
  '1:3:15': [
    { bookId: 55, chapter: 4, verse: 4, labelEn: 'Galatians 4:4', labelMl: 'ഗലാത്തിയാ 4:4' },
    { bookId: 73, chapter: 12, verse: 9, labelEn: 'Revelation 12:9', labelMl: 'വെളിപാട് 12:9' },
  ],
  '1:12:3': [
    { bookId: 55, chapter: 3, verse: 8, labelEn: 'Galatians 3:8', labelMl: 'ഗലാത്തിയാ 3:8' },
    { bookId: 51, chapter: 3, verse: 25, labelEn: 'Acts 3:25', labelMl: 'അപ്പ. 3:25' },
  ],
  '1:22:8': [
    { bookId: 50, chapter: 1, verse: 29, labelEn: 'John 1:29', labelMl: 'യോഹന്നാൻ 1:29' },
    { bookId: 65, chapter: 11, verse: 17, labelEn: 'Hebrews 11:17', labelMl: 'ഹെബ്രായർ 11:17' },
  ],
  // Exodus & Deuteronomy
  '2:3:14': [
    { bookId: 50, chapter: 8, verse: 58, labelEn: 'John 8:58', labelMl: 'യോഹന്നാൻ 8:58' },
    { bookId: 73, chapter: 1, verse: 8, labelEn: 'Revelation 1:8', labelMl: 'വെളിപാട് 1:8' },
  ],
  '2:12:46': [
    { bookId: 50, chapter: 19, verse: 36, labelEn: 'John 19:36', labelMl: 'യോഹന്നാൻ 19:36' },
    { bookId: 53, chapter: 5, verse: 7, labelEn: '1 Corinthians 5:7', labelMl: '1 കൊറിന്തോസ് 5:7' },
  ],
  '5:6:5': [
    { bookId: 47, chapter: 22, verse: 37, labelEn: 'Matthew 22:37', labelMl: 'മത്തായി 22:37' },
    { bookId: 49, chapter: 10, verse: 27, labelEn: 'Luke 10:27', labelMl: 'ലൂക്കാ 10:27' },
  ],
  '5:8:3': [
    { bookId: 47, chapter: 4, verse: 4, labelEn: 'Matthew 4:4', labelMl: 'മത്തായി 4:4' },
    { bookId: 50, chapter: 6, verse: 35, labelEn: 'John 6:35', labelMl: 'യോഹന്നാൻ 6:35' },
  ],
  '6:1:9': [
    { bookId: 29, chapter: 41, verse: 10, labelEn: 'Isaiah 41:10', labelMl: 'ഏശയ്യാ 41:10' },
    { bookId: 57, chapter: 4, verse: 13, labelEn: 'Philippians 4:13', labelMl: 'ഫിലിപ്പി 4:13' },
  ],
  // Psalms & Wisdom
  '23:22:1': [
    { bookId: 47, chapter: 27, verse: 46, labelEn: 'Matthew 27:46', labelMl: 'മത്തായി 27:46' },
    { bookId: 48, chapter: 15, verse: 34, labelEn: 'Mark 15:34', labelMl: 'മർക്കോസ് 15:34' },
  ],
  '23:23:1': [
    { bookId: 50, chapter: 10, verse: 11, labelEn: 'John 10:11', labelMl: 'യോഹന്നാൻ 10:11' },
    { bookId: 29, chapter: 40, verse: 11, labelEn: 'Isaiah 40:11', labelMl: 'ഏശയ്യാ 40:11' },
    { bookId: 73, chapter: 7, verse: 17, labelEn: 'Revelation 7:17', labelMl: 'വെളിപാട് 7:17' },
  ],
  '23:27:1': [
    { bookId: 50, chapter: 8, verse: 12, labelEn: 'John 8:12', labelMl: 'യോഹന്നാൻ 8:12' },
    { bookId: 52, chapter: 8, verse: 31, labelEn: 'Romans 8:31', labelMl: 'റോമാ 8:31' },
  ],
  '23:51:10': [
    { bookId: 33, chapter: 36, verse: 26, labelEn: 'Ezekiel 36:26', labelMl: 'എസെക്കിയേൽ 36:26' },
    { bookId: 54, chapter: 5, verse: 17, labelEn: '2 Corinthians 5:17', labelMl: '2 കൊറിന്തോസ് 5:17' },
  ],
  '23:91:11': [
    { bookId: 47, chapter: 4, verse: 6, labelEn: 'Matthew 4:6', labelMl: 'മത്തായി 4:6' },
    { bookId: 65, chapter: 1, verse: 14, labelEn: 'Hebrews 1:14', labelMl: 'ഹെബ്രായർ 1:14' },
  ],
  '23:110:1': [
    { bookId: 47, chapter: 22, verse: 44, labelEn: 'Matthew 22:44', labelMl: 'മത്തായി 22:44' },
    { bookId: 65, chapter: 1, verse: 13, labelEn: 'Hebrews 1:13', labelMl: 'ഹെബ്രായർ 1:13' },
  ],
  '23:118:22': [
    { bookId: 47, chapter: 21, verse: 42, labelEn: 'Matthew 21:42', labelMl: 'മത്തായി 21:42' },
    { bookId: 51, chapter: 4, verse: 11, labelEn: 'Acts 4:11', labelMl: 'അപ്പ. 4:11' },
    { bookId: 67, chapter: 2, verse: 7, labelEn: '1 Peter 2:7', labelMl: '1 പത്രോസ് 2:7' },
  ],
  '24:3:5': [
    { bookId: 23, chapter: 37, verse: 5, labelEn: 'Psalm 37:5', labelMl: 'സങ്കീർത്തനം 37:5' },
    { bookId: 30, chapter: 17, verse: 7, labelEn: 'Jeremiah 17:7', labelMl: 'ജെറെമിയ 17:7' },
  ],
  '27:3:1': [
    { bookId: 52, chapter: 8, verse: 38, labelEn: 'Romans 8:38', labelMl: 'റോമാ 8:38' },
    { bookId: 50, chapter: 10, verse: 28, labelEn: 'John 10:28', labelMl: 'യോഹന്നാൻ 10:28' },
  ],
  '28:2:1': [
    { bookId: 66, chapter: 1, verse: 12, labelEn: 'James 1:12', labelMl: 'യാക്കോബ് 1:12' },
    { bookId: 67, chapter: 1, verse: 7, labelEn: '1 Peter 1:7', labelMl: '1 പത്രോസ് 1:7' },
  ],
  // Prophets
  '29:7:14': [
    { bookId: 47, chapter: 1, verse: 23, labelEn: 'Matthew 1:23', labelMl: 'മത്തായി 1:23' },
    { bookId: 49, chapter: 1, verse: 31, labelEn: 'Luke 1:31', labelMl: 'ലൂക്കാ 1:31' },
  ],
  '29:9:6': [
    { bookId: 49, chapter: 2, verse: 11, labelEn: 'Luke 2:11', labelMl: 'ലൂക്കാ 2:11' },
    { bookId: 50, chapter: 3, verse: 16, labelEn: 'John 3:16', labelMl: 'യോഹന്നാൻ 3:16' },
  ],
  '29:40:3': [
    { bookId: 47, chapter: 3, verse: 3, labelEn: 'Matthew 3:3', labelMl: 'മത്തായി 3:3' },
    { bookId: 50, chapter: 1, verse: 23, labelEn: 'John 1:23', labelMl: 'യോഹന്നാൻ 1:23' },
  ],
  '29:41:10': [
    { bookId: 6, chapter: 1, verse: 9, labelEn: 'Joshua 1:9', labelMl: 'ജോഷ്വാ 1:9' },
    { bookId: 52, chapter: 8, verse: 31, labelEn: 'Romans 8:31', labelMl: 'റോമാ 8:31' },
  ],
  '29:53:5': [
    { bookId: 67, chapter: 2, verse: 24, labelEn: '1 Peter 2:24', labelMl: '1 പത്രോസ് 2:24' },
    { bookId: 52, chapter: 4, verse: 25, labelEn: 'Romans 4:25', labelMl: 'റോമാ 4:25' },
  ],
  '29:61:1': [
    { bookId: 49, chapter: 4, verse: 18, labelEn: 'Luke 4:18', labelMl: 'ലൂക്കാ 4:18' },
  ],
  '30:29:11': [
    { bookId: 52, chapter: 8, verse: 28, labelEn: 'Romans 8:28', labelMl: 'റോമാ 8:28' },
    { bookId: 23, chapter: 138, verse: 8, labelEn: 'Psalm 138:8', labelMl: 'സങ്കീർത്തനം 138:8' },
  ],
  '30:31:31': [
    { bookId: 49, chapter: 22, verse: 20, labelEn: 'Luke 22:20', labelMl: 'ലൂക്കാ 22:20' },
    { bookId: 65, chapter: 8, verse: 8, labelEn: 'Hebrews 8:8', labelMl: 'ഹെബ്രായർ 8:8' },
  ],
  '36:2:28': [
    { bookId: 51, chapter: 2, verse: 17, labelEn: 'Acts 2:17', labelMl: 'അപ്പ. 2:17' },
  ],
  '40:5:2': [
    { bookId: 47, chapter: 2, verse: 6, labelEn: 'Matthew 2:6', labelMl: 'മത്തായി 2:6' },
  ],
  // Matthew
  '47:1:23': [
    { bookId: 29, chapter: 7, verse: 14, labelEn: 'Isaiah 7:14', labelMl: 'ഏശയ്യാ 7:14' },
    { bookId: 47, chapter: 28, verse: 20, labelEn: 'Matthew 28:20', labelMl: 'മത്തായി 28:20' },
  ],
  '47:4:4': [
    { bookId: 5, chapter: 8, verse: 3, labelEn: 'Deuteronomy 8:3', labelMl: 'നിയമാവർത്തനം 8:3' },
    { bookId: 50, chapter: 6, verse: 35, labelEn: 'John 6:35', labelMl: 'യോഹന്നാൻ 6:35' },
  ],
  '47:5:3': [
    { bookId: 49, chapter: 6, verse: 20, labelEn: 'Luke 6:20', labelMl: 'ലൂക്കാ 6:20' },
    { bookId: 29, chapter: 66, verse: 2, labelEn: 'Isaiah 66:2', labelMl: 'ഏശയ്യാ 66:2' },
  ],
  '47:5:14': [
    { bookId: 50, chapter: 8, verse: 12, labelEn: 'John 8:12', labelMl: 'യോഹന്നാൻ 8:12' },
    { bookId: 57, chapter: 2, verse: 15, labelEn: 'Philippians 2:15', labelMl: 'ഫിലിപ്പി 2:15' },
  ],
  '47:6:9': [
    { bookId: 49, chapter: 11, verse: 2, labelEn: 'Luke 11:2', labelMl: 'ലൂക്കാ 11:2' },
    { bookId: 52, chapter: 8, verse: 15, labelEn: 'Romans 8:15', labelMl: 'റോമാ 8:15' },
  ],
  '47:6:33': [
    { bookId: 49, chapter: 12, verse: 31, labelEn: 'Luke 12:31', labelMl: 'ലൂക്കാ 12:31' },
    { bookId: 23, chapter: 37, verse: 4, labelEn: 'Psalm 37:4', labelMl: 'സങ്കീർത്തനം 37:4' },
  ],
  '47:11:28': [
    { bookId: 28, chapter: 51, verse: 26, labelEn: 'Sirach 51:26', labelMl: 'പ്രഭാഷകൻ 51:26' },
    { bookId: 30, chapter: 6, verse: 16, labelEn: 'Jeremiah 6:16', labelMl: 'ജെറെമിയ 6:16' },
    { bookId: 23, chapter: 55, verse: 22, labelEn: 'Psalm 55:22', labelMl: 'സങ്കീർത്തനം 55:22' },
  ],
  '47:16:18': [
    { bookId: 50, chapter: 1, verse: 42, labelEn: 'John 1:42', labelMl: 'യോഹന്നാൻ 1:42' },
    { bookId: 56, chapter: 2, verse: 20, labelEn: 'Ephesians 2:20', labelMl: 'എഫേസോസ് 2:20' },
  ],
  '47:22:37': [
    { bookId: 5, chapter: 6, verse: 5, labelEn: 'Deuteronomy 6:5', labelMl: 'നിയമാവർത്തനം 6:5' },
    { bookId: 69, chapter: 4, verse: 19, labelEn: '1 John 4:19', labelMl: '1 യോഹന്നാൻ 4:19' },
  ],
  '47:26:26': [
    { bookId: 50, chapter: 6, verse: 51, labelEn: 'John 6:51', labelMl: 'യോഹന്നാൻ 6:51' },
    { bookId: 53, chapter: 11, verse: 23, labelEn: '1 Corinthians 11:23', labelMl: '1 കൊറിന്തോസ് 11:23' },
  ],
  '47:28:19': [
    { bookId: 48, chapter: 16, verse: 15, labelEn: 'Mark 16:15', labelMl: 'മർക്കോസ് 16:15' },
    { bookId: 51, chapter: 1, verse: 8, labelEn: 'Acts 1:8', labelMl: 'അപ്പ. 1:8' },
  ],
  // Luke
  '49:1:28': [
    { bookId: 7, chapter: 6, verse: 12, labelEn: 'Judges 6:12', labelMl: 'ന്യായാധിപന്മാർ 6:12' },
    { bookId: 43, chapter: 3, verse: 14, labelEn: 'Zephaniah 3:14', labelMl: 'സെഫാനിയ 3:14' },
  ],
  '49:1:37': [
    { bookId: 1, chapter: 18, verse: 14, labelEn: 'Genesis 18:14', labelMl: 'ഉല്പത്തി 18:14' },
    { bookId: 47, chapter: 19, verse: 26, labelEn: 'Matthew 19:26', labelMl: 'മത്തായി 19:26' },
  ],
  '49:1:46': [
    { bookId: 9, chapter: 2, verse: 1, labelEn: '1 Samuel 2:1', labelMl: '1 സാമുവൽ 2:1' },
    { bookId: 23, chapter: 34, verse: 2, labelEn: 'Psalm 34:2', labelMl: 'സങ്കീർത്തനം 34:2' },
  ],
  '49:2:11': [
    { bookId: 29, chapter: 9, verse: 6, labelEn: 'Isaiah 9:6', labelMl: 'ഏശയ്യാ 9:6' },
    { bookId: 50, chapter: 1, verse: 14, labelEn: 'John 1:14', labelMl: 'യോഹന്നാൻ 1:14' },
  ],
  '49:22:19': [
    { bookId: 53, chapter: 11, verse: 24, labelEn: '1 Corinthians 11:24', labelMl: '1 കൊറിന്തോസ് 11:24' },
    { bookId: 50, chapter: 6, verse: 54, labelEn: 'John 6:54', labelMl: 'യോഹന്നാൻ 6:54' },
  ],
  // John
  '50:1:1': [
    { bookId: 1, chapter: 1, verse: 1, labelEn: 'Genesis 1:1', labelMl: 'ഉല്പത്തി 1:1' },
    { bookId: 69, chapter: 1, verse: 1, labelEn: '1 John 1:1', labelMl: '1 യോഹന്നാൻ 1:1' },
    { bookId: 73, chapter: 19, verse: 13, labelEn: 'Revelation 19:13', labelMl: 'വെളിപാട് 19:13' },
  ],
  '50:1:14': [
    { bookId: 57, chapter: 2, verse: 7, labelEn: 'Philippians 2:7', labelMl: 'ഫിലിപ്പി 2:7' },
    { bookId: 65, chapter: 2, verse: 14, labelEn: 'Hebrews 2:14', labelMl: 'ഹെബ്രായർ 2:14' },
  ],
  '50:1:29': [
    { bookId: 29, chapter: 53, verse: 7, labelEn: 'Isaiah 53:7', labelMl: 'ഏശയ്യാ 53:7' },
    { bookId: 73, chapter: 5, verse: 6, labelEn: 'Revelation 5:6', labelMl: 'വെളിപാട് 5:6' },
  ],
  '50:3:16': [
    { bookId: 52, chapter: 5, verse: 8, labelEn: 'Romans 5:8', labelMl: 'റോമാ 5:8' },
    { bookId: 69, chapter: 4, verse: 9, labelEn: '1 John 4:9', labelMl: '1 യോഹന്നാൻ 4:9' },
    { bookId: 56, chapter: 2, verse: 4, labelEn: 'Ephesians 2:4', labelMl: 'എഫേസോസ് 2:4' },
  ],
  '50:6:35': [
    { bookId: 2, chapter: 16, verse: 15, labelEn: 'Exodus 16:15', labelMl: 'പുറപ്പാട് 16:15' },
    { bookId: 50, chapter: 6, verse: 51, labelEn: 'John 6:51', labelMl: 'യോഹന്നാൻ 6:51' },
  ],
  '50:6:51': [
    { bookId: 47, chapter: 26, verse: 26, labelEn: 'Matthew 26:26', labelMl: 'മത്തായി 26:26' },
    { bookId: 53, chapter: 10, verse: 16, labelEn: '1 Corinthians 10:16', labelMl: '1 കൊറിന്തോസ് 10:16' },
  ],
  '50:8:12': [
    { bookId: 23, chapter: 27, verse: 1, labelEn: 'Psalm 27:1', labelMl: 'സങ്കീർത്തനം 27:1' },
    { bookId: 47, chapter: 5, verse: 14, labelEn: 'Matthew 5:14', labelMl: 'മത്തായി 5:14' },
  ],
  '50:10:11': [
    { bookId: 23, chapter: 23, verse: 1, labelEn: 'Psalm 23:1', labelMl: 'സങ്കീർത്തനം 23:1' },
    { bookId: 33, chapter: 34, verse: 11, labelEn: 'Ezekiel 34:11', labelMl: 'എസെക്കിയേൽ 34:11' },
  ],
  '50:11:25': [
    { bookId: 50, chapter: 14, verse: 6, labelEn: 'John 14:6', labelMl: 'യോഹന്നാൻ 14:6' },
    { bookId: 53, chapter: 15, verse: 20, labelEn: '1 Corinthians 15:20', labelMl: '1 കൊറിന്തോസ് 15:20' },
  ],
  '50:14:6': [
    { bookId: 51, chapter: 4, verse: 12, labelEn: 'Acts 4:12', labelMl: 'അപ്പ. 4:12' },
    { bookId: 65, chapter: 10, verse: 20, labelEn: 'Hebrews 10:20', labelMl: 'ഹെബ്രായർ 10:20' },
  ],
  '50:14:27': [
    { bookId: 57, chapter: 4, verse: 7, labelEn: 'Philippians 4:7', labelMl: 'ഫിലിപ്പി 4:7' },
    { bookId: 58, chapter: 3, verse: 15, labelEn: 'Colossians 3:15', labelMl: 'കൊളോസോസ് 3:15' },
  ],
  '50:15:5': [
    { bookId: 57, chapter: 4, verse: 13, labelEn: 'Philippians 4:13', labelMl: 'ഫിലിപ്പി 4:13' },
    { bookId: 23, chapter: 80, verse: 8, labelEn: 'Psalm 80:8', labelMl: 'സങ്കീർത്തനം 80:8' },
  ],
  '50:19:26': [
    { bookId: 73, chapter: 12, verse: 17, labelEn: 'Revelation 12:17', labelMl: 'വെളിപാട് 12:17' },
    { bookId: 49, chapter: 2, verse: 35, labelEn: 'Luke 2:35', labelMl: 'ലൂക്കാ 2:35' },
  ],
  // Acts & Epistles
  '51:1:8': [
    { bookId: 47, chapter: 28, verse: 19, labelEn: 'Matthew 28:19', labelMl: 'മത്തായി 28:19' },
    { bookId: 51, chapter: 2, verse: 4, labelEn: 'Acts 2:4', labelMl: 'അപ്പ. 2:4' },
  ],
  '52:5:8': [
    { bookId: 50, chapter: 3, verse: 16, labelEn: 'John 3:16', labelMl: 'യോഹന്നാൻ 3:16' },
    { bookId: 69, chapter: 4, verse: 10, labelEn: '1 John 4:10', labelMl: '1 യോഹന്നാൻ 4:10' },
  ],
  '52:8:28': [
    { bookId: 30, chapter: 29, verse: 11, labelEn: 'Jeremiah 29:11', labelMl: 'ജെറെമിയ 29:11' },
    { bookId: 1, chapter: 50, verse: 20, labelEn: 'Genesis 50:20', labelMl: 'ഉല്പത്തി 50:20' },
  ],
  '52:8:38': [
    { bookId: 27, chapter: 3, verse: 1, labelEn: 'Wisdom 3:1', labelMl: 'ജ്ഞാനം 3:1' },
    { bookId: 50, chapter: 10, verse: 28, labelEn: 'John 10:28', labelMl: 'യോഹന്നാൻ 10:28' },
  ],
  '53:13:4': [
    { bookId: 69, chapter: 4, verse: 8, labelEn: '1 John 4:8', labelMl: '1 യോഹന്നാൻ 4:8' },
    { bookId: 58, chapter: 3, verse: 14, labelEn: 'Colossians 3:14', labelMl: 'കൊളോസോസ് 3:14' },
  ],
  '53:13:13': [
    { bookId: 59, chapter: 1, verse: 3, labelEn: '1 Thessalonians 1:3', labelMl: '1 തെസലോനിക്കാ 1:3' },
  ],
  '55:5:22': [
    { bookId: 56, chapter: 5, verse: 9, labelEn: 'Ephesians 5:9', labelMl: 'എഫേസോസ് 5:9' },
    { bookId: 50, chapter: 15, verse: 8, labelEn: 'John 15:8', labelMl: 'യോഹന്നാൻ 15:8' },
  ],
  '56:2:8': [
    { bookId: 52, chapter: 3, verse: 24, labelEn: 'Romans 3:24', labelMl: 'റോമാ 3:24' },
    { bookId: 63, chapter: 3, verse: 5, labelEn: 'Titus 3:5', labelMl: 'തീത്തോസ് 3:5' },
  ],
  '56:6:11': [
    { bookId: 59, chapter: 5, verse: 8, labelEn: '1 Thessalonians 5:8', labelMl: '1 തെസലോനിക്കാ 5:8' },
    { bookId: 29, chapter: 59, verse: 17, labelEn: 'Isaiah 59:17', labelMl: 'ഏശയ്യാ 59:17' },
  ],
  '57:4:6': [
    { bookId: 67, chapter: 5, verse: 7, labelEn: '1 Peter 5:7', labelMl: '1 പത്രോസ് 5:7' },
    { bookId: 47, chapter: 6, verse: 25, labelEn: 'Matthew 6:25', labelMl: 'മത്തായി 6:25' },
  ],
  '57:4:13': [
    { bookId: 54, chapter: 12, verse: 9, labelEn: '2 Corinthians 12:9', labelMl: '2 കൊറിന്തോസ് 12:9' },
    { bookId: 50, chapter: 15, verse: 5, labelEn: 'John 15:5', labelMl: 'യോഹന്നാൻ 15:5' },
  ],
  '65:4:12': [
    { bookId: 29, chapter: 55, verse: 11, labelEn: 'Isaiah 55:11', labelMl: 'ഏശയ്യാ 55:11' },
    { bookId: 73, chapter: 1, verse: 16, labelEn: 'Revelation 1:16', labelMl: 'വെളിപാട് 1:16' },
  ],
  '65:11:1': [
    { bookId: 54, chapter: 5, verse: 7, labelEn: '2 Corinthians 5:7', labelMl: '2 കൊറിന്തോസ് 5:7' },
    { bookId: 52, chapter: 8, verse: 24, labelEn: 'Romans 8:24', labelMl: 'റോമാ 8:24' },
  ],
  '66:1:5': [
    { bookId: 24, chapter: 2, verse: 6, labelEn: 'Proverbs 2:6', labelMl: 'സുഭാഷിതങ്ങൾ 2:6' },
    { bookId: 47, chapter: 7, verse: 7, labelEn: 'Matthew 7:7', labelMl: 'മത്തായി 7:7' },
  ],
  '67:5:7': [
    { bookId: 23, chapter: 55, verse: 22, labelEn: 'Psalm 55:22', labelMl: 'സങ്കീർത്തനം 55:22' },
    { bookId: 57, chapter: 4, verse: 6, labelEn: 'Philippians 4:6', labelMl: 'ഫിലിപ്പി 4:6' },
  ],
  '69:4:8': [
    { bookId: 53, chapter: 13, verse: 4, labelEn: '1 Corinthians 13:4', labelMl: '1 കൊറിന്തോസ് 13:4' },
    { bookId: 50, chapter: 3, verse: 16, labelEn: 'John 3:16', labelMl: 'യോഹന്നാൻ 3:16' },
  ],
  '73:21:4': [
    { bookId: 29, chapter: 25, verse: 8, labelEn: 'Isaiah 25:8', labelMl: 'ഏശയ്യാ 25:8' },
    { bookId: 73, chapter: 7, verse: 17, labelEn: 'Revelation 7:17', labelMl: 'വെളിപാട് 7:17' },
  ],
};

export function getCrossRefs(bookId: number, chapter: number, verse: number): CrossRefTarget[] {
  return CROSS_REFS[`${bookId}:${chapter}:${verse}`] ?? [];
}
