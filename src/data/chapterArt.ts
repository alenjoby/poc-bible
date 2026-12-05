export interface CharacterArtInfo {
  id: string;
  image: string;
  label: string;
  characterEn: string;
  characterMl: string;
  subtitleEn: string;
  subtitleMl: string;
}

const ART_CREATION: CharacterArtInfo = {
  id: 'creation',
  image: '/art/creation-genesis.jpg',
  label: 'Creation',
  characterEn: 'In the Beginning, God Created',
  characterMl: 'ആദിയിൽ ദൈവം സൃഷ്ടിച്ചു',
  subtitleEn: 'Creation, Covenant & Origins',
  subtitleMl: 'സൃഷ്ടിയും ആദിമചരിത്രവും',
};

const ART_MOSES: CharacterArtInfo = {
  id: 'moses',
  image: '/art/pentateuch-moses.jpg',
  label: 'Moses',
  characterEn: 'Moses & The Covenant',
  characterMl: 'മോശയും ഉടമ്പടിയും',
  subtitleEn: 'Exodus, The Law & Promised Land',
  subtitleMl: 'പുറപ്പാടും നിയമവും വാഗ്ദത്തഭൂമിയും',
};

const ART_DAVID: CharacterArtInfo = {
  id: 'david',
  image: '/art/psalms-david.jpg',
  label: 'King David',
  characterEn: 'King David, Psalmist of Israel',
  characterMl: 'ദാവീദ് രാജാവും സങ്കീർത്തനങ്ങളും',
  subtitleEn: 'Songs of Praise, Wisdom & Kings',
  subtitleMl: 'സ്തുതിഗീതങ്ങളും ജ്ഞാനഗ്രന്ഥങ്ങളും',
};

const ART_ISAIAH: CharacterArtInfo = {
  id: 'isaiah',
  image: '/art/prophets-isaiah.jpg',
  label: 'Prophets',
  characterEn: 'Prophet Isaiah & The Prophets',
  characterMl: 'ഏശയ്യാ പ്രവാചകനും പ്രവചനങ്ങളും',
  subtitleEn: 'Messianic Hope & Prophetic Call',
  subtitleMl: 'പ്രവാചകസന്ദേശങ്ങളും രക്ഷാവാഗ്ദാനവും',
};

const ART_JESUS: CharacterArtInfo = {
  id: 'jesus',
  image: '/art/gospels-jesus.jpg',
  label: 'Shepherd',
  characterEn: 'Jesus Christ, the Good Shepherd',
  characterMl: 'നല്ല ഇടയനായ ഈശോമിശിഹാ',
  subtitleEn: 'Gospel & Life of Our Lord',
  subtitleMl: 'സുവിശേഷവും രക്ഷകന്റെ ജീവചരിത്രവും',
};

const ART_MARY: CharacterArtInfo = {
  id: 'mary',
  image: '/art/devotion-mary.jpg',
  label: 'Virgin Mary',
  characterEn: 'Blessed Virgin Mary',
  characterMl: 'പരിശുദ്ധ കന്യകാമറിയം',
  subtitleEn: 'Annunciation, Magnificat & Devotion',
  subtitleMl: 'മംഗളവാർത്തയും മാതൃസ്നേഹവും',
};

const ART_NATIVITY: CharacterArtInfo = {
  id: 'nativity',
  image: '/art/nativity-bethlehem.jpg',
  label: 'Bethlehem',
  characterEn: 'The Nativity at Bethlehem',
  characterMl: 'ബെത്ലഹേമിലെ തിരുപ്പിറവി',
  subtitleEn: 'Star of Bethlehem & Incarnation',
  subtitleMl: 'രക്ഷകന്റെ ജനനവും മംഗളവാർത്തയും',
};

const ART_EUCHARIST: CharacterArtInfo = {
  id: 'eucharist',
  image: '/art/last-supper-eucharist.jpg',
  label: 'Eucharist',
  characterEn: 'Bread of Life & Last Supper',
  characterMl: 'ജീവന്റെ അപ്പവും അന്ത്യഅത്താഴവും',
  subtitleEn: 'Institution of the Holy Eucharist',
  subtitleMl: 'വിശുദ്ധ കുർബാനയുടെ സ്ഥാപനം',
};

const ART_CALVARY: CharacterArtInfo = {
  id: 'calvary',
  image: '/art/crucifixion-calvary.jpg',
  label: 'Calvary',
  characterEn: 'The Cross of Calvary',
  characterMl: 'കാൽവരിയിലെ തിരുക്കുരിശ്',
  subtitleEn: 'Passion, Sacrifice & Redemption',
  subtitleMl: 'പീഡാസഹനവും ലോകരക്ഷയും',
};

const ART_RESURRECTION: CharacterArtInfo = {
  id: 'resurrection',
  image: '/art/resurrection-easter.jpg',
  label: 'Easter',
  characterEn: 'The Resurrection & New Life',
  characterMl: 'ഉത്ഥാനവും നിത്യജീവനും',
  subtitleEn: 'Victory Over Death & Eternal Glory',
  subtitleMl: 'മരണത്തിൻമേലുള്ള വിജയവും പ്രത്യാശയും',
};

const ART_PAUL: CharacterArtInfo = {
  id: 'paul',
  image: '/art/epistles-paul.jpg',
  label: 'St. Paul',
  characterEn: 'Saint Paul & The Apostles',
  characterMl: 'വിശുദ്ധ പൗലോസും അപ്പസ്തോലന്മാരും',
  subtitleEn: 'Early Church & Apostolic Letters',
  subtitleMl: 'ആദിമസഭയും ലേഖനങ്ങളും',
};

const ART_GALILEE: CharacterArtInfo = {
  id: 'galilee',
  image: '/art/olive-garden-peace.jpg',
  label: 'Galilee',
  characterEn: 'Peace of Galilee',
  characterMl: 'ഗലീലിയിലെ സമാധാനം',
  subtitleEn: 'Contemplation, Prayer & Serenity',
  subtitleMl: 'ധ്യാനവും ആത്മീയ സമാധാനവും',
};

export const GALLERY_ARTWORKS: CharacterArtInfo[] = [
  ART_JESUS,
  ART_GALILEE,
  ART_RESURRECTION,
  ART_MARY,
  ART_CREATION,
  ART_EUCHARIST,
  ART_CALVARY,
  ART_NATIVITY,
  ART_MOSES,
  ART_DAVID,
  ART_ISAIAH,
  ART_PAUL,
];

/**
 * Returns the contextual biblical character/scene artwork for the current book, chapter, or verse.
 */
export function getCharacterArt(bookId: number, chapter: number, verse?: number): CharacterArtInfo {
  // Genesis Creation (Ch 1-2)
  if (bookId === 1 && chapter <= 2) return ART_CREATION;

  // Nativity & Annunciation
  if ((bookId === 47 && chapter <= 2) || (bookId === 49 && chapter === 2)) return ART_NATIVITY;
  if (bookId === 49 && chapter === 1) return ART_MARY;
  if (bookId === 50 && chapter === 2 && (!verse || verse <= 12)) return ART_MARY;
  if (bookId === 73 && chapter === 12) return ART_MARY;

  // Eucharist & Bread of Life
  if (
    (bookId === 50 && chapter === 6) ||
    (bookId === 47 && chapter === 26) ||
    (bookId === 48 && chapter === 14) ||
    (bookId === 49 && chapter === 22) ||
    (bookId === 53 && chapter === 11)
  ) {
    return ART_EUCHARIST;
  }

  // Passion & Crucifixion
  if (
    (bookId === 47 && chapter === 27) ||
    (bookId === 48 && chapter === 15) ||
    (bookId === 49 && chapter === 23) ||
    (bookId === 50 && chapter === 19) ||
    (bookId === 29 && chapter === 53)
  ) {
    return ART_CALVARY;
  }

  // Resurrection & Easter
  if (
    (bookId === 47 && chapter === 28) ||
    (bookId === 48 && chapter === 16) ||
    (bookId === 49 && chapter === 24) ||
    (bookId === 50 && chapter >= 20) ||
    (bookId === 53 && chapter === 15) ||
    bookId === 73
  ) {
    return ART_RESURRECTION;
  }

  // Sermon on the Mount / Beatitudes / Peace
  if ((bookId === 47 && chapter >= 5 && chapter <= 7) || (bookId === 50 && chapter === 14)) {
    return ART_GALILEE;
  }

  // Judith & Esther
  if (bookId === 18 || bookId === 19) {
    return {
      ...ART_MARY,
      characterEn: bookId === 18 ? 'Judith of Bethulia' : 'Queen Esther',
      characterMl: bookId === 18 ? 'യൂദിത്ത്' : 'എസ്തേർ രാജ്ഞി',
      subtitleEn: 'Courage & Faithfulness in God',
      subtitleMl: 'ധൈര്യത്തിന്റെയും വിശ്വാസത്തിന്റെയും മാതൃക',
    };
  }

  // General 73-book mapping
  if (bookId >= 1 && bookId <= 8) return ART_MOSES;
  if (bookId >= 9 && bookId <= 28) return ART_DAVID;
  if (bookId >= 29 && bookId <= 46) return ART_ISAIAH;
  if (bookId >= 47 && bookId <= 50) return ART_JESUS;
  return ART_PAUL;
}
