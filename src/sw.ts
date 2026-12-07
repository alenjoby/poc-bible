/// <reference lib="webworker" />
import { clientsClaim } from 'workbox-core';
import { ExpirationPlugin } from 'workbox-expiration';
import { cleanupOutdatedCaches, precacheAndRoute } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { CacheFirst } from 'workbox-strategies';

declare let self: ServiceWorkerGlobalScope & {
  __WB_MANIFEST: Array<{ url: string; revision: string | null }>;
};

const NOTIFY_ENGINE_CACHE = 'poc-bible-notify-engine-v1';
const NOTIFY_STATE_URL = '/__poc_notify_state.json';

cleanupOutdatedCaches();
precacheAndRoute(self.__WB_MANIFEST);

self.addEventListener('install', () => {
  void self.skipWaiting();
});

clientsClaim();

registerRoute(
  ({ url }) => url.pathname.startsWith('/data/'),
  new CacheFirst({
    cacheName: 'bible-data-cache-v2',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 100,
        maxAgeSeconds: 60 * 60 * 24 * 365,
      }),
    ],
  })
);

registerRoute(
  ({ url }) => url.pathname === '/api/tts',
  new CacheFirst({
    cacheName: 'poc-bible-audio-v1',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 1500,
        maxAgeSeconds: 60 * 60 * 24 * 90,
      }),
    ],
  })
);

registerRoute(
  ({ url }) => url.pathname === '/api/tts/voices',
  new CacheFirst({
    cacheName: 'poc-bible-api-meta-v1',
    plugins: [
      new ExpirationPlugin({
        maxEntries: 10,
        maxAgeSeconds: 60 * 60 * 24 * 30,
      }),
    ],
  })
);

function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseTimeMinutes(hhmm: string | undefined, fallbackH: number, fallbackM: number): number {
  if (!hhmm || !hhmm.includes(':')) return fallbackH * 60 + fallbackM;
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return fallbackH * 60 + fallbackM;
  return Math.max(0, Math.min(23, h)) * 60 + Math.max(0, Math.min(59, m));
}

async function showRichNotification(payload: {
  title: string;
  body: string;
  url?: string;
  tag?: string;
  icon?: string;
}) {
  const iconUrl = payload.icon || '/icon-192.png';
  const options: NotificationOptions & {
    renotify?: boolean;
    actions?: { action: string; title: string }[];
  } = {
    body: payload.body,
    icon: iconUrl,
    badge: iconUrl,
    tag: payload.tag || 'poc-bible-alert',
    renotify: true,
    data: { url: payload.url || '/' },
    actions: [
      { action: 'read', title: 'Read Now' },
      { action: 'listen', title: 'Listen' },
    ],
  };
  await self.registration.showNotification(payload.title, options);
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const rawUrl = (event.notification.data as { url?: string } | undefined)?.url || '/';
  const target = new URL(rawUrl, self.location.origin);
  if (event.action === 'listen') {
    target.searchParams.set('listen', '1');
  }
  const finalPath = `${target.pathname}${target.search}${target.hash}`;

  event.waitUntil(
    (async () => {
      const list = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of list) {
        if ('focus' in client) {
          await client.focus();
          client.postMessage({ type: 'POC_OPEN_TARGET', url: finalPath });
          return;
        }
      }
      await self.clients.openWindow(target.href);
    })()
  );
});

self.addEventListener('push', (event) => {
  if (!event.data) return;
  event.waitUntil(
    (async () => {
      try {
        const data = event.data?.json() as {
          title?: string;
          body?: string;
          url?: string;
          tag?: string;
        };
        if (data?.title) {
          await showRichNotification({
            title: data.title,
            body: data.body || '',
            url: data.url || '/',
            tag: data.tag || 'poc-bible-push',
          });
        }
      } catch {
        const txt = event.data?.text();
        if (txt) {
          await showRichNotification({
            title: 'POC Bible',
            body: txt,
            url: '/',
            tag: 'poc-bible-push',
          });
        }
      }
    })()
  );
});

self.addEventListener('periodicsync' as never, (event: ExtendableEvent & { tag?: string }) => {
  if (event.tag !== 'poc-bible-daily-check') return;

  event.waitUntil(
    (async () => {
      const cache = await caches.open(NOTIFY_ENGINE_CACHE);
      const cached = await cache.match(NOTIFY_STATE_URL);
      if (!cached) return;

      const state = (await cached.json()) as {
        enabled?: boolean;
        time?: string;
        eveningNudgeEnabled?: boolean;
        eveningTime?: string;
        lastNotifiedDate?: string;
        lastEveningNudgeDate?: string;
        lastReadActivityDate?: string;
        morningPayload?: { title: string; body: string; url: string; tag: string; icon?: string } | null;
        eveningPayload?: { title: string; body: string; url: string; tag: string; icon?: string } | null;
      };

      if (!state?.enabled) return;

      const now = new Date();
      const today = getLocalDateKey(now);
      const nowMins = now.getHours() * 60 + now.getMinutes();
      let changed = false;

      const morningMins = parseTimeMinutes(state.time, 7, 0);
      if (state.morningPayload && state.lastNotifiedDate !== today && nowMins >= morningMins) {
        await showRichNotification(state.morningPayload);
        state.lastNotifiedDate = today;
        changed = true;
      }

      const eveningMins = parseTimeMinutes(state.eveningTime, 20, 30);
      if (
        state.eveningNudgeEnabled &&
        state.eveningPayload &&
        state.lastEveningNudgeDate !== today &&
        state.lastReadActivityDate !== today &&
        nowMins >= eveningMins
      ) {
        await showRichNotification(state.eveningPayload);
        state.lastEveningNudgeDate = today;
        changed = true;
      }

      if (changed) {
        await cache.put(
          NOTIFY_STATE_URL,
          new Response(JSON.stringify(state), {
            headers: { 'Content-Type': 'application/json' },
          })
        );
      }
    })()
  );
});
