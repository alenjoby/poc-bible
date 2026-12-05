import fs from 'node:fs';
import path from 'node:path';

async function ensureRawFile(filePath, url) {
  if (fs.existsSync(filePath)) return;
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  console.log(`Downloading ${url}...`);
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`Failed to download ${url}: ${resp.status}`);
  const buf = Buffer.from(await resp.arrayBuffer());
  fs.writeFileSync(filePath, buf);
}

await ensureRawFile(
  'scripts/raw/holy_bible.json',
  'https://raw.githubusercontent.com/jjkavalam/holy_bible/main/holy_bible.json'
);
await ensureRawFile(
  'scripts/raw/CPDV.json',
  'https://raw.githubusercontent.com/scrollmapper/bible_databases/master/formats/json/CPDV.json'
);

const mlRaw = JSON.parse(fs.readFileSync('scripts/raw/holy_bible.json', 'utf8'));
const enRaw = JSON.parse(fs.readFileSync('scripts/raw/CPDV.json', 'utf8'));

// Map POC bookId (1..73) -> { enName, cpdvName, testament, slug, enAbbr, mlAbbr }
const BOOK_META = [
  { id: 1, enName: 'Genesis', cpdvName: 'Genesis', testament: 'OT', slug: 'genesis', enAbbr: 'Gen', mlAbbr: 'ഉല്പ' },
  { id: 2, enName: 'Exodus', cpdvName: 'Exodus', testament: 'OT', slug: 'exodus', enAbbr: 'Exod', mlAbbr: 'പുറ' },
  { id: 3, enName: 'Leviticus', cpdvName: 'Leviticus', testament: 'OT', slug: 'leviticus', enAbbr: 'Lev', mlAbbr: 'ലേവ്യ' },
  { id: 4, enName: 'Numbers', cpdvName: 'Numbers', testament: 'OT', slug: 'numbers', enAbbr: 'Num', mlAbbr: 'സംഖ്യ' },
  { id: 5, enName: 'Deuteronomy', cpdvName: 'Deuteronomy', testament: 'OT', slug: 'deuteronomy', enAbbr: 'Deut', mlAbbr: 'നിയ' },
  { id: 6, enName: 'Joshua', cpdvName: 'Joshua', testament: 'OT', slug: 'joshua', enAbbr: 'Josh', mlAbbr: 'ജോഷ്വ' },
  { id: 7, enName: 'Judges', cpdvName: 'Judges', testament: 'OT', slug: 'judges', enAbbr: 'Judg', mlAbbr: 'ന്യായാ' },
  { id: 8, enName: 'Ruth', cpdvName: 'Ruth', testament: 'OT', slug: 'ruth', enAbbr: 'Ruth', mlAbbr: 'റൂത്ത്' },
  { id: 9, enName: '1 Samuel', cpdvName: 'I Samuel', testament: 'OT', slug: '1-samuel', enAbbr: '1 Sam', mlAbbr: '1 സാമു' },
  { id: 10, enName: '2 Samuel', cpdvName: 'II Samuel', testament: 'OT', slug: '2-samuel', enAbbr: '2 Sam', mlAbbr: '2 സാമു' },
  { id: 11, enName: '1 Kings', cpdvName: 'I Kings', testament: 'OT', slug: '1-kings', enAbbr: '1 Kgs', mlAbbr: '1 രാജാ' },
  { id: 12, enName: '2 Kings', cpdvName: 'II Kings', testament: 'OT', slug: '2-kings', enAbbr: '2 Kgs', mlAbbr: '2 രാജാ' },
  { id: 13, enName: '1 Chronicles', cpdvName: 'I Chronicles', testament: 'OT', slug: '1-chronicles', enAbbr: '1 Chr', mlAbbr: '1 ദിന' },
  { id: 14, enName: '2 Chronicles', cpdvName: 'II Chronicles', testament: 'OT', slug: '2-chronicles', enAbbr: '2 Chr', mlAbbr: '2 ദിന' },
  { id: 15, enName: 'Ezra', cpdvName: 'Ezra', testament: 'OT', slug: 'ezra', enAbbr: 'Ezra', mlAbbr: 'എസ്രാ' },
  { id: 16, enName: 'Nehemiah', cpdvName: 'Nehemiah', testament: 'OT', slug: 'nehemiah', enAbbr: 'Neh', mlAbbr: 'നെഹ' },
  { id: 17, enName: 'Tobit', cpdvName: 'Tobit', testament: 'DC', slug: 'tobit', enAbbr: 'Tob', mlAbbr: 'തോബി' },
  { id: 18, enName: 'Judith', cpdvName: 'Judith', testament: 'DC', slug: 'judith', enAbbr: 'Jdt', mlAbbr: 'യൂദി' },
  { id: 19, enName: 'Esther', cpdvName: 'Esther', testament: 'OT', slug: 'esther', enAbbr: 'Esth', mlAbbr: 'എസ്തേ' },
  { id: 20, enName: '1 Maccabees', cpdvName: 'I Maccabees', testament: 'DC', slug: '1-maccabees', enAbbr: '1 Macc', mlAbbr: '1 മക്ക' },
  { id: 21, enName: '2 Maccabees', cpdvName: 'II Maccabees', testament: 'DC', slug: '2-maccabees', enAbbr: '2 Macc', mlAbbr: '2 മക്ക' },
  { id: 22, enName: 'Job', cpdvName: 'Job', testament: 'OT', slug: 'job', enAbbr: 'Job', mlAbbr: 'ജോബ്' },
  { id: 23, enName: 'Psalms', cpdvName: 'Psalms', testament: 'OT', slug: 'psalms', enAbbr: 'Ps', mlAbbr: 'സങ്കീ' },
  { id: 24, enName: 'Proverbs', cpdvName: 'Proverbs', testament: 'OT', slug: 'proverbs', enAbbr: 'Prov', mlAbbr: 'സുഭാ' },
  { id: 25, enName: 'Ecclesiastes', cpdvName: 'Ecclesiastes', testament: 'OT', slug: 'ecclesiastes', enAbbr: 'Eccl', mlAbbr: 'സഭാ' },
  { id: 26, enName: 'Song of Songs', cpdvName: 'Song of Solomon', testament: 'OT', slug: 'song-of-songs', enAbbr: 'Song', mlAbbr: 'ഉത്ത' },
  { id: 27, enName: 'Wisdom', cpdvName: 'Wisdom', testament: 'DC', slug: 'wisdom', enAbbr: 'Wis', mlAbbr: 'ജ്ഞാ' },
  { id: 28, enName: 'Sirach', cpdvName: 'Sirach', testament: 'DC', slug: 'sirach', enAbbr: 'Sir', mlAbbr: 'പ്രഭാ' },
  { id: 29, enName: 'Isaiah', cpdvName: 'Isaiah', testament: 'OT', slug: 'isaiah', enAbbr: 'Isa', mlAbbr: 'ഏശ' },
  { id: 30, enName: 'Jeremiah', cpdvName: 'Jeremiah', testament: 'OT', slug: 'jeremiah', enAbbr: 'Jer', mlAbbr: 'ജെറെ' },
  { id: 31, enName: 'Lamentations', cpdvName: 'Lamentations', testament: 'OT', slug: 'lamentations', enAbbr: 'Lam', mlAbbr: 'വിലാ' },
  { id: 32, enName: 'Baruch', cpdvName: 'Baruch', testament: 'DC', slug: 'baruch', enAbbr: 'Bar', mlAbbr: 'ബാറൂ' },
  { id: 33, enName: 'Ezekiel', cpdvName: 'Ezekiel', testament: 'OT', slug: 'ezekiel', enAbbr: 'Ezek', mlAbbr: 'എസെ' },
  { id: 34, enName: 'Daniel', cpdvName: 'Daniel', testament: 'OT', slug: 'daniel', enAbbr: 'Dan', mlAbbr: 'ദാനി' },
  { id: 35, enName: 'Hosea', cpdvName: 'Hosea', testament: 'OT', slug: 'hosea', enAbbr: 'Hos', mlAbbr: 'ഹോസി' },
  { id: 36, enName: 'Joel', cpdvName: 'Joel', testament: 'OT', slug: 'joel', enAbbr: 'Joel', mlAbbr: 'ജോയേ' },
  { id: 37, enName: 'Amos', cpdvName: 'Amos', testament: 'OT', slug: 'amos', enAbbr: 'Amos', mlAbbr: 'ആമോ' },
  { id: 38, enName: 'Obadiah', cpdvName: 'Obadiah', testament: 'OT', slug: 'obadiah', enAbbr: 'Obad', mlAbbr: 'ഒബാ' },
  { id: 39, enName: 'Jonah', cpdvName: 'Jonah', testament: 'OT', slug: 'jonah', enAbbr: 'Jonah', mlAbbr: 'യോനാ' },
  { id: 40, enName: 'Micah', cpdvName: 'Micah', testament: 'OT', slug: 'micah', enAbbr: 'Mic', mlAbbr: 'മിക്കാ' },
  { id: 41, enName: 'Nahum', cpdvName: 'Nahum', testament: 'OT', slug: 'nahum', enAbbr: 'Nah', mlAbbr: 'നാഹും' },
  { id: 42, enName: 'Habakkuk', cpdvName: 'Habakkuk', testament: 'OT', slug: 'habakkuk', enAbbr: 'Hab', mlAbbr: 'ഹബ' },
  { id: 43, enName: 'Zephaniah', cpdvName: 'Zephaniah', testament: 'OT', slug: 'zephaniah', enAbbr: 'Zeph', mlAbbr: 'സെഫാ' },
  { id: 44, enName: 'Haggai', cpdvName: 'Haggai', testament: 'OT', slug: 'haggai', enAbbr: 'Hag', mlAbbr: 'ഹഗ്ഗാ' },
  { id: 45, enName: 'Zechariah', cpdvName: 'Zechariah', testament: 'OT', slug: 'zechariah', enAbbr: 'Zech', mlAbbr: 'സഖ' },
  { id: 46, enName: 'Malachi', cpdvName: 'Malachi', testament: 'OT', slug: 'malachi', enAbbr: 'Mal', mlAbbr: 'മലാ' },
  { id: 47, enName: 'Matthew', cpdvName: 'Matthew', testament: 'NT', slug: 'matthew', enAbbr: 'Matt', mlAbbr: 'മത്താ' },
  { id: 48, enName: 'Mark', cpdvName: 'Mark', testament: 'NT', slug: 'mark', enAbbr: 'Mark', mlAbbr: 'മര്‍ക്കോ' },
  { id: 49, enName: 'Luke', cpdvName: 'Luke', testament: 'NT', slug: 'luke', enAbbr: 'Luke', mlAbbr: 'ലൂക്കാ' },
  { id: 50, enName: 'John', cpdvName: 'John', testament: 'NT', slug: 'john', enAbbr: 'John', mlAbbr: 'യോഹ' },
  { id: 51, enName: 'Acts', cpdvName: 'Acts', testament: 'NT', slug: 'acts', enAbbr: 'Acts', mlAbbr: 'അപ്പ' },
  { id: 52, enName: 'Romans', cpdvName: 'Romans', testament: 'NT', slug: 'romans', enAbbr: 'Rom', mlAbbr: 'റോമാ' },
  { id: 53, enName: '1 Corinthians', cpdvName: 'I Corinthians', testament: 'NT', slug: '1-corinthians', enAbbr: '1 Cor', mlAbbr: '1 കൊറി' },
  { id: 54, enName: '2 Corinthians', cpdvName: 'II Corinthians', testament: 'NT', slug: '2-corinthians', enAbbr: '2 Cor', mlAbbr: '2 കൊറി' },
  { id: 55, enName: 'Galatians', cpdvName: 'Galatians', testament: 'NT', slug: 'galatians', enAbbr: 'Gal', mlAbbr: 'ഗലാ' },
  { id: 56, enName: 'Ephesians', cpdvName: 'Ephesians', testament: 'NT', slug: 'ephesians', enAbbr: 'Eph', mlAbbr: 'എഫേ' },
  { id: 57, enName: 'Philippians', cpdvName: 'Philippians', testament: 'NT', slug: 'philippians', enAbbr: 'Phil', mlAbbr: 'ഫിലി' },
  { id: 58, enName: 'Colossians', cpdvName: 'Colossians', testament: 'NT', slug: 'colossians', enAbbr: 'Col', mlAbbr: 'കൊളോ' },
  { id: 59, enName: '1 Thessalonians', cpdvName: 'I Thessalonians', testament: 'NT', slug: '1-thessalonians', enAbbr: '1 Thess', mlAbbr: '1 തെസ' },
  { id: 60, enName: '2 Thessalonians', cpdvName: 'II Thessalonians', testament: 'NT', slug: '2-thessalonians', enAbbr: '2 Thess', mlAbbr: '2 തെസ' },
  { id: 61, enName: '1 Timothy', cpdvName: 'I Timothy', testament: 'NT', slug: '1-timothy', enAbbr: '1 Tim', mlAbbr: '1 തിമോ' },
  { id: 62, enName: '2 Timothy', cpdvName: 'II Timothy', testament: 'NT', slug: '2-timothy', enAbbr: '2 Tim', mlAbbr: '2 തിമോ' },
  { id: 63, enName: 'Titus', cpdvName: 'Titus', testament: 'NT', slug: 'titus', enAbbr: 'Titus', mlAbbr: 'തീത്തോ' },
  { id: 64, enName: 'Philemon', cpdvName: 'Philemon', testament: 'NT', slug: 'philemon', enAbbr: 'Phlm', mlAbbr: 'ഫിലെ' },
  { id: 65, enName: 'Hebrews', cpdvName: 'Hebrews', testament: 'NT', slug: 'hebrews', enAbbr: 'Heb', mlAbbr: 'ഹെബ്രാ' },
  { id: 66, enName: 'James', cpdvName: 'James', testament: 'NT', slug: 'james', enAbbr: 'Jas', mlAbbr: 'യാക്കോ' },
  { id: 67, enName: '1 Peter', cpdvName: 'I Peter', testament: 'NT', slug: '1-peter', enAbbr: '1 Pet', mlAbbr: '1 പത്രോ' },
  { id: 68, enName: '2 Peter', cpdvName: 'II Peter', testament: 'NT', slug: '2-peter', enAbbr: '2 Pet', mlAbbr: '2 പത്രോ' },
  { id: 69, enName: '1 John', cpdvName: 'I John', testament: 'NT', slug: '1-john', enAbbr: '1 John', mlAbbr: '1 യോഹ' },
  { id: 70, enName: '2 John', cpdvName: 'II John', testament: 'NT', slug: '2-john', enAbbr: '2 John', mlAbbr: '2 യോഹ' },
  { id: 71, enName: '3 John', cpdvName: 'III John', testament: 'NT', slug: '3-john', enAbbr: '3 John', mlAbbr: '3 യോഹ' },
  { id: 72, enName: 'Jude', cpdvName: 'Jude', testament: 'NT', slug: 'jude', enAbbr: 'Jude', mlAbbr: 'യൂദാ' },
  { id: 73, enName: 'Revelation', cpdvName: 'Revelation of John', testament: 'NT', slug: 'revelation', enAbbr: 'Rev', mlAbbr: 'വെളി' },
];

const cpdvByName = new Map(enRaw.books.map((b) => [b.name, b]));
const mlById = new Map(mlRaw.map((b) => [Number(b.bookId), b]));

const outDir = path.resolve('public/data/books');
fs.mkdirSync(outDir, { recursive: true });

const manifest = [];
let totalVerses = 0;

for (const meta of BOOK_META) {
  const mlBook = mlById.get(meta.id);
  const enBook = cpdvByName.get(meta.cpdvName);
  if (!mlBook || !enBook) {
    throw new Error(`Missing book ${meta.id} (${meta.enName})`);
  }

  const mlName = mlBook.name.replace(/\u200c|\u200d/g, (m) => m).trim();
  let intro = '';
  const mlChapters = new Map();

  for (const ch of mlBook.chapters) {
    const chNum = Number(ch.chapterId);
    if (Number.isNaN(chNum)) {
      if (ch.specialText) {
        intro = ch.specialText.replace(/\s+/g, ' ').trim();
      }
      continue;
    }
    mlChapters.set(chNum, ch);
  }

  const enChapters = new Map(enBook.chapters.map((c) => [Number(c.chapter), c]));
  const maxChapter = Math.max(...mlChapters.keys(), ...enChapters.keys());

  const chapters = [];
  for (let chNum = 1; chNum <= maxChapter; chNum++) {
    const mlCh = mlChapters.get(chNum);
    const enCh = enChapters.get(chNum);
    const mlVerses = mlCh?.verses ?? [];
    const enVersesMap = new Map((enCh?.verses ?? []).map((v) => [Number(v.verse), v.text]));

    const maxVerse = Math.max(
      mlVerses.length,
      ...(enCh?.verses?.map((v) => Number(v.verse)) ?? [0])
    );

    const verses = [];
    for (let v = 1; v <= maxVerse; v++) {
      const mlText = (mlVerses[v - 1] ?? '').trim();
      const enText = (enVersesMap.get(v) ?? '').trim();
      if (!mlText && !enText) continue;
      verses.push({ v, ml: mlText, en: enText });
      totalVerses++;
    }

    const titles = (mlCh?.titles ?? [])
      .filter((t) => t && t.text && !/^അദ്ധ്യായം\s+\d+$/i.test(t.text.trim()))
      .map((t) => ({ after: Number(t.after ?? -1), text: t.text.trim() }));

    chapters.push({ chapter: chNum, titles, verses });
  }

  manifest.push({
    id: meta.id,
    slug: meta.slug,
    testament: meta.testament,
    mlName,
    enName: meta.enName,
    enAbbr: meta.enAbbr,
    mlAbbr: meta.mlAbbr,
    chapters: chapters.length,
    hasIntro: Boolean(intro),
  });

  fs.writeFileSync(
    path.join(outDir, `${meta.id}.json`),
    JSON.stringify({
      id: meta.id,
      mlName,
      enName: meta.enName,
      intro,
      chapters,
    })
  );
}

fs.writeFileSync(path.resolve('public/data/books.json'), JSON.stringify(manifest));
console.log(`Generated ${manifest.length} books and ${totalVerses} aligned verses.`);
