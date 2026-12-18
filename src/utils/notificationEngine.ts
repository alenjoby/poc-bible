import type { VerseReference } from './parallelVerses';
import { READING_PLANS } from '../data/readingPlans';
import type {
  BookJourney,
  BookMeta,
  DailyReminderSettings,
  PlanProgressState,
  ReadingMode,
  ThemeId,
} from '../types';

export interface DailyVerseResolved {
  bookId: number;
  chapter: number;
  verse: number;
  theme: string;
  ml: string;
  en: string;
  enRef?: VerseReference;
  bookEn: string;
  bookMl: string;
}

export function getDailyVerseForMode(daily: DailyVerseResolved | null, mode: ReadingMode) {
  if (!daily) return null;
  const text = daily[mode];
  if (!text) return null;
  const ref = mode === 'en' ? daily.enRef ?? daily : daily;
  return {
    bookId: daily.bookId,
    chapter: ref.chapter,
    verse: ref.verse,
    theme: daily.theme,
    bookLabel: mode === 'ml' ? daily.bookMl : daily.bookEn,
    text,
  };
}

export const NOTIFY_ENGINE_CACHE = 'poc-bible-notify-engine-v1';
export const NOTIFY_STATE_URL = '/__poc_notify_state.json';

export interface NotificationPayload {
  kind: 'plan' | 'book' | 'evening' | 'daily';
  title: string;
  body: string;
  url: string;
  tag: string;
  targetLabel: string;
  progressSummary?: string;
  icon?: string;
  theme?: ThemeId;
}

export function getThemeNotificationIcon(theme: ThemeId = 'paper'): string {
  const valid: ThemeId[] = ['paper', 'sepia', 'slate', 'amoled', 'blush', 'matcha'];
  const safe = valid.includes(theme) ? theme : 'paper';
  return `/icons/notif-${safe}.png`;
}

export interface SyncedNotificationState {
  enabled: boolean;
  time: string;
  eveningNudgeEnabled: boolean;
  eveningTime: string;
  lastNotifiedDate: string;
  lastEveningNudgeDate: string;
  lastReadActivityDate: string;
  morningPayload: NotificationPayload | null;
  eveningPayload: NotificationPayload | null;
}

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseTimeMinutes(hhmm: string | undefined, fallbackH: number, fallbackM: number): number {
  if (!hhmm || !hhmm.includes(':')) return fallbackH * 60 + fallbackM;
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return fallbackH * 60 + fallbackM;
  return Math.max(0, Math.min(23, h)) * 60 + Math.max(0, Math.min(59, m));
}

export function getPlanNextStep(
  planId: string | null,
  books: BookMeta[],
  completedChapters: Record<string, boolean>
) {
  if (!planId || books.length === 0) return null;
  const plan = READING_PLANS.find((p) => p.id === planId);
  if (!plan) return null;

  const days = plan.buildDays(books);
  let totalCount = 0;
  let doneCount = 0;
  let nextDay = 1;
  let nextBookId = days[0]?.chapters[0]?.bookId ?? 1;
  let nextChapter = days[0]?.chapters[0]?.chapter ?? 1;
  let foundPending = false;

  for (const d of days) {
    for (const c of d.chapters) {
      totalCount++;
      const key = `${plan.id}:${d.day}:${c.bookId}:${c.chapter}`;
      if (completedChapters[key]) {
        doneCount++;
      } else if (!foundPending) {
        foundPending = true;
        nextDay = d.day;
        nextBookId = c.bookId;
        nextChapter = c.chapter;
      }
    }
  }

  return {
    plan,
    nextDay,
    nextBookId,
    nextChapter,
    doneCount,
    totalCount,
    leftCount: Math.max(0, totalCount - doneCount),
    finished: !foundPending && totalCount > 0,
  };
}

export function getBookJourneyNextStep(
  journey: BookJourney | null,
  books: BookMeta[],
  mode: ReadingMode
) {
  if (!journey || books.length === 0) return null;
  const book = books.find((b) => b.id === journey.bookId);
  if (!book) return null;

  const totalChapters = mode === 'ml' ? book.chaptersMl : book.chaptersEn;
  const readSet = new Set(journey.chaptersRead);
  const doneCount = Math.min(totalChapters, readSet.size);

  // Pick the next chapter after currentChapter that isn't read yet, else first unread 1..totalChapters
  let nextChapter = journey.currentChapter;
  let found = false;
  for (let c = journey.currentChapter; c <= totalChapters; c++) {
    if (!readSet.has(c)) {
      nextChapter = c;
      found = true;
      break;
    }
  }
  if (!found) {
    for (let c = 1; c <= totalChapters; c++) {
      if (!readSet.has(c)) {
        nextChapter = c;
        found = true;
        break;
      }
    }
  }
  if (!found) {
    nextChapter = Math.min(totalChapters, journey.currentChapter + 1);
  }

  const leftCount = Math.max(0, totalChapters - doneCount);
  return {
    book,
    nextChapter,
    doneCount,
    totalChapters,
    leftCount,
    finished: leftCount === 0,
  };
}

export function buildSmartNotificationPayload(params: {
  intent: 'morning' | 'evening' | 'daily';
  mode: ReadingMode;
  theme?: ThemeId;
  books: BookMeta[];
  planProgress: PlanProgressState;
  bookJourney: BookJourney | null;
  dailyVerse: DailyVerseResolved | null;
  streakCount: number;
  reminder: DailyReminderSettings;
}): NotificationPayload | null {
  const { intent, mode, theme = 'paper', books, planProgress, bookJourney, dailyVerse, streakCount, reminder } = params;
  const isMl = mode === 'ml';
  const icon = getThemeNotificationIcon(theme);
  const isBlush = theme === 'blush';
  const isMatcha = theme === 'matcha';

  const planStep =
    reminder.planRemindersEnabled !== false
      ? getPlanNextStep(planProgress.activePlanId, books, planProgress.completedChapters)
      : null;

  const journeyStep =
    reminder.planRemindersEnabled !== false
      ? getBookJourneyNextStep(bookJourney, books, mode)
      : null;

  if (intent === 'evening') {
    if (planStep && !planStep.finished) {
      const targetBook = books.find((b) => b.id === planStep.nextBookId);
      const bookLabel = targetBook ? (isMl ? targetBook.mlName : targetBook.enName) : '';
      return {
        kind: 'evening',
        title: isMl
          ? `ഇന്നത്തെ പദ്ധതി പൂർത്തിയാക്കാം · ദിനം ${planStep.nextDay}`
          : isBlush
            ? `A Little Evening Reading · ${planStep.plan.titleEn}`
            : isMatcha
              ? `Evening Quiet · ${planStep.plan.titleEn}`
              : `Finish Today's Reading · ${planStep.plan.titleEn}`,
        body: isMl
          ? `${bookLabel} ${planStep.nextChapter} വായിക്കാൻ ബാക്കിയുണ്ട് (${planStep.leftCount} അധ്യായങ്ങൾ ശേഷിക്കുന്നു). ${streakCount} ദിവസത്തെ തുടർച്ച നിലനിർത്താം!`
          : `${bookLabel} ${planStep.nextChapter} is waiting (Day ${planStep.nextDay} · ${planStep.leftCount} chapters left). Keep your ${streakCount}-day streak alive!`,
        url: `/?book=${planStep.nextBookId}&ch=${planStep.nextChapter}&plan=${planStep.plan.id}&day=${planStep.nextDay}&lang=${mode}`,
        tag: 'poc-bible-evening-nudge',
        targetLabel: `${bookLabel} ${planStep.nextChapter}`,
        progressSummary: `${planStep.doneCount}/${planStep.totalCount} chapters`,
        icon,
        theme,
      };
    }

    if (journeyStep && !journeyStep.finished) {
      const bookLabel = isMl ? journeyStep.book.mlName : journeyStep.book.enName;
      return {
        kind: 'evening',
        title: isMl
          ? `${bookLabel} പൂർത്തിയാക്കാൻ സമയമായി`
          : isBlush
            ? `A Sweet Chapter Before Bed · ${bookLabel}`
            : isMatcha
              ? `Peaceful Reading Tonight · ${bookLabel}`
              : `Continue ${bookLabel} Tonight`,
        body: isMl
          ? `അധ്യായം ${journeyStep.nextChapter} വായിച്ച് ഉറങ്ങാം (${journeyStep.doneCount}/${journeyStep.totalChapters} പൂർത്തിയായി).`
          : `Read ${bookLabel} Ch ${journeyStep.nextChapter} before bed (${journeyStep.doneCount}/${journeyStep.totalChapters} done · ${journeyStep.leftCount} left).`,
        url: `/?book=${journeyStep.book.id}&ch=${journeyStep.nextChapter}&journey=${journeyStep.book.id}&lang=${mode}`,
        tag: 'poc-bible-evening-nudge',
        targetLabel: `${bookLabel} ${journeyStep.nextChapter}`,
        progressSummary: `${journeyStep.doneCount}/${journeyStep.totalChapters} chapters`,
        icon,
        theme,
      };
    }

    const activeDaily = getDailyVerseForMode(dailyVerse, mode);
    if (activeDaily && reminder.dailyVerseEnabled !== false) {
      const bookLabel = activeDaily.bookLabel;
      return {
        kind: 'evening',
        title: isMl
          ? `രാത്രി വചനം · ${bookLabel} ${activeDaily.chapter}:${activeDaily.verse}`
          : isBlush
            ? `Evening Little Reflection · ${bookLabel} ${activeDaily.chapter}:${activeDaily.verse}`
            : isMatcha
              ? `Evening Stillness · ${bookLabel} ${activeDaily.chapter}:${activeDaily.verse}`
              : `Evening Reflection · ${bookLabel} ${activeDaily.chapter}:${activeDaily.verse}`,
        body: activeDaily.text,
        url: `/?book=${activeDaily.bookId}&ch=${activeDaily.chapter}&v=${activeDaily.verse}&lang=${mode}`,
        tag: 'poc-bible-evening-nudge',
        targetLabel: `${bookLabel} ${activeDaily.chapter}:${activeDaily.verse}`,
        icon,
        theme,
      };
    }
    return null;
  }

  if (intent === 'morning') {
    if (planStep && !planStep.finished) {
      const targetBook = books.find((b) => b.id === planStep.nextBookId);
      const bookLabel = targetBook ? (isMl ? targetBook.mlName : targetBook.enName) : '';
      return {
        kind: 'plan',
        title: isMl
          ? `തുടരുക: ${planStep.plan.titleMl} · ദിനം ${planStep.nextDay}`
          : isBlush
            ? `Journal Reading · ${planStep.plan.titleEn} (Day ${planStep.nextDay})`
            : isMatcha
              ? `Morning Reading · ${planStep.plan.titleEn} (Day ${planStep.nextDay})`
              : `${planStep.plan.titleEn} · Day ${planStep.nextDay}`,
        body: isMl
          ? `ഇന്നത്തെ വായന: ${bookLabel} ${planStep.nextChapter} (${planStep.doneCount}/${planStep.totalCount} പൂർത്തിയായി, ഇനി ${planStep.leftCount} അധ്യായങ്ങൾ ബാക്കി).`
          : `Today's reading: ${bookLabel} ${planStep.nextChapter} (${planStep.doneCount}/${planStep.totalCount} done · ${planStep.leftCount} left to finish).`,
        url: `/?book=${planStep.nextBookId}&ch=${planStep.nextChapter}&plan=${planStep.plan.id}&day=${planStep.nextDay}&lang=${mode}`,
        tag: 'poc-bible-journey-daily',
        targetLabel: `${bookLabel} ${planStep.nextChapter}`,
        progressSummary: `${planStep.doneCount}/${planStep.totalCount} chapters`,
        icon,
        theme,
      };
    }

    if (journeyStep && !journeyStep.finished) {
      const bookLabel = isMl ? journeyStep.book.mlName : journeyStep.book.enName;
      return {
        kind: 'book',
        title: isMl
          ? `${bookLabel} യാത്ര · ${journeyStep.doneCount}/${journeyStep.totalChapters}`
          : isBlush
            ? `Your ${bookLabel} Journal · ${journeyStep.doneCount}/${journeyStep.totalChapters}`
            : isMatcha
              ? `Continue ${bookLabel} in Stillness · ${journeyStep.doneCount}/${journeyStep.totalChapters}`
              : `Finish ${bookLabel} · ${journeyStep.doneCount}/${journeyStep.totalChapters} Chapters`,
        body: isMl
          ? `അധ്യായം ${journeyStep.nextChapter} മുതൽ വായന തുടരുക. ഈ പുസ്തകം പൂർത്തിയാക്കാൻ ഇനി ${journeyStep.leftCount} അധ്യായങ്ങൾ കൂടി.`
          : `Pick up at ${bookLabel} Ch ${journeyStep.nextChapter}. ${journeyStep.leftCount} chapters left to complete your ${bookLabel} journey!`,
        url: `/?book=${journeyStep.book.id}&ch=${journeyStep.nextChapter}&journey=${journeyStep.book.id}&lang=${mode}`,
        tag: 'poc-bible-journey-daily',
        targetLabel: `${bookLabel} ${journeyStep.nextChapter}`,
        progressSummary: `${journeyStep.doneCount}/${journeyStep.totalChapters} chapters`,
        icon,
        theme,
      };
    }
  }

  // Daily Word default
  const activeDaily = getDailyVerseForMode(dailyVerse, mode);
  if (activeDaily && (intent === 'daily' || reminder.dailyVerseEnabled !== false)) {
    const bookLabel = activeDaily.bookLabel;
    return {
      kind: 'daily',
      title: isMl
        ? isBlush
          ? `ഇന്നത്തെ സ്നേഹവചനം · ${bookLabel} ${activeDaily.chapter}:${activeDaily.verse}`
          : `ഇന്നത്തെ വചനം · ${bookLabel} ${activeDaily.chapter}:${activeDaily.verse}`
        : isBlush
          ? `Your Little Word · ${bookLabel} ${activeDaily.chapter}:${activeDaily.verse}`
          : isMatcha
            ? `Morning Stillness · ${bookLabel} ${activeDaily.chapter}:${activeDaily.verse}`
            : `Today's Word · ${bookLabel} ${activeDaily.chapter}:${activeDaily.verse}`,
      body: activeDaily.text,
      url: `/?book=${activeDaily.bookId}&ch=${activeDaily.chapter}&v=${activeDaily.verse}&lang=${mode}`,
      tag: 'poc-bible-daily-word',
      targetLabel: `${bookLabel} ${activeDaily.chapter}:${activeDaily.verse}`,
      icon,
      theme,
    };
  }

  return null;
}

export async function deliverNotification(payload: NotificationPayload): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) return false;
  if (Notification.permission !== 'granted') return false;

  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg && 'showNotification' in reg) {
      const iconUrl = payload.icon || getThemeNotificationIcon(payload.theme);
      const options: NotificationOptions & {
        renotify?: boolean;
        actions?: { action: string; title: string }[];
      } = {
        body: payload.body,
        icon: iconUrl,
        badge: iconUrl,
        tag: payload.tag,
        renotify: true,
        data: { url: payload.url },
        actions: [
          { action: 'read', title: 'Read Now' },
          { action: 'listen', title: 'Listen' },
        ],
      };
      try {
        await reg.showNotification(payload.title, options);
        return true;
      } catch {
        // Fallback to window Notification if SW registration isn't ready
      }
    }

    const iconUrl = payload.icon || getThemeNotificationIcon(payload.theme);
    const n = new Notification(payload.title, {
      body: payload.body,
      icon: iconUrl,
      tag: payload.tag,
    });
    n.onclick = () => {
      window.focus();
      window.location.href = payload.url;
    };
    return true;
  } catch {
    return false;
  }
}

export async function syncNotificationEngineToSW(state: SyncedNotificationState): Promise<void> {
  if (typeof caches === 'undefined') return;
  try {
    const cache = await caches.open(NOTIFY_ENGINE_CACHE);
    const res = new Response(JSON.stringify(state), {
      headers: { 'Content-Type': 'application/json' },
    });
    await cache.put(NOTIFY_STATE_URL, res);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export async function registerPeriodicReminderSync(): Promise<boolean> {
  if (!('serviceWorker' in navigator)) return false;
  try {
    const reg = await navigator.serviceWorker.ready;
    const periodic = (reg as ServiceWorkerRegistration & {
      periodicSync?: { register: (tag: string, opts: { minInterval: number }) => Promise<void> };
    }).periodicSync;
    if (periodic) {
      await periodic.register('poc-bible-daily-check', {
        minInterval: 6 * 60 * 60 * 1000, // every 6 hours
      });
      return true;
    }
  } catch {
    // Permission not granted for periodic-background-sync or browser unsupported
  }
  return false;
}

function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

export async function subscribeServerWebPush(params: {
  theme: ThemeId;
  mode: ReadingMode;
}): Promise<boolean> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator) || !('PushManager' in window)) {
    return false;
  }
  if (Notification.permission !== 'granted') return false;

  try {
    const keyRes = await fetch('/api/push/vapid-key');
    if (!keyRes.ok) return false;
    const { configured, publicKey } = (await keyRes.json()) as {
      configured?: boolean;
      publicKey?: string | null;
    };
    if (!configured || !publicKey) return false;

    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) {
      const appKey = urlBase64ToUint8Array(publicKey);
      sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: appKey.buffer as ArrayBuffer,
      });
    }

    const resp = await fetch('/api/push/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'subscribe',
        subscription: sub.toJSON(),
        theme: params.theme,
        mode: params.mode,
      }),
    });
    return resp.ok;
  } catch {
    return false;
  }
}

export async function sendServerTestPush(params: {
  theme: ThemeId;
  mode: ReadingMode;
  payload?: NotificationPayload | null;
}): Promise<boolean> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator) || !('PushManager' in window)) {
    return false;
  }
  try {
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    if (!sub) return false;
    const resp = await fetch('/api/push/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'test',
        subscription: sub.toJSON(),
        theme: params.theme,
        mode: params.mode,
        payload: params.payload ?? undefined,
      }),
    });
    return resp.ok;
  } catch {
    return false;
  }
}
