import { createRequire } from 'node:module';
import { get, put } from '@vercel/blob';

const require = createRequire(import.meta.url);
const webpush = require('web-push');

const BLOB_PATH = 'push/subscriptions.json';

async function loadSubscriptions() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return [];
  try {
    const result = await get(BLOB_PATH, { access: 'private' });
    if (!result || result.statusCode !== 200 || !result.stream) return [];
    const text = await new Response(result.stream).text();
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveSubscriptions(list) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return;
  await put(BLOB_PATH, JSON.stringify(list), {
    access: 'private',
    allowOverwrite: true,
    addRandomSuffix: false,
    contentType: 'application/json',
  });
}

function getThemeIcon(theme) {
  const valid = ['paper', 'sepia', 'slate', 'amoled', 'blush', 'matcha'];
  const safe = valid.includes(theme) ? theme : 'paper';
  return `/icons/notif-${safe}.png`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const { action, subscription, theme = 'paper', mode = 'en', payload } = body;

    const pub = process.env.VAPID_PUBLIC_KEY;
    const priv = process.env.VAPID_PRIVATE_KEY;
    const subject = process.env.VAPID_SUBJECT || 'mailto:support@pocbible.vercel.app';

    if (action === 'unsubscribe' && subscription?.endpoint) {
      const list = await loadSubscriptions();
      const filtered = list.filter((s) => s.endpoint !== subscription.endpoint);
      await saveSubscriptions(filtered);
      return res.status(200).json({ ok: true, count: filtered.length });
    }

    if (action === 'test' && subscription?.endpoint) {
      if (!pub || !priv) {
        return res.status(500).json({ error: 'VAPID keys missing on server' });
      }
      webpush.setVapidDetails(subject, pub, priv);
      const icon = getThemeIcon(theme);
      const pushBody = JSON.stringify({
        title: payload?.title || (theme === 'blush' ? 'Your Little Word · Psalms 23:1' : "Today's Word · Psalms 23:1"),
        body: payload?.body || 'The Lord is my shepherd; I shall not want.',
        url: payload?.url || '/?book=23&ch=23',
        tag: payload?.tag || 'poc-bible-push-test',
        icon,
      });
      await webpush.sendNotification(subscription, pushBody);
      return res.status(200).json({ ok: true, sent: true });
    }

    if (!subscription?.endpoint || !subscription?.keys?.p256dh || !subscription?.keys?.auth) {
      return res.status(400).json({ error: 'Invalid push subscription' });
    }

    const list = await loadSubscriptions();
    const record = {
      endpoint: subscription.endpoint,
      keys: subscription.keys,
      theme,
      mode,
      updatedAt: Date.now(),
    };
    const next = [record, ...list.filter((s) => s.endpoint !== subscription.endpoint)].slice(0, 500);
    await saveSubscriptions(next);

    return res.status(200).json({ ok: true, subscribed: true, total: next.length });
  } catch (err) {
    return res.status(500).json({ error: String(err) });
  }
}
