// Daily Catholic Mass Readings API (Roman / Latin Rite + Syro-Malabar Rite)
// Resolves today's liturgical season & readings mapped directly to POC Bible 73-book IDs.

const BOOK_ALIASES = [
  ['1 corinthians', 53], ['1cor', 53], ['1 cor', 53],
  ['2 corinthians', 54], ['2cor', 54], ['2 cor', 54],
  ['1 thessalonians', 59], ['1thess', 59], ['1 thes', 59],
  ['2 thessalonians', 60], ['2thess', 60], ['2 thes', 60],
  ['1 timothy', 61], ['1tim', 61], ['1 tim', 61],
  ['2 timothy', 62], ['2tim', 62], ['2 tim', 62],
  ['1 peter', 67], ['1pet', 67], ['1 pet', 67],
  ['2 peter', 68], ['2pet', 68], ['2 pet', 68],
  ['1 john', 69], ['1jn', 69], ['1 jn', 69],
  ['2 john', 70], ['2jn', 70], ['2 jn', 70],
  ['3 john', 71], ['3jn', 71], ['3 jn', 71],
  ['1 samuel', 9], ['1sam', 9], ['1 sam', 9],
  ['2 samuel', 10], ['2sam', 10], ['2 sam', 10],
  ['1 kings', 11], ['1kgs', 11], ['1 kgs', 11],
  ['2 kings', 12], ['2kgs', 12], ['2 kgs', 12],
  ['1 chronicles', 13], ['1chr', 13], ['1 chr', 13],
  ['2 chronicles', 14], ['2chr', 14], ['2 chr', 14],
  ['1 maccabees', 20], ['1macc', 20], ['1 mac', 20],
  ['2 maccabees', 21], ['2macc', 21], ['2 mac', 21],
  ['song of songs', 26], ['song of solomon', 26], ['canticles', 26],
  ['genesis', 1], ['gen', 1],
  ['exodus', 2], ['exod', 2], ['ex', 2],
  ['leviticus', 3], ['lev', 3],
  ['numbers', 4], ['num', 4],
  ['deuteronomy', 5], ['deut', 5], ['dt', 5],
  ['joshua', 6], ['josh', 6],
  ['judges', 7], ['judg', 7],
  ['ruth', 8],
  ['ezra', 15],
  ['nehemiah', 16], ['neh', 16],
  ['tobit', 17], ['tob', 17],
  ['judith', 18], ['jdt', 18],
  ['esther', 19], ['est', 19],
  ['job', 22],
  ['psalms', 23], ['psalm', 23], ['ps', 23],
  ['proverbs', 24], ['prov', 24],
  ['ecclesiastes', 25], ['eccl', 25], ['qoheleth', 25],
  ['wisdom', 27], ['wis', 27],
  ['sirach', 28], ['ecclesiasticus', 28], ['sir', 28],
  ['isaiah', 29], ['isa', 29], ['is', 29],
  ['jeremiah', 30], ['jer', 30],
  ['lamentations', 31], ['lam', 31],
  ['baruch', 32], ['bar', 32],
  ['ezekiel', 33], ['ezek', 33],
  ['daniel', 34], ['dan', 34],
  ['hosea', 35], ['hos', 35],
  ['joel', 36],
  ['amos', 37],
  ['obadiah', 38], ['obad', 38],
  ['jonah', 39], ['jon', 39],
  ['micah', 40], ['mic', 40],
  ['nahum', 41], ['nah', 41],
  ['habakkuk', 42], ['hab', 42],
  ['zephaniah', 43], ['zeph', 43],
  ['haggai', 44], ['hag', 44],
  ['zechariah', 45], ['zech', 45],
  ['malachi', 46], ['mal', 46],
  ['matthew', 47], ['matt', 47], ['mt', 47],
  ['mark', 48], ['mk', 48],
  ['luke', 49], ['lk', 49],
  ['john', 50], ['jn', 50],
  ['acts of the apostles', 51], ['acts', 51],
  ['romans', 52], ['rom', 52],
  ['galatians', 55], ['gal', 55],
  ['ephesians', 56], ['eph', 56],
  ['philippians', 57], ['phil', 57],
  ['colossians', 58], ['col', 58],
  ['titus', 63], ['tit', 63],
  ['philemon', 64], ['phlm', 64],
  ['hebrews', 65], ['heb', 65],
  ['james', 66], ['jas', 66],
  ['jude', 72],
  ['revelation', 73], ['apocalypse', 73], ['rev', 73],
];

function computeEasterUtc(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

function getRomanSeasonInfo(date) {
  const year = date.getUTCFullYear();
  const easter = computeEasterUtc(year);
  const ashWed = new Date(easter.getTime() - 46 * 86400000);
  const pentecost = new Date(easter.getTime() + 49 * 86400000);

  // First Sunday of Advent = Sunday nearest Nov 30
  const nov30 = new Date(Date.UTC(year, 10, 30));
  const dow = nov30.getUTCDay();
  const diff = dow <= 3 ? -dow : 7 - dow;
  const adventStart = new Date(nov30.getTime() + diff * 86400000);
  const dec25 = new Date(Date.UTC(year, 11, 25));

  if (date >= dec25 || (date.getUTCMonth() === 0 && date.getUTCDate() <= 12)) {
    return { season: 'Christmas Season', seasonMl: 'ക്രിസ്മസ് കാലം', key: 'christmas' };
  }
  if (date >= adventStart && date < dec25) {
    return { season: 'Season of Advent', seasonMl: 'ആഗമനകാലം', key: 'advent' };
  }
  if (date >= ashWed && date < easter) {
    return { season: 'Season of Lent', seasonMl: 'വലിയ നോമ്പുകാലം', key: 'lent' };
  }
  if (date >= easter && date <= pentecost) {
    return { season: 'Easter Season', seasonMl: 'ഉയിർപ്പുകാലം', key: 'easter' };
  }
  return { season: 'Ordinary Time', seasonMl: 'സാധാരണ കാലം', key: 'ordinary' };
}

function getSyroMalabarSeasonInfo(date) {
  const year = date.getUTCFullYear();
  const easter = computeEasterUtc(year);
  const greatLent = new Date(easter.getTime() - 48 * 86400000);
  const pentecost = new Date(easter.getTime() + 49 * 86400000);
  const kaitha = new Date(pentecost.getTime() + 49 * 86400000);
  const eliah = new Date(kaitha.getTime() + 49 * 86400000);

  const nov30 = new Date(Date.UTC(year, 10, 30));
  const dow = nov30.getUTCDay();
  const diff = dow <= 3 ? -dow : 7 - dow;
  const subara = new Date(nov30.getTime() + diff * 86400000);
  const dedication = new Date(subara.getTime() - 28 * 86400000);
  const dec25 = new Date(Date.UTC(year, 11, 25));
  const jan6 = new Date(Date.UTC(year, 0, 6));

  if (date >= subara && date < dec25) {
    return { season: 'Annunciation (Subara)', seasonMl: 'മംഗളവാർത്താക്കാലം (സുബാറ)', key: 'subara' };
  }
  if (date >= dec25 || date < jan6) {
    return { season: 'Nativity (Yalda)', seasonMl: 'തിരുപ്പിറവിക്കാലം (യൽദാ)', key: 'subara' };
  }
  if (date >= jan6 && date < greatLent) {
    return { season: 'Epiphany (Denha)', seasonMl: 'ദനഹാക്കാലം', key: 'denha' };
  }
  if (date >= greatLent && date < easter) {
    return { season: 'Great Fast (Sawma Ramba)', seasonMl: 'വലിയ നോമ്പ്', key: 'lent' };
  }
  if (date >= easter && date < pentecost) {
    return { season: 'Resurrection (Qyamta)', seasonMl: 'ഉയിർപ്പുകാലം (ക്യാംത)', key: 'easter' };
  }
  if (date >= pentecost && date < kaitha) {
    return { season: 'Apostles (Slihe)', seasonMl: 'ശ്ലീഹാക്കാലം', key: 'apostles' };
  }
  if (date >= kaitha && date < eliah) {
    return { season: 'Summer (Kaitha)', seasonMl: 'കൈത്താക്കാലം', key: 'kaitha' };
  }
  if (date >= eliah && date < dedication) {
    return { season: 'Eliah & Cross (Sliva)', seasonMl: 'ഏലിയാ-സ്ലീവാ-മൂശെ കാലം', key: 'sliva' };
  }
  return { season: 'Dedication of the Church', seasonMl: 'പള്ളിക്കൂദാശക്കാലം', key: 'dedication' };
}

function parseCitation(refText) {
  const clean = String(refText || '').trim();
  const lower = clean.toLowerCase();
  for (const [alias, bookId] of BOOK_ALIASES) {
    if (lower.startsWith(alias + ' ') || lower === alias) {
      const rest = clean.slice(alias.length).trim();
      const match = rest.match(/(\d+)(?::(\d+))?/);
      const chapter = match ? Number(match[1]) : 1;
      const verse = match && match[2] ? Number(match[2]) : 1;
      return { bookId, chapter, verse, citation: clean };
    }
  }
  return null;
}

const SYRO_MALABAR_POOL = {
  subara: [
    [
      { role: 'Old Testament', roleMl: 'പഴയ നിയമം', bookId: 29, chapter: 9, verse: 2, citation: 'Isaiah 9:2-7' },
      { role: 'Epistle', roleMl: 'ലേഖനം', bookId: 56, chapter: 1, verse: 3, citation: 'Ephesians 1:3-14' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 49, chapter: 1, verse: 26, citation: 'Luke 1:26-38' },
    ],
    [
      { role: 'Old Testament', roleMl: 'പഴയ നിയമം', bookId: 29, chapter: 7, verse: 10, citation: 'Isaiah 7:10-16' },
      { role: 'Epistle', roleMl: 'ലേഖനം', bookId: 55, chapter: 4, verse: 1, citation: 'Galatians 4:1-7' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 47, chapter: 1, verse: 18, citation: 'Matthew 1:18-25' },
    ],
    [
      { role: 'Old Testament', roleMl: 'പഴയ നിയമം', bookId: 29, chapter: 40, verse: 1, citation: 'Isaiah 40:1-11' },
      { role: 'Epistle', roleMl: 'ലേഖനം', bookId: 57, chapter: 4, verse: 4, citation: 'Philippians 4:4-9' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 49, chapter: 1, verse: 39, citation: 'Luke 1:39-56' },
    ],
  ],
  denha: [
    [
      { role: 'Old Testament', roleMl: 'പഴയ നിയമം', bookId: 29, chapter: 42, verse: 1, citation: 'Isaiah 42:1-9' },
      { role: 'Epistle', roleMl: 'ലേഖനം', bookId: 63, chapter: 2, verse: 11, citation: 'Titus 2:11-15' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 47, chapter: 3, verse: 13, citation: 'Matthew 3:13-17' },
    ],
    [
      { role: 'Old Testament', roleMl: 'പഴയ നിയമം', bookId: 29, chapter: 49, verse: 1, citation: 'Isaiah 49:1-7' },
      { role: 'Epistle', roleMl: 'ലേഖനം', bookId: 52, chapter: 8, verse: 14, citation: 'Romans 8:14-21' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 50, chapter: 1, verse: 29, citation: 'John 1:29-34' },
    ],
  ],
  lent: [
    [
      { role: 'Old Testament', roleMl: 'പഴയ നിയമം', bookId: 36, chapter: 2, verse: 12, citation: 'Joel 2:12-18' },
      { role: 'Epistle', roleMl: 'ലേഖനം', bookId: 54, chapter: 5, verse: 20, citation: '2 Corinthians 5:20-6:10' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 47, chapter: 6, verse: 1, citation: 'Matthew 6:1-18' },
    ],
    [
      { role: 'Old Testament', roleMl: 'പഴയ നിയമം', bookId: 29, chapter: 58, verse: 1, citation: 'Isaiah 58:1-12' },
      { role: 'Epistle', roleMl: 'ലേഖനം', bookId: 56, chapter: 4, verse: 17, citation: 'Ephesians 4:17-32' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 49, chapter: 15, verse: 11, citation: 'Luke 15:11-32' },
    ],
  ],
  easter: [
    [
      { role: 'Acts', roleMl: 'അപ്പ. പ്രവർത്തനങ്ങൾ', bookId: 51, chapter: 2, verse: 22, citation: 'Acts 2:22-36' },
      { role: 'Epistle', roleMl: 'ലേഖനം', bookId: 53, chapter: 15, verse: 1, citation: '1 Corinthians 15:1-20' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 50, chapter: 20, verse: 1, citation: 'John 20:1-18' },
    ],
    [
      { role: 'Acts', roleMl: 'അപ്പ. പ്രവർത്തനങ്ങൾ', bookId: 51, chapter: 3, verse: 12, citation: 'Acts 3:12-20' },
      { role: 'Epistle', roleMl: 'ലേഖനം', bookId: 58, chapter: 3, verse: 1, citation: 'Colossians 3:1-11' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 50, chapter: 20, verse: 19, citation: 'John 20:19-31' },
    ],
  ],
  apostles: [
    [
      { role: 'Acts', roleMl: 'അപ്പ. പ്രവർത്തനങ്ങൾ', bookId: 51, chapter: 2, verse: 1, citation: 'Acts 2:1-13' },
      { role: 'Epistle', roleMl: 'ലേഖനം', bookId: 53, chapter: 12, verse: 1, citation: '1 Corinthians 12:1-13' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 50, chapter: 14, verse: 15, citation: 'John 14:15-27' },
    ],
  ],
  kaitha: [
    [
      { role: 'Old Testament', roleMl: 'പഴയ നിയമം', bookId: 5, chapter: 6, verse: 4, citation: 'Deuteronomy 6:4-13' },
      { role: 'Epistle', roleMl: 'ലേഖനം', bookId: 52, chapter: 12, verse: 1, citation: 'Romans 12:1-13' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 47, chapter: 5, verse: 1, citation: 'Matthew 5:1-16' },
    ],
  ],
  sliva: [
    [
      { role: 'Old Testament', roleMl: 'പഴയ നിയമം', bookId: 29, chapter: 2, verse: 1, citation: 'Isaiah 2:1-5' },
      { role: 'Epistle', roleMl: 'ലേഖനം', bookId: 57, chapter: 2, verse: 5, citation: 'Philippians 2:5-11' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 47, chapter: 24, verse: 27, citation: 'Matthew 24:27-35' },
    ],
  ],
  dedication: [
    [
      { role: 'Old Testament', roleMl: 'പഴയ നിയമം', bookId: 11, chapter: 8, verse: 22, citation: '1 Kings 8:22-30' },
      { role: 'Epistle', roleMl: 'ലേഖനം', bookId: 65, chapter: 9, verse: 1, citation: 'Hebrews 9:1-15' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 47, chapter: 16, verse: 13, citation: 'Matthew 16:13-19' },
    ],
  ],
};

const ROMAN_FALLBACK_POOL = {
  advent: [
    [
      { role: 'First Reading', roleMl: 'ഒന്നാം വായന', bookId: 29, chapter: 35, verse: 1, citation: 'Isaiah 35:1-10' },
      { role: 'Psalm', roleMl: 'സങ്കീർത്തനം', bookId: 23, chapter: 85, verse: 8, citation: 'Psalm 85:8-14' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 49, chapter: 5, verse: 17, citation: 'Luke 5:17-26' },
    ],
    [
      { role: 'First Reading', roleMl: 'ഒന്നാം വായന', bookId: 29, chapter: 40, verse: 1, citation: 'Isaiah 40:1-11' },
      { role: 'Psalm', roleMl: 'സങ്കീർത്തനം', bookId: 23, chapter: 96, verse: 1, citation: 'Psalm 96:1-13' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 47, chapter: 18, verse: 12, citation: 'Matthew 18:12-14' },
    ],
  ],
  christmas: [
    [
      { role: 'First Reading', roleMl: 'ഒന്നാം വായന', bookId: 29, chapter: 52, verse: 7, citation: 'Isaiah 52:7-10' },
      { role: 'Psalm', roleMl: 'സങ്കീർത്തനം', bookId: 23, chapter: 98, verse: 1, citation: 'Psalm 98:1-6' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 50, chapter: 1, verse: 1, citation: 'John 1:1-14' },
    ],
  ],
  lent: [
    [
      { role: 'First Reading', roleMl: 'ഒന്നാം വായന', bookId: 29, chapter: 55, verse: 6, citation: 'Isaiah 55:6-11' },
      { role: 'Psalm', roleMl: 'സങ്കീർത്തനം', bookId: 23, chapter: 51, verse: 3, citation: 'Psalm 51:3-12' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 47, chapter: 6, verse: 7, citation: 'Matthew 6:7-15' },
    ],
  ],
  easter: [
    [
      { role: 'First Reading', roleMl: 'ഒന്നാം വായന', bookId: 51, chapter: 4, verse: 1, citation: 'Acts 4:1-12' },
      { role: 'Psalm', roleMl: 'സങ്കീർത്തനം', bookId: 23, chapter: 118, verse: 1, citation: 'Psalm 118:1-24' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 50, chapter: 21, verse: 1, citation: 'John 21:1-14' },
    ],
  ],
  ordinary: [
    [
      { role: 'First Reading', roleMl: 'ഒന്നാം വായന', bookId: 28, chapter: 2, verse: 1, citation: 'Sirach 2:1-11' },
      { role: 'Psalm', roleMl: 'സങ്കീർത്തനം', bookId: 23, chapter: 23, verse: 1, citation: 'Psalm 23:1-6' },
      { role: 'Gospel', roleMl: 'സുവിശേഷം', bookId: 48, chapter: 9, verse: 30, citation: 'Mark 9:30-37' },
    ],
  ],
};

async function fetchLiveRomanReadings(yyyyMmDd) {
  const [y, m, d] = yyyyMmDd.split('-');
  const yy = y.slice(-2);
  const mmddyy = `${m}${d}${yy}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const resp = await fetch(`https://bible.usccb.org/bible/readings/${mmddyy}.cfm`, {
      signal: controller.signal,
      headers: { 'User-Agent': 'POC-Bible-PWA/1.0' },
    });
    if (!resp.ok) return null;
    const html = await resp.text();
    const titleMatch = html.match(/<h2[^>]*class="[^"]*mb-0[^"]*"[^>]*>([\s\S]*?)<\/h2>/i) || html.match(/<title>([^|<]+)/i);
    const feastTitle = titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').trim() : null;

    const blocks = [...html.matchAll(/<h3[^>]*class="name"[^>]*>([\s\S]*?)<\/h3>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/gi)];
    if (blocks.length === 0) return null;

    const readings = [];
    for (const b of blocks) {
      const role = b[1].replace(/<[^>]+>/g, '').trim();
      const citation = b[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      const parsed = parseCitation(citation);
      if (parsed) {
        readings.push({
          role,
          roleMl: role.toLowerCase().includes('psalm')
            ? 'സങ്കീർത്തനം'
            : role.toLowerCase().includes('gospel')
              ? 'സുവിശേഷം'
              : role.toLowerCase().includes('reading 2') || role.toLowerCase().includes('second')
                ? 'രണ്ടാം വായന'
                : 'ഒന്നാം വായന',
          ...parsed,
        });
      }
    }
    return readings.length >= 2 ? { feastTitle, readings } : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export default async function handler(req, res) {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const rite = url.searchParams.get('rite') === 'syromalabar' ? 'syromalabar' : 'roman';
    const dateParam = url.searchParams.get('date');
    const now = dateParam && /^\d{4}-\d{2}-\d{2}$/.test(dateParam)
      ? new Date(`${dateParam}T12:00:00Z`)
      : new Date();
    const dateStr = now.toISOString().slice(0, 10);
    const daySeed = now.getUTCDate() + now.getUTCMonth() * 31;

    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600');

    if (rite === 'syromalabar') {
      const info = getSyroMalabarSeasonInfo(now);
      const pool = SYRO_MALABAR_POOL[info.key] || SYRO_MALABAR_POOL.subara;
      const readings = pool[daySeed % pool.length];
      return res.status(200).json({
        rite: 'syromalabar',
        riteLabel: 'Syro-Malabar Rite',
        riteLabelMl: 'സീറോ-മലബാർ റീത്ത്',
        date: dateStr,
        season: info.season,
        seasonMl: info.seasonMl,
        feast: `${info.season} · Daily Qurbana`,
        source: 'Syro-Malabar East Syriac Lectionary',
        readings,
      });
    }

    const info = getRomanSeasonInfo(now);
    const live = await fetchLiveRomanReadings(dateStr);
    if (live) {
      return res.status(200).json({
        rite: 'roman',
        riteLabel: 'Roman / Latin Rite',
        riteLabelMl: 'ലത്തീൻ റീത്ത്',
        date: dateStr,
        season: info.season,
        seasonMl: info.seasonMl,
        feast: live.feastTitle || info.season,
        source: 'USCCB Roman Lectionary',
        readings: live.readings,
      });
    }

    const pool = ROMAN_FALLBACK_POOL[info.key] || ROMAN_FALLBACK_POOL.ordinary;
    return res.status(200).json({
      rite: 'roman',
      riteLabel: 'Roman / Latin Rite',
      riteLabelMl: 'ലത്തീൻ റീത്ത്',
      date: dateStr,
      season: info.season,
      seasonMl: info.seasonMl,
      feast: info.season,
      source: 'Roman Catholic Lectionary',
      readings: pool[daySeed % pool.length],
    });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
}
