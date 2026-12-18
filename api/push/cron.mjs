import { createRequire } from 'node:module';
import { get, put } from '@vercel/blob';

const require = createRequire(import.meta.url);
const webpush = require('web-push');

const BLOB_PATH = 'push/subscriptions.json';

const DAILY_POOL = [
  { bookId: 23, ch: 23, v: 1, en: 'The Lord rules me: and I shall want nothing.', ml: 'കർത്താവ് എന്റെ ഇടയനാണ്; എനിക്കൊന്നിനും കുറവുണ്ടാകുകയില്ല.' },
  { bookId: 23, ch: 121, v: 1, en: 'I have lifted up my eyes to the mountains, from which help will come to me.', ml: 'ഞാൻ പർവ്വതങ്ങളിലേക്ക് കണ്ണുകളുയർത്തുന്നു; എനിക്ക് സഹായം എവിടെനിന്നു വരും?' },
  { bookId: 57, ch: 4, v: 6, en: 'Be anxious about nothing. But in all things, by prayer and supplication with thanksgiving, let your petitions be made known to God.', ml: 'ഒന്നിനെക്കുറിച്ചും ആകുലരാകരുത്; പ്രാർത്ഥനയാലും യാചനയാലും കൃതജ്ഞതാസ്തോത്രങ്ങളോടുംകൂടെ നിങ്ങളുടെ അപേക്ഷകൾ ദൈവസന്നിധിയിൽ സമർപ്പിക്കുവിൻ.' },
  { bookId: 47, ch: 11, v: 28, en: 'Come to me, all you who labor and are burdened, and I will refresh you.', ml: 'അധ്വാനിക്കുന്നവരും ഭാരം ചുമക്കുന്നവരുമായ നിങ്ങളെല്ലാവരും എന്റെ അടുക്കൽ വരുവിൻ; ഞാൻ നിങ്ങളെ ആശ്വസിപ്പിക്കാം.' },
  { bookId: 29, ch: 41, v: 10, en: 'Do not fear, for I am with you. Do not turn aside, for I am your God.', ml: 'ഭയപ്പെടേണ്ടാ, ഞാൻ നിന്നോടുകൂടെയുണ്ട്; സംഭ്രമിക്കേണ്ടാ, ഞാൻ നിന്റെ ദൈവമാണ്.' },
];

function getThemeIcon(theme) {
  const valid = ['paper', 'sepia', 'slate', 'amoled', 'blush', 'matcha'];
  const safe = valid.includes(theme) ? theme : 'paper';
  return `/icons/notif-${safe}.png`;
}

export default async function handler(_req, res) {
  const pub = process.env.VAPID_PUBLIC_KEY;
  const priv = process.env.VAPID_PRIVATE_KEY;
  const subject = process.env.VAPID_SUBJECT || 'mailto:support@pocbible.vercel.app';
  if (!pub || !priv || !process.env.BLOB_READ_WRITE_TOKEN) {
    return res.status(200).json({ skipped: true, reason: 'Push env/blob not configured' });
  }

  webpush.setVapidDetails(subject, pub, priv);

  let subs = [];
  try {
    const result = await get(BLOB_PATH, { access: 'private' });
    if (result && result.statusCode === 200 && result.stream) {
      const text = await new Response(result.stream).text();
      subs = JSON.parse(text);
    }
  } catch {
    subs = [];
  }

  if (!Array.isArray(subs) || subs.length === 0) {
    return res.status(200).json({ sent: 0, remaining: 0 });
  }

  const pick = DAILY_POOL[new Date().getUTCDate() % DAILY_POOL.length];
  let sent = 0;
  const alive = [];

  for (const sub of subs) {
    const isMl = sub.mode === 'ml';
    const isBlush = sub.theme === 'blush';
    const isMatcha = sub.theme === 'matcha';
    const title = isMl
      ? isBlush
        ? 'ഇന്നത്തെ സ്നേഹവചനം · POC Bible'
        : 'ഇന്നത്തെ വചനം · POC Bible'
      : isBlush
        ? 'Your Little Word · POC Bible'
        : isMatcha
          ? 'Morning Stillness · POC Bible'
          : "Today's Word · POC Bible";

    const payload = JSON.stringify({
      title,
      body: isMl ? pick.ml : pick.en,
      url: `/?book=${pick.bookId}&ch=${pick.ch}&v=${pick.v}&lang=${isMl ? 'ml' : 'en'}`,
      tag: 'poc-bible-daily-word',
      icon: getThemeIcon(sub.theme),
    });

    try {
      await webpush.sendNotification({ endpoint: sub.endpoint, keys: sub.keys }, payload);
      sent++;
      alive.push(sub);
    } catch (err) {
      const status = err?.statusCode;
      if (status !== 404 && status !== 410) {
        alive.push(sub);
      }
    }
  }

  if (alive.length !== subs.length) {
    await put(BLOB_PATH, JSON.stringify(alive), {
      access: 'private',
      allowOverwrite: true,
      addRandomSuffix: false,
      contentType: 'application/json',
    });
  }

  return res.status(200).json({ sent, remaining: alive.length });
}
