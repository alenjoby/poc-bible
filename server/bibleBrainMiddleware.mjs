// Maps POC Bible bookId (1..73) -> standard USFM 3-letter code
// Deuterocanonical books (17, 18, 20, 21, 27, 28, 32) are null when not in 66-book audio filesets
const BOOK_ID_TO_USFM = {
  1: 'GEN', 2: 'EXO', 3: 'LEV', 4: 'NUM', 5: 'DEU', 6: 'JOS', 7: 'JDG', 8: 'RUT',
  9: '1SA', 10: '2SA', 11: '1KI', 12: '2KI', 13: '1CH', 14: '2CH', 15: 'EZR', 16: 'NEH',
  17: 'TOB', 18: 'JDT', 19: 'EST', 20: '1MA', 21: '2MA', 22: 'JOB', 23: 'PSA', 24: 'PRO',
  25: 'ECC', 26: 'SNG', 27: 'WIS', 28: 'SIR', 29: 'ISA', 30: 'JER', 31: 'LAM', 32: 'BAR',
  33: 'EZK', 34: 'DAN', 35: 'HOS', 36: 'JOL', 37: 'AMO', 38: 'OBA', 39: 'JON', 40: 'MIC',
  41: 'NAM', 42: 'HAB', 43: 'ZEP', 44: 'HAG', 45: 'ZEC', 46: 'MAL',
  47: 'MAT', 48: 'MRK', 49: 'LUK', 50: 'JHN', 51: 'ACT', 52: 'ROM', 53: '1CO', 54: '2CO',
  55: 'GAL', 56: 'EPH', 57: 'PHP', 58: 'COL', 59: '1TH', 60: '2TH', 61: '1TI', 62: '2TI',
  63: 'TIT', 64: 'PHM', 65: 'HEB', 66: 'JAS', 67: '1PE', 68: '2PE', 69: '1JN', 70: '2JN',
  71: '3JN', 72: 'JUD', 73: 'REV',
};

const filesetCache = new Map(); // lang -> { ot: string[], nt: string[], copyright: string }

async function resolveFilesets(lang, apiKey) {
  if (filesetCache.has(lang)) return filesetCache.get(lang);
  const iso = lang === 'ml' ? 'mal' : 'eng';
  const url = `https://4.dbt.io/api/bibles?language_code=${iso}&media=audio&v=4&key=${encodeURIComponent(apiKey)}`;
  const resp = await fetch(url);
  if (!resp.ok) throw new Error(`Bible Brain bibles lookup failed: ${resp.status}`);
  const json = await resp.json();
  const bibles = json?.data ?? [];

  const ot = [];
  const nt = [];
  let copyright = 'Audio provided by Faith Comes By Hearing / Bible Brain';

  for (const b of bibles) {
    const filesets = b?.filesets?.['dbp-prod'] ?? [];
    for (const fs of filesets) {
      if (!fs?.id || (fs.type !== 'audio' && fs.type !== 'audio_drama')) continue;
      if (fs.size === 'OT' || fs.size === 'C') ot.push(fs.id);
      if (fs.size === 'NT' || fs.size === 'C') nt.push(fs.id);
      if (b.name && copyright === 'Audio provided by Faith Comes By Hearing / Bible Brain') {
        copyright = `${b.name} (Faith Comes By Hearing / Bible Brain)`;
      }
    }
  }

  const entry = { ot, nt, copyright };
  filesetCache.set(lang, entry);
  return entry;
}

export async function bibleBrainMiddleware(req, res, next) {
  if (!req.url) return next();
  const url = new URL(req.url, 'http://localhost');
  const apiKey = process.env.BIBLE_BRAIN_API_KEY || '';

  if (url.pathname === '/api/audio/status') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ available: Boolean(apiKey) }));
    return;
  }

  if (url.pathname !== '/api/audio/chapter') {
    return next();
  }

  if (!apiKey) {
    res.statusCode = 503;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'BIBLE_BRAIN_API_KEY_NOT_SET', fallback: true }));
    return;
  }

  const lang = url.searchParams.get('lang') === 'en' ? 'en' : 'ml';
  const bookId = Number(url.searchParams.get('bookId'));
  const chapter = Number(url.searchParams.get('chapter'));
  const usfm = BOOK_ID_TO_USFM[bookId];

  if (!usfm || !chapter) {
    res.statusCode = 400;
    res.end(JSON.stringify({ error: 'Invalid bookId or chapter', fallback: true }));
    return;
  }

  try {
    const sets = await resolveFilesets(lang, apiKey);
    const candidates = bookId >= 47 ? sets.nt : sets.ot;

    for (const filesetId of candidates.slice(0, 4)) {
      const chUrl = `https://4.dbt.io/api/bibles/filesets/${encodeURIComponent(filesetId)}/${usfm}/${chapter}?v=4&key=${encodeURIComponent(apiKey)}`;
      const chResp = await fetch(chUrl);
      if (!chResp.ok) continue;
      const chJson = await chResp.json();
      const audioPath = chJson?.data?.[0]?.path;
      if (!audioPath) continue;

      let timestamps = [];
      try {
        const tsUrl = `https://4.dbt.io/api/timestamps/${encodeURIComponent(filesetId)}/${usfm}/${chapter}?v=4&key=${encodeURIComponent(apiKey)}`;
        const tsResp = await fetch(tsUrl);
        if (tsResp.ok) {
          const tsJson = await tsResp.json();
          timestamps = (tsJson?.data ?? []).map((t) => ({
            verse: Number(t.verse_start),
            time: Number(t.timestamp),
          }));
        }
      } catch {
        // timestamps optional
      }

      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.end(
        JSON.stringify({
          url: audioPath,
          timestamps,
          filesetId,
          attribution: sets.copyright,
        })
      );
      return;
    }

    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Chapter audio not found in filesets', fallback: true }));
  } catch (err) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: String(err), fallback: true }));
  }
}
