export interface RosaryDecade {
  num: number;
  titleEn: string;
  titleMl: string;
  meditationEn: string;
  meditationMl: string;
  fruitEn: string;
  fruitMl: string;
  ref: string;
}

export interface RosaryMystery {
  id: 'joyful' | 'sorrowful' | 'glorious' | 'luminous';
  nameEn: string;
  nameMl: string;
  daysEn: string;
  daysMl: string;
  decades: RosaryDecade[];
}

export const ROSARY_MYSTERIES: RosaryMystery[] = [
  {
    id: 'joyful',
    nameEn: 'Joyful Mysteries',
    nameMl: 'സന്തോഷത്തിന്റെ രഹസ്യങ്ങൾ',
    daysEn: 'Monday & Saturday',
    daysMl: 'തിങ്കൾ, ശനി',
    decades: [
      {
        num: 1,
        titleEn: 'The Annunciation',
        titleMl: 'മംഗളവാർത്ത (ഒന്നാം രഹസ്യം)',
        meditationEn:
          'First Joyful Mystery: The Angel Gabriel announces to Mary that she is to be the Mother of the Savior, and Mary humbly says yes to God.',
        meditationMl:
          'സന്തോഷത്തിന്റെ ഒന്നാം രഹസ്യം: ദൈവപുത്രന്റെ അമ്മയാകുവാൻ പരിശുദ്ധ കന്യകാമറിയത്തിന് ഗബ്രിയേൽ മാലാഖ മംഗളവാർത്ത നൽകിയതിനെയും മാതാവിന്റെ എളിമയുള്ള സമ്മതത്തെയും നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Humility',
        fruitMl: 'എളിമ (വിനയം)',
        ref: 'Luke 1:26-38',
      },
      {
        num: 2,
        titleEn: 'The Visitation',
        titleMl: 'എലിസബത്തിനെ സന്ദർശിക്കൽ (രണ്ടാം രഹസ്യം)',
        meditationEn:
          'Second Joyful Mystery: Mary travels in haste to the hill country of Judea to serve her cousin Elizabeth, and proclaims the Magnificat.',
        meditationMl:
          'സന്തോഷത്തിന്റെ രണ്ടാം രഹസ്യം: പരിശുദ്ധ കന്യകാമറിയം തന്റെ ബന്ധുവായ എലിസബത്തിനെ സഹായിക്കുവാൻ സന്ദർശിച്ചതിനെയും സ്തോത്രഗീതം ആലപിച്ചതിനെയും നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Love of Neighbor',
        fruitMl: 'പരസ്നേഹം',
        ref: 'Luke 1:39-56',
      },
      {
        num: 3,
        titleEn: 'The Nativity of Jesus',
        titleMl: 'ഈശോയുടെ ജനനം (മൂന്നാം രഹസ്യം)',
        meditationEn:
          'Third Joyful Mystery: Jesus Christ is born in a humble stable in Bethlehem and laid in a manger while angels sing glory to God.',
        meditationMl:
          'സന്തോഷത്തിന്റെ മൂന്നാം രഹസ്യം: നമ്മുടെ കർത്താവീശോമിശിഹാ ബെത്ലഹേമിലെ ഒരു കാലിത്തൊഴുത്തിൽ പിറന്ന് പുൽത്തൊട്ടിയിൽ കിടത്തപ്പെട്ടതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Poverty of Spirit & Detachment',
        fruitMl: 'ദാരിദ്ര്യാരൂപി (ലാളിത്യം)',
        ref: 'Luke 2:1-20',
      },
      {
        num: 4,
        titleEn: 'The Presentation in the Temple',
        titleMl: 'ദേവാലയത്തിൽ കാഴ്ചവെക്കൽ (നാലാം രഹസ്യം)',
        meditationEn:
          'Fourth Joyful Mystery: Mary and Joseph present the Child Jesus in the Temple of Jerusalem, where Simeon recognizes Him as the Light of the nations.',
        meditationMl:
          'സന്തോഷത്തിന്റെ നാലാം രഹസ്യം: പരിശുദ്ധ കന്യകാമറിയവും വിശുദ്ധ യൗസേപ്പിതാവും ഉണ്ണീശോയെ ജറുസലേം ദേവാലയത്തിൽ സമർപ്പിച്ചതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Obedience & Purity',
        fruitMl: 'അനുസരണവും വിശുദ്ധിയും',
        ref: 'Luke 2:22-38',
      },
      {
        num: 5,
        titleEn: 'Finding Jesus in the Temple',
        titleMl: 'ദേവാലയത്തിൽ കണ്ടെത്തൽ (അഞ്ചാം രഹസ്യം)',
        meditationEn:
          'Fifth Joyful Mystery: After three days of anxious searching, Mary and Joseph find twelve-year-old Jesus in the Temple speaking about His Father.',
        meditationMl:
          'സന്തോഷത്തിന്റെ അഞ്ചാം രഹസ്യം: മൂന്നു ദിവസത്തെ അന്വേഷണത്തിനൊടുവിൽ പന്ത്രണ്ടു വയസ്സുകാരനായ ഈശോയെ ദേവാലയത്തിൽ ഗുരുക്കന്മാരുടെ മദ്ധ്യേ കണ്ടെത്തിയതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Zeal for God’s House',
        fruitMl: 'ഈശോയോടുള്ള ഭക്തിയും തീക്ഷ്ണതയും',
        ref: 'Luke 2:41-52',
      },
    ],
  },
  {
    id: 'luminous',
    nameEn: 'Mysteries of Light (Luminous)',
    nameMl: 'പ്രകാശത്തിന്റെ രഹസ്യങ്ങൾ',
    daysEn: 'Thursday',
    daysMl: 'വ്യാഴം',
    decades: [
      {
        num: 1,
        titleEn: 'The Baptism of Jesus in the Jordan',
        titleMl: 'ഈശോയുടെ ജ്ഞാനസ്നാനം (പ്രകാശത്തിന്റെ ഒന്നാം രഹസ്യം)',
        meditationEn:
          'First Mystery of Light: Jesus is baptized by John in the Jordan River. The heavens open, the Spirit descends like a dove, and the Father proclaims: "This is my beloved Son."',
        meditationMl:
          'പ്രകാശത്തിന്റെ ഒന്നാം രഹസ്യം: നമ്മുടെ കർത്താവീശോമിശിഹാ ജോർദ്ദാൻ നദിയിൽ സ്നാപകയോഹന്നാനിൽ നിന്ന് ജ്ഞാനസ്നാനം സ്വീകരിച്ചപ്പോൾ, പരിശുദ്ധാത്മാവ് പ്രാവിന്റെ രൂപത്തിൽ ഇറങ്ങിവരികയും പിതാവിന്റെ സ്വരം കേൾക്കുകയും ചെയ്തതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Openness to the Holy Spirit & Fidelity to Baptism',
        fruitMl: 'ജ്ഞാനസ്നാന വ്രതങ്ങളോടുള്ള വിശ്വസ്തത',
        ref: 'Matthew 3:13-17',
      },
      {
        num: 2,
        titleEn: 'The Wedding at Cana',
        titleMl: 'കാനായിലെ വിവാഹവിരുന്ന് (പ്രകാശത്തിന്റെ രണ്ടാം രഹസ്യം)',
        meditationEn:
          'Second Mystery of Light: At the Wedding Feast of Cana, through the intercession of His Mother Mary, Jesus changes water into wine and reveals His glory.',
        meditationMl:
          'പ്രകാശത്തിന്റെ രണ്ടാം രഹസ്യം: കാനായിലെ കല്യാണവിരുന്നിൽ പരിശുദ്ധ അമ്മയുടെ മദ്ധ്യസ്ഥതയാൽ ഈശോ വെള്ളത്തെ വീഞ്ഞാക്കി തന്റെ ആദ്യത്തെ അത്ഭുതം പ്രവർത്തിച്ചതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Trust in Mary’s Intercession ("Do whatever He tells you")',
        fruitMl: 'ദൈവത്തിലുള്ള വിശ്വാസവും മാതാവിനോടുള്ള ആശ്രയവും',
        ref: 'John 2:1-11',
      },
      {
        num: 3,
        titleEn: 'Proclamation of the Kingdom of God',
        titleMl: 'ദൈവരാജ്യ പ്രഘോഷണം (പ്രകാശത്തിന്റെ മൂന്നാം രഹസ്യം)',
        meditationEn:
          'Third Mystery of Light: Jesus proclaims the Kingdom of God, calls everyone to repentance and conversion, and forgives the sins of all who come to Him with faith.',
        meditationMl:
          'പ്രകാശത്തിന്റെ മൂന്നാം രഹസ്യം: ഈശോമിശിഹാ ദൈവരാജ്യത്തിന്റെ സുവിശേഷം പ്രസംഗിക്കുകയും പാപമോചനവും മാനസാന്തരവും നൽകുകയും ചെയ്തതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Repentance & Trust in God’s Mercy',
        fruitMl: 'മാനസാന്തരവും പാപമോചനത്തിലുള്ള പ്രത്യാശയും',
        ref: 'Mark 1:14-15',
      },
      {
        num: 4,
        titleEn: 'The Transfiguration',
        titleMl: 'രൂപാന്തരീകരണം (പ്രകാശത്തിന്റെ നാലാം രഹസ്യം)',
        meditationEn:
          'Fourth Mystery of Light: On Mount Tabor, Jesus is transfigured before Peter, James, and John; His face shines like the sun as Moses and Elijah appear beside Him.',
        meditationMl:
          'പ്രകാശത്തിന്റെ നാലാം രഹസ്യം: താബോർ മലയിൽ വെച്ച് പത്രോസ്, യാക്കോബ്, യോഹന്നാൻ എന്നിവരുടെ മുമ്പാകെ ഈശോയുടെ തിരുമുഖം സൂര്യനെപ്പോലെ പ്രകാശിച്ച രൂപാന്തരീകരണത്തെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Desire for Holiness',
        fruitMl: 'ആത്മീയ വിശുദ്ധിയും പ്രാർത്ഥനാചൈതന്യവും',
        ref: 'Luke 9:28-36',
      },
      {
        num: 5,
        titleEn: 'Institution of the Holy Eucharist',
        titleMl: 'വിശുദ്ധ കുർബാനയുടെ സ്ഥാപനം (പ്രകാശത്തിന്റെ അഞ്ചാം രഹസ്യം)',
        meditationEn:
          'Fifth Mystery of Light: At the Last Supper, Jesus takes bread and wine, blesses them, and gives His own Body and Blood as eternal food for our salvation.',
        meditationMl:
          'പ്രകാശത്തിന്റെ അഞ്ചാം രഹസ്യം: അന്ത്യഅത്താഴ വേളയിൽ ഈശോ അപ്പവും വീഞ്ഞും തന്റെ തിരുശരീരവും തിരുരക്തവുമാക്കി ശിഷ്യന്മാർക്കു നൽകിക്കൊണ്ട് വിശുദ്ധ കുർബാന സ്ഥാപിച്ചതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Deep Love for the Holy Eucharist',
        fruitMl: 'വിശുദ്ധ കുർബാനയോടുള്ള സ്നേഹവും ആദരവും',
        ref: 'Luke 22:14-20',
      },
    ],
  },
  {
    id: 'sorrowful',
    nameEn: 'Sorrowful Mysteries',
    nameMl: 'ദുഃഖത്തിന്റെ രഹസ്യങ്ങൾ',
    daysEn: 'Tuesday & Friday',
    daysMl: 'ചൊവ്വ, വെള്ളി',
    decades: [
      {
        num: 1,
        titleEn: 'The Agony in the Garden',
        titleMl: 'ഗത്സെമനിയിലെ രക്തവിയർപ്പ് (ഒന്നാം രഹസ്യം)',
        meditationEn:
          'First Sorrowful Mystery: In the Garden of Gethsemane, Jesus prays in deep sorrow and sweats blood, yet surrenders completely: "Not my will, but yours be done."',
        meditationMl:
          'ദുഃഖത്തിന്റെ ഒന്നാം രഹസ്യം: നമ്മുടെ കർത്താവീശോമിശിഹാ ഗത്സെമനി തോട്ടത്തിൽ പ്രാർത്ഥിച്ചുകൊണ്ട് രക്തം വിയർത്തതിനെയും പിതാവിന്റെ തിരുമനസ്സിനു പൂർണ്ണമായി സമർപ്പിച്ചതിനെയും നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Sorrow for Sin & Surrender to God’s Will',
        fruitMl: 'പാപബോധവും ദൈവഹിതത്തോടുള്ള അനുസരണവും',
        ref: 'Matthew 26:36-46',
      },
      {
        num: 2,
        titleEn: 'The Scourging at the Pillar',
        titleMl: 'ചമ്മട്ടി കൊണ്ടുള്ള അടി (രണ്ടാം രഹസ്യം)',
        meditationEn:
          'Second Sorrowful Mystery: Bound to a stone pillar by Pilate’s soldiers, Jesus endures cruel scourging silently for the healing of our sins.',
        meditationMl:
          'ദുഃഖത്തിന്റെ രണ്ടാം രഹസ്യം: പീലാത്തോസിന്റെ പടയാളികൾ നമ്മുടെ കർത്താവീശോമിശിഹായെ തൂണിൽ കെട്ടി ക്രൂരമായി ചമ്മട്ടി കൊണ്ട് അടിച്ചതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Purity & Mortification',
        fruitMl: 'ആത്മസംയമനവും വിശുദ്ധിയും',
        ref: 'Matthew 27:26',
      },
      {
        num: 3,
        titleEn: 'The Crowning with Thorns',
        titleMl: 'മുൾമുടി ധരിപ്പിക്കൽ (മൂന്നാം രഹസ്യം)',
        meditationEn:
          'Third Sorrowful Mystery: Soldiers weave a crown of sharp thorns, press it upon Jesus’ sacred head, and mock Him as King of the Jews.',
        meditationMl:
          'ദുഃഖത്തിന്റെ മൂന്നാം രഹസ്യം: പടയാളികൾ മുൾക്കീരീടം മെടഞ്ഞ് ഈശോയുടെ തിരുശിരസ്സിൽ അണിയിക്കുകയും പരിഹസിക്കുകയും ചെയ്തതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Moral Courage',
        fruitMl: 'അഹങ്കാരത്തിൽ നിന്നുള്ള മോചനവും ധൈര്യവും',
        ref: 'Matthew 27:27-31',
      },
      {
        num: 4,
        titleEn: 'The Carrying of the Cross',
        titleMl: 'കുരിശുവഹിക്കൽ (നാലാം രഹസ്യം)',
        meditationEn:
          'Fourth Sorrowful Mystery: Exhausted and wounded, Jesus carries the heavy wooden Cross up the steep road to Calvary, helped by Simon and consoled by His Mother.',
        meditationMl:
          'ദുഃഖത്തിന്റെ നാലാം രഹസ്യം: നമ്മുടെ കർത്താവീശോമിശിഹാ ഭാരമേറിയ കുരിശും ചുമന്നുകൊണ്ട് കാൽവരി മലയിലേക്കു നടന്നുപോയതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Patience in Trials',
        fruitMl: 'സഹനങ്ങളിലുള്ള ക്ഷമ',
        ref: 'Luke 23:26-32',
      },
      {
        num: 5,
        titleEn: 'The Crucifixion and Death',
        titleMl: 'കുരിശുമരണം (അഞ്ചാം രഹസ്യം)',
        meditationEn:
          'Fifth Sorrowful Mystery: Nailed to the Cross for three hours, Jesus forgives His executioners, gives Mary as our Mother, and surrenders His spirit for our salvation.',
        meditationMl:
          'ദുഃഖത്തിന്റെ അഞ്ചാം രഹസ്യം: മൂന്നു മണിക്കൂർ കുരിശിൽ കിടന്ന് വേദന സഹിച്ച്, ശത്രുക്കൾക്കു മാപ്പുനൽകി, മാതാവിനെ നമുക്കമ്മയായി തന്നശേഷം ഈശോ ജീവൻ വെടിഞ്ഞതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Perseverance & Love of Jesus',
        fruitMl: 'ക്ഷമിക്കാനുള്ള മനസ്സും ആത്മരക്ഷയും',
        ref: 'John 19:17-30',
      },
    ],
  },
  {
    id: 'glorious',
    nameEn: 'Glorious Mysteries',
    nameMl: 'മഹിമയുടെ രഹസ്യങ്ങൾ',
    daysEn: 'Wednesday & Sunday',
    daysMl: 'ബുധൻ, ഞായർ',
    decades: [
      {
        num: 1,
        titleEn: 'The Resurrection',
        titleMl: 'ഈശോയുടെ ഉയിർപ്പ് (ഒന്നാം രഹസ്യം)',
        meditationEn:
          'First Glorious Mystery: On the third day, Jesus Christ rises gloriously from the tomb, conquering sin and death forever.',
        meditationMl:
          'മഹിമയുടെ ഒന്നാം രഹസ്യം: മരണത്തെ ജയിച്ച് മൂന്നാം ദിവസം നമ്മുടെ കർത്താവീശോമിശിഹാ മഹത്വത്തോടെ ഉയിർത്തെഴുന്നേറ്റതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Faith & Easter Joy',
        fruitMl: 'ദൃഢമായ വിശ്വാസവും പ്രത്യാശയും',
        ref: 'Matthew 28:1-10',
      },
      {
        num: 2,
        titleEn: 'The Ascension',
        titleMl: 'സ്വർഗ്ഗാരോഹണം (രണ്ടാം രഹസ്യം)',
        meditationEn:
          'Second Glorious Mystery: Forty days after His Resurrection, Jesus blesses His Apostles on the Mount of Olives and ascends into heaven to sit at the right hand of the Father.',
        meditationMl:
          'മഹിമയുടെ രണ്ടാം രഹസ്യം: ഉയിർപ്പിനുശേഷം നാൽപ്പതാം ദിവസം ഈശോ ശിഷ്യന്മാരെ ആശീർവദിച്ചുകൊണ്ട് സ്വർഗ്ഗത്തിലേക്ക് ആരോഹണം ചെയ്തതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Hope & Desire for Heaven',
        fruitMl: 'സ്വർഗ്ഗീയ പ്രത്യാശ',
        ref: 'Acts 1:6-11',
      },
      {
        num: 3,
        titleEn: 'Descent of the Holy Spirit',
        titleMl: 'പരിശുദ്ധാത്മാവിന്റെ ആഗമനം (മൂന്നാം രഹസ്യം)',
        meditationEn:
          'Third Glorious Mystery: On Pentecost, the Holy Spirit descends as tongues of fire upon Mary and the Apostles in the Upper Room, filling them with boldness.',
        meditationMl:
          'മഹിമയുടെ മൂന്നാം രഹസ്യം: പെന്തക്കുസ്താ തിരുനാളിൽ സെഹിയോൻ ശാലയിൽ പ്രാർത്ഥിച്ചുകൊണ്ടിരുന്ന മാതാവിന്റെയും ശ്ലീഹന്മാരുടെയും മേൽ പരിശുദ്ധാത്മാവ് ഇറങ്ങിവന്നതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Wisdom & Gifts of the Holy Spirit',
        fruitMl: 'പരിശുദ്ധാത്മാവിന്റെ ജ്ഞാനവും ദാനങ്ങളും',
        ref: 'Acts 2:1-13',
      },
      {
        num: 4,
        titleEn: 'The Assumption of Mary',
        titleMl: 'മാതാവിന്റെ സ്വർഗ്ഗാരോപണം (നാലാം രഹസ്യം)',
        meditationEn:
          'Fourth Glorious Mystery: At the end of her earthly life, the Blessed Virgin Mary is taken up body and soul into heavenly glory.',
        meditationMl:
          'മഹിമയുടെ നാലാം രഹസ്യം: പരിശുദ്ധ കന്യകാമറിയം തന്റെ ഐഹിക ജീവിതാവസാനത്തിൽ ആത്മശരീരങ്ങളോടെ സ്വർഗ്ഗത്തിലേക്ക് എടുക്കപ്പെട്ടതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Grace of a Happy Death',
        fruitMl: 'നല്ല മരണത്തിനുള്ള കൃപ',
        ref: 'Revelation 12:1',
      },
      {
        num: 5,
        titleEn: 'The Coronation of Mary',
        titleMl: 'സ്വർഗ്ഗരാജ്ഞിയായി മുടിധാരണം (അഞ്ചാം രഹസ്യം)',
        meditationEn:
          'Fifth Glorious Mystery: The Blessed Virgin Mary is crowned Queen of Heaven and Earth by the Most Holy Trinity, interceding continually for all her children.',
        meditationMl:
          'മഹിമയുടെ അഞ്ചാം രഹസ്യം: പരിശുദ്ധ ത്രിത്വത്താൽ പരിശുദ്ധ കന്യകാമറിയം സ്വർഗ്ഗത്തിന്റെയും ഭൂമിയുടെയും രാജ്ഞിയായി മുടിധരിക്കപ്പെട്ടതിനെ നമുക്ക് ധ്യാനിക്കാം.',
        fruitEn: 'Perseverance & Devotion to Mary',
        fruitMl: 'മാതാവിനോടുള്ള നിരന്തര ഭക്തി',
        ref: 'Revelation 12:1-6',
      },
    ],
  },
];

export function getTodaysMystery(): RosaryMystery {
  const day = new Date().getDay(); // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
  if (day === 1 || day === 6) return ROSARY_MYSTERIES[0]; // Joyful
  if (day === 4) return ROSARY_MYSTERIES[1]; // Luminous (Mysteries of Light)
  if (day === 2 || day === 5) return ROSARY_MYSTERIES[2]; // Sorrowful
  return ROSARY_MYSTERIES[3]; // Glorious (Sun, Wed)
}

export interface PrayerItem {
  id: string;
  titleEn: string;
  titleMl: string;
  textEn: string;
  textMl: string;
}

export const ROSARY_CREED: PrayerItem = {
  id: 'creed',
  titleEn: "Apostles' Creed",
  titleMl: 'വിശ്വാസപ്രമാണം',
  textEn:
    'I believe in God, the Father Almighty, Creator of heaven and earth, and in Jesus Christ, His only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; He descended into hell; on the third day He rose again from the dead; He ascended into heaven, and is seated at the right hand of God the Father Almighty; from there He will come to judge the living and the dead. I believe in the Holy Spirit, the holy Catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.',
  textMl:
    'സർവ്വശക്തനായ പിതാവും ആകാശത്തിന്റെയും ഭൂമിയുടെയും സ്രഷ്ടാവുമായ ദൈവത്തിൽ ഞാൻ വിശ്വസിക്കുന്നു. അവിടുത്തെ ഏകപുത്രനും ഞങ്ങളുടെ കർത്താവുമായ ഈശോമിശിഹായിലും ഞാൻ വിശ്വസിക്കുന്നു. ഈ പുത്രൻ പരിശുദ്ധാത്മാവാൽ ഗർഭസ്ഥനായി കന്യകാമറിയത്തിൽ നിന്നു പിറന്നു. പന്തിയോസ് പീലാത്തോസിന്റെ കാലത്ത് പീഡകൾ സഹിച്ച്, കുരിശിൽ തറയ്ക്കപ്പെട്ട്, മരിച്ച്, അടക്കപ്പെട്ടു; പാതാളങ്ങളിലേക്കിറങ്ങി, മരിച്ചവരുടെ ഇടയിൽനിന്നു മൂന്നാം നാൾ ഉയിർത്തു; സ്വർഗ്ഗത്തിലേക്കെഴുന്നള്ളി സർവ്വശക്തനായ പിതാവായ ദൈവത്തിന്റെ വലതുഭാഗത്തിരിക്കുന്നു; അവിടെനിന്ന് ജീവിക്കുന്നവരെയും മരിച്ചവരെയും വിധിക്കുവാൻ വരുമെന്നും ഞാൻ വിശ്വസിക്കുന്നു. പരിശുദ്ധാത്മാവിലും ഞാൻ വിശ്വസിക്കുന്നു. വിശുദ്ധ കത്തോലിക്കാ സഭയിലും, പുണ്യവാന്മാരുടെ ഐക്യത്തിലും, പാപങ്ങളുടെ മോചനത്തിലും, ശരീരത്തിന്റെ ഉയിർപ്പിലും, നിത്യമായ ജീവിതത്തിലും ഞാൻ വിശ്വസിക്കുന്നു. ആമ്മേൻ.',
};

export const FATIMA_PRAYER: PrayerItem = {
  id: 'fatima',
  titleEn: 'Fatima Prayer (Oh My Jesus)',
  titleMl: 'ഫാത്തിമാ പ്രാർത്ഥന',
  textEn:
    'O my Jesus, forgive us our sins, save us from the fires of hell, and lead all souls to heaven, especially those in most need of Thy mercy. Amen.',
  textMl:
    'ഓ എന്റെ ഈശോയേ, ഞങ്ങളുടെ പാപങ്ങൾ ക്ഷമിക്കണമേ. നരകാഗ്നിയിൽ നിന്നു ഞങ്ങളെ രക്ഷിക്കണമേ. എല്ലാ ആത്മാക്കളെയും, പ്രത്യേകിച്ച് അങ്ങയുടെ സഹായം ഏറ്റവും ആവശ്യമുള്ളവരെയും സ്വർഗ്ഗത്തിലേക്ക് ആനയിക്കണമേ. ആമ്മേൻ.',
};

export const ROSARY_CONCLUDING: PrayerItem = {
  id: 'rosary-closing',
  titleEn: 'Concluding Rosary Prayer',
  titleMl: 'സമാപന പ്രാർത്ഥന',
  textEn:
    'Let us pray. O God, whose only begotten Son, by His life, death, and resurrection, has purchased for us the rewards of eternal life, grant, we beseech Thee, that meditating upon these mysteries of the most holy Rosary of the Blessed Virgin Mary, we may imitate what they contain and obtain what they promise, through the same Christ our Lord. Amen.',
  textMl:
    'പ്രാർത്ഥിക്കാം: സർവ്വേശ്വരാ, അങ്ങയുടെ ഏകജാതൻ തന്റെ ജീവിതത്താലും മരണത്താലും ഉത്ഥാനത്താലും ഞങ്ങൾക്കു നിത്യജീവന്റെ സമ്മാനം നേടിത്തന്നുവല്ലോ. പരിശുദ്ധ കന്യകാമറിയത്തിന്റെ അതിവിശുദ്ധ ജപമാലയിലെ ഈ രഹസ്യങ്ങളെ ധ്യാനിക്കുന്ന ഞങ്ങൾ, അവയിലടങ്ങിയിരിക്കുന്ന പുണ്യങ്ങൾ അനുകരിക്കുവാനും വാഗ്ദാനം ചെയ്യപ്പെട്ടിരിക്കുന്ന അനുഗ്രഹങ്ങൾ പ്രാപിക്കുവാനും അങ്ങ് കൃപചെയ്യണമേ. ഞങ്ങളുടെ കർത്താവായ ഈശോമിശിഹാവഴി അങ്ങയോടു ഞങ്ങൾ പ്രാർത്ഥിക്കുന്നു. ആമ്മേൻ.',
};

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
  ROSARY_CREED,
  FATIMA_PRAYER,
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
  ROSARY_CONCLUDING,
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
