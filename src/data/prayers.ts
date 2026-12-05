export interface RosaryMystery {
  id: 'joyful' | 'sorrowful' | 'glorious' | 'luminous';
  nameEn: string;
  nameMl: string;
  daysEn: string;
  daysMl: string;
  decades: { titleEn: string; titleMl: string; ref: string }[];
}

export const ROSARY_MYSTERIES: RosaryMystery[] = [
  {
    id: 'joyful',
    nameEn: 'Joyful Mysteries',
    nameMl: 'സന്തോഷത്തിന്റെ രഹസ്യങ്ങൾ',
    daysEn: 'Monday & Saturday',
    daysMl: 'തിങ്കൾ, ശനി',
    decades: [
      { titleEn: 'The Annunciation', titleMl: 'മംഗളവാർത്ത', ref: 'Luke 1:26-38' },
      { titleEn: 'The Visitation', titleMl: 'എലിസബത്തിനെ സന്ദർശിക്കൽ', ref: 'Luke 1:39-56' },
      { titleEn: 'The Nativity of Jesus', titleMl: 'ഈശോയുടെ ജനനം', ref: 'Luke 2:1-20' },
      { titleEn: 'The Presentation in the Temple', titleMl: 'ദേവാലയത്തിൽ കാഴ്ചവെക്കൽ', ref: 'Luke 2:22-38' },
      { titleEn: 'Finding Jesus in the Temple', titleMl: 'ദേവാലയത്തിൽ കണ്ടെത്തൽ', ref: 'Luke 2:41-52' },
    ],
  },
  {
    id: 'sorrowful',
    nameEn: 'Sorrowful Mysteries',
    nameMl: 'ദുഃഖത്തിന്റെ രഹസ്യങ്ങൾ',
    daysEn: 'Tuesday & Friday',
    daysMl: 'ചൊവ്വ, വെള്ളി',
    decades: [
      { titleEn: 'The Agony in the Garden', titleMl: 'ഗത്സെമനിയിലെ രക്തവിയർപ്പ്', ref: 'Matthew 26:36-46' },
      { titleEn: 'The Scourging at the Pillar', titleMl: 'ചമ്മട്ടി കൊണ്ടുള്ള അടി', ref: 'Matthew 27:26' },
      { titleEn: 'The Crowning with Thorns', titleMl: 'മുൾമുടി ധരിപ്പിക്കൽ', ref: 'Matthew 27:27-31' },
      { titleEn: 'The Carrying of the Cross', titleMl: 'കുരിശുവഹിക്കൽ', ref: 'Luke 23:26-32' },
      { titleEn: 'The Crucifixion and Death', titleMl: 'കുരിശുമരണം', ref: 'John 19:17-30' },
    ],
  },
  {
    id: 'glorious',
    nameEn: 'Glorious Mysteries',
    nameMl: 'മഹിമയുടെ രഹസ്യങ്ങൾ',
    daysEn: 'Wednesday & Sunday',
    daysMl: 'ബുധൻ, ഞായർ',
    decades: [
      { titleEn: 'The Resurrection', titleMl: 'ഈശോയുടെ ഉയിർപ്പ്', ref: 'Matthew 28:1-10' },
      { titleEn: 'The Ascension', titleMl: 'സ്വർഗ്ഗാരോഹണം', ref: 'Acts 1:6-11' },
      { titleEn: 'Descent of the Holy Spirit', titleMl: 'പരിശുദ്ധാത്മാവിന്റെ ആഗമനം', ref: 'Acts 2:1-13' },
      { titleEn: 'The Assumption of Mary', titleMl: 'മാതാവിന്റെ സ്വർഗ്ഗാരോപണം', ref: 'Revelation 12:1' },
      { titleEn: 'The Coronation of Mary', titleMl: 'സ്വർഗ്ഗരാജ്ഞിയായി മുടിധാരണം', ref: 'Revelation 12:1-6' },
    ],
  },
  {
    id: 'luminous',
    nameEn: 'Luminous Mysteries',
    nameMl: 'പ്രകാശത്തിന്റെ രഹസ്യങ്ങൾ',
    daysEn: 'Thursday',
    daysMl: 'വ്യാഴം',
    decades: [
      { titleEn: 'The Baptism in the Jordan', titleMl: 'ജോർദ്ദാൻ നദിയിലെ ജ്ഞാനസ്നാനം', ref: 'Matthew 3:13-17' },
      { titleEn: 'The Wedding at Cana', titleMl: 'കാനായിലെ വിവാഹവിരുന്ന്', ref: 'John 2:1-11' },
      { titleEn: 'Proclamation of the Kingdom', titleMl: 'ദൈവരാജ്യ പ്രഘോഷണം', ref: 'Mark 1:14-15' },
      { titleEn: 'The Transfiguration', titleMl: 'രൂപാന്തരീകരണം', ref: 'Luke 9:28-36' },
      { titleEn: 'Institution of the Eucharist', titleMl: 'വിശുദ്ധ കുർബാനയുടെ സ്ഥാപനം', ref: 'Luke 22:14-20' },
    ],
  },
];

export function getTodaysMystery(): RosaryMystery {
  const day = new Date().getDay(); // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
  if (day === 1 || day === 6) return ROSARY_MYSTERIES[0]; // Joyful
  if (day === 2 || day === 5) return ROSARY_MYSTERIES[1]; // Sorrowful
  if (day === 4) return ROSARY_MYSTERIES[3]; // Luminous
  return ROSARY_MYSTERIES[2]; // Glorious (Sun, Wed)
}

export interface PrayerItem {
  id: string;
  titleEn: string;
  titleMl: string;
  textEn: string;
  textMl: string;
}

export const COMMON_PRAYERS: PrayerItem[] = [
  {
    id: 'our-father',
    titleEn: 'Our Father',
    titleMl: 'സ്വർഗ്ഗസ്ഥനായ ഞങ്ങളുടെ പിതാവേ',
    textEn:
      'Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.',
    textMl:
      'സ്വർഗ്ഗസ്ഥനായ ഞങ്ങളുടെ പിതാവേ, അങ്ങയുടെ നാമം പൂജിതമാകണമേ; അങ്ങയുടെ രാജ്യം വരേണമേ; അങ്ങയുടെ തിരുമനസ്സ് സ്വർഗ്ഗത്തിലെപ്പോലെ ഭൂമിയിലുമാകണമേ. അന്നന്നു വേണ്ട ആഹാരം ഇന്ന് ഞങ്ങൾക്കു തരണമേ; ഞങ്ങളോടു തെറ്റു ചെയ്യുന്നവരോടു ഞങ്ങൾ ക്ഷമിക്കുന്നതുപോലെ ഞങ്ങളുടെ തെറ്റുകൾ ഞങ്ങളോടും ക്ഷമിക്കണമേ; ഞങ്ങളെ പ്രലോഭനത്തിൽ ഉൾപ്പെടുത്തരുതേ; തിന്മയിൽനിന്ന് ഞങ്ങളെ രക്ഷിക്കണമേ. ആമ്മേൻ.',
  },
  {
    id: 'hail-mary',
    titleEn: 'Hail Mary',
    titleMl: 'നന്മ നിറഞ്ഞ മറിയമേ',
    textEn:
      'Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.',
    textMl:
      'നന്മ നിറഞ്ഞ മറിയമേ സ്വസ്തി! കർത്താവ് അങ്ങയോടുകൂടെ. സ്ത്രീകളിൽ അങ്ങ് അനുഗ്രഹിക്കപ്പെട്ടവളാകുന്നു. അങ്ങയുടെ ഉദരത്തിൻ ഫലമായ ഈശോ അനുഗ്രഹിക്കപ്പെട്ടവനാകുന്നു. പരിശുദ്ധ മറിയമേ, തമ്പുരാന്റെ അമ്മേ, പാപികളായ ഞങ്ങൾക്കുവേണ്ടി ഇപ്പോഴും ഞങ്ങളുടെ മരണസമയത്തും തമ്പുരാനോട് അപേക്ഷിക്കണമേ. ആമ്മേൻ.',
  },
  {
    id: 'glory-be',
    titleEn: 'Glory Be',
    titleMl: 'ത്രിത്വസ്തുതി',
    textEn:
      'Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen.',
    textMl:
      'പിതാവിനും പുത്രനും പരിശുദ്ധാത്മാവിനും സ്തുതി. ആദിയിലെപ്പോലെ ഇപ്പോഴും എപ്പോഴും എന്നേക്കും. ആമ്മേൻ.',
  },
  {
    id: 'angelus',
    titleEn: 'The Angelus',
    titleMl: 'ത്രികാലജപം (കർത്താവിന്റെ മാലാഖ)',
    textEn:
      'V. The Angel of the Lord declared unto Mary.\nR. And she conceived of the Holy Spirit. (Hail Mary)\n\nV. Behold the handmaid of the Lord.\nR. Be it done unto me according to thy word. (Hail Mary)\n\nV. And the Word was made flesh.\nR. And dwelt among us. (Hail Mary)\n\nV. Pray for us, O holy Mother of God.\nR. That we may be made worthy of the promises of Christ. Amen.',
    textMl:
      'കർത്താവിന്റെ മാലാഖ പരിശുദ്ധ മറിയത്തോടു വചിച്ചു. പരിശുദ്ധാത്മാവാൽ മറിയം ഗർഭം ധരിച്ചു. (1 നന്മ)\n\nഇതാ കർത്താവിന്റെ ദാസി! നിന്റെ വാക്ക് എന്നിൽ നിറവേറട്ടെ. (1 നന്മ)\n\nവചനം മാംസമായി; നമ്മുടെ ഇടയിൽ വസിച്ചു. (1 നന്മ)\n\nഈശോമിശിഹായുടെ വാഗ്ദാനങ്ങൾക്ക് ഞങ്ങൾ യോഗ്യരാകുവാൻ, സർവ്വേശ്വരന്റെ പരിശുദ്ധ മാതാവേ ഞങ്ങൾക്കുവേണ്ടി അപേക്ഷിക്കണമേ. ആമ്മേൻ.',
  },
  {
    id: 'divine-mercy',
    titleEn: 'Divine Mercy Chaplet',
    titleMl: 'കരുണക്കൊന്ത (ദിവ്യകാരുണ്യ ജപമാല)',
    textEn:
      'On the large beads:\nEternal Father, I offer you the Body and Blood, Soul and Divinity of Your Dearly Beloved Son, Our Lord, Jesus Christ, in atonement for our sins and those of the whole world.\n\nOn the 10 small beads:\nFor the sake of His sorrowful Passion, have mercy on us and on the whole world.\n\nConcluding Prayer (3x):\nHoly God, Holy Mighty One, Holy Immortal One, have mercy on us and on the whole world.',
    textMl:
      'വലിയ മണികളിൽ:\nനിത്യപിതാവേ, ഞങ്ങളുടെയും ലോകം മുഴുവന്റെയും പാപങ്ങൾക്ക് പരിഹാരമായി, ഞങ്ങളുടെ നാഥനും അങ്ങയുടെ ഏറ്റവും പ്രിയപുത്രനുമായ ഈശോമിശിഹായുടെ തിരുശരീരവും തിരുരക്തവും ആത്മാവും ദൈവത്വവും അങ്ങേക്ക് ഞാൻ കാഴ്ചവയ്ക്കുന്നു.\n\nചെറിയ 10 മണികളിൽ:\nഈശോയുടെ അതിദാരുണമായ പീഡാസഹനങ്ങളെക്കുറിച്ച്, പിതാവേ ഞങ്ങളുടെമേലും ലോകം മുഴുവന്റെമേലും കരുണയായിരിക്കണമേ.\n\nസമാപന പ്രാർത്ഥന (3 പ്രാവശ്യം):\nപരിശുദ്ധനായ ദൈവമേ, പരിശുദ്ധനായ ബലവാനേ, പരിശുദ്ധനായ അമർത്യനേ, ഞങ്ങളുടെമേലും ലോകം മുഴുവന്റെമേലും കരുണയായിരിക്കണമേ.',
  },
  {
    id: 'hail-holy-queen',
    titleEn: 'Hail, Holy Queen',
    titleMl: 'പരിശുദ്ധ രാജ്ഞീ (സാൽവേ റജീന)',
    textEn:
      'Hail, holy Queen, Mother of mercy, our life, our sweetness, and our hope. To thee do we cry, poor banished children of Eve; to thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious advocate, thine eyes of mercy toward us; and after this our exile, show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary. Amen.',
    textMl:
      'പരിശുദ്ധ രാജ്ഞീ, കരുണയുടെ മാതാവേ, സ്വസ്തി! ഞങ്ങളുടെ ജീവനും മാധുര്യവും ശരണവുമേ, സ്വസ്തി! ഹവ്വായുടെ പുറന്തള്ളപ്പെട്ട മക്കളായ ഞങ്ങൾ അങ്ങേപ്പക്കൽ നിലവിളിക്കുന്നു. കണ്ണുനീരിന്റെ ഈ താഴ്വരയിൽനിന്ന് വിങ്ങിക്കരഞ്ഞു അങ്ങേപ്പക്കൽ ഞങ്ങൾ നെടുവീർപ്പിടുന്നു. ആകയാൽ ഞങ്ങളുടെ മദ്ധ്യസ്ഥേ, അങ്ങയുടെ കരുണയുള്ള കണ്ണുകൾ ഞങ്ങളുടെ നേരെ തിരിക്കണമേ. ഞങ്ങളുടെ ഈ പ്രവാസത്തിനുശേഷം അങ്ങയുടെ ഉദരത്തിന്റെ അനുഗ്രഹീത ഫലമായ ഈശോയെ ഞങ്ങൾക്ക് കാണിച്ചുതരണമേ. കരുണയും വാത്സല്യവും മാധുര്യവും നിറഞ്ഞ കന്യകാമറിയമേ. ആമ്മേൻ.',
  },
];

export const STATIONS_OF_THE_CROSS: { num: number; en: string; ml: string }[] = [
  { num: 1, en: 'Jesus is condemned to death', ml: 'ഈശോ മരണത്തിനു വിധിക്കപ്പെടുന്നു' },
  { num: 2, en: 'Jesus takes up His Cross', ml: 'ഈശോ കുരിശു ചുമക്കുന്നു' },
  { num: 3, en: 'Jesus falls the first time', ml: 'ഈശോ ഒന്നാം പ്രാവശ്യം വീഴുന്നു' },
  { num: 4, en: 'Jesus meets His sorrowful Mother', ml: 'ഈശോ തന്റെ മാതാവിനെ കാണുന്നു' },
  { num: 5, en: 'Simon of Cyrene helps carry the Cross', ml: 'ശിമയോൻ ഈശോയെ സഹായിക്കുന്നു' },
  { num: 6, en: 'Veronica wipes the face of Jesus', ml: 'വെറോനിക്ക ഈശോയുടെ തിരുമുഖം തുടയ്ക്കുന്നു' },
  { num: 7, en: 'Jesus falls the second time', ml: 'ഈശോ രണ്ടാം പ്രാവശ്യം വീഴുന്നു' },
  { num: 8, en: 'Jesus consoles the women of Jerusalem', ml: 'ഈശോ ജറുസലേം സ്ത്രീകളെ ആശ്വസിപ്പിക്കുന്നു' },
  { num: 9, en: 'Jesus falls the third time', ml: 'ഈശോ മൂന്നാം പ്രാവശ്യം വീഴുന്നു' },
  { num: 10, en: 'Jesus is stripped of His garments', ml: 'ഈശോയുടെ വസ്ത്രങ്ങൾ ഉരിഞ്ഞെടുക്കപ്പെടുന്നു' },
  { num: 11, en: 'Jesus is nailed to the Cross', ml: 'ഈശോ കുരിശിൽ തറയ്ക്കപ്പെടുന്നു' },
  { num: 12, en: 'Jesus dies on the Cross', ml: 'ഈശോ കുരിശിൽ മരിക്കുന്നു' },
  { num: 13, en: 'Jesus is taken down from the Cross', ml: 'ഈശോയുടെ തിരുശരീരം മാതാവിന്റെ മടിയിൽ കിടത്തുന്നു' },
  { num: 14, en: 'Jesus is laid in the tomb', ml: 'ഈശോ കല്ലറയിൽ സംസ്കരിക്കപ്പെടുന്നു' },
];
