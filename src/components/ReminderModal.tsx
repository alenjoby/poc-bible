import {
  Bell,
  BellRing,
  BookOpen,
  Check,
  Clock,
  Moon,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type {
  BookJourney,
  BookMeta,
  DailyReminderSettings,
  PlanProgressState,
  ReadingMode,
  ThemeId,
} from '../types';
import {
  getBookJourneyNextStep,
  getPlanNextStep,
  getThemeNotificationIcon,
  registerPeriodicReminderSync,
  sendServerTestPush,
  subscribeServerWebPush,
  type NotificationPayload,
} from '../utils/notificationEngine';
import { BlushPeaceDoveSvg } from './BlushJournalSvgs';
import { MatchaOliveMorningSvg } from './MatchaSageSvgs';

interface ReminderModalProps {
  reminder: DailyReminderSettings;
  mode: ReadingMode;
  theme?: ThemeId;
  books: BookMeta[];
  currentBookId: number;
  currentChapter: number;
  planProgress: PlanProgressState;
  bookJourney: BookJourney | null;
  morningPreview: NotificationPayload | null;
  eveningPreview: NotificationPayload | null;
  onChange: (next: DailyReminderSettings) => void;
  onStartBookJourney: (bookId: number, chapter: number) => void;
  onClearBookJourney: () => void;
  onSendJourneyNow: () => Promise<boolean>;
  onSendDailyNow: () => Promise<boolean>;
  onClose: () => void;
}

const POPULAR_JOURNEY_BOOK_NAMES = ['Psalms', 'Proverbs', 'Matthew', 'Luke', 'John', 'Genesis', 'Romans'];

export function ReminderModal({
  reminder,
  mode,
  theme = 'paper',
  books,
  currentBookId,
  currentChapter,
  planProgress,
  bookJourney,
  morningPreview,
  eveningPreview,
  onChange,
  onStartBookJourney,
  onClearBookJourney,
  onSendJourneyNow,
  onSendDailyNow,
  onClose,
}: ReminderModalProps) {
  const [statusMsg, setStatusMsg] = useState('');
  const [pushConnected, setPushConnected] = useState(false);
  const isMl = mode === 'ml';
  const supported = typeof window !== 'undefined' && 'Notification' in window;
  const permission = supported ? Notification.permission : 'denied';

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator) || !('PushManager' in window)) return;
    void navigator.serviceWorker.ready
      .then((reg) => reg.pushManager.getSubscription())
      .then((sub) => setPushConnected(Boolean(sub)))
      .catch(() => {});
  }, []);

  const isIos =
    typeof navigator !== 'undefined' && /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone =
    typeof window !== 'undefined' &&
    (window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true);

  const planStep = useMemo(
    () => getPlanNextStep(planProgress.activePlanId, books, planProgress.completedChapters),
    [planProgress.activePlanId, books, planProgress.completedChapters]
  );

  const journeyStep = useMemo(
    () => getBookJourneyNextStep(bookJourney, books, mode),
    [bookJourney, books, mode]
  );

  const quickBooks = useMemo(() => {
    const picked: BookMeta[] = [];
    const cur = books.find((b) => b.id === currentBookId);
    if (cur && cur.chaptersMl > 1) picked.push(cur);
    for (const name of POPULAR_JOURNEY_BOOK_NAMES) {
      const match = books.find((b) => b.enName.toLowerCase() === name.toLowerCase());
      if (match && !picked.some((x) => x.id === match.id)) {
        picked.push(match);
      }
    }
    return picked.slice(0, 6);
  }, [books, currentBookId]);

  const enableNotifications = async () => {
    if (!supported) {
      setStatusMsg(
        isIos && !isStandalone
          ? 'On iPhone/iPad, tap Share -> Add to Home Screen, then open POC Bible from your Home Screen to enable alerts.'
          : 'Notifications are not supported in this browser.'
      );
      return;
    }
    const res = await Notification.requestPermission();
    if (res === 'granted') {
      onChange({
        ...reminder,
        enabled: true,
        planRemindersEnabled: reminder.planRemindersEnabled ?? true,
        eveningNudgeEnabled: reminder.eveningNudgeEnabled ?? true,
        dailyVerseEnabled: reminder.dailyVerseEnabled ?? true,
      });
      await registerPeriodicReminderSync();
      const pushOk = await subscribeServerWebPush({ theme, mode });
      setPushConnected(pushOk);
      setStatusMsg(
        pushOk
          ? 'Web Push enabled! Daily alerts will arrive even when the app is closed.'
          : 'Notification Engine enabled! Your daily Plan & Book alerts are scheduled.'
      );
      return true;
    } else {
      setStatusMsg('Please allow notifications in your browser or phone settings.');
      return false;
    }
  };

  const handleTestJourney = async () => {
    if (supported && Notification.permission === 'default') {
      const granted = await enableNotifications();
      if (!granted) return;
    }
    const serverOk = await sendServerTestPush({ theme, mode, payload: morningPreview });
    const ok = serverOk || (await onSendJourneyNow());
    setStatusMsg(
      ok
        ? serverOk
          ? 'Real Web Push sent! Check your notification bar.'
          : 'Journey alert sent! Tap it anytime to open your next reading chapter.'
        : 'Please allow notifications first (on iPhone/iPad, open from your Home Screen icon).'
    );
  };

  const handleTestDaily = async () => {
    if (supported && Notification.permission === 'default') {
      const granted = await enableNotifications();
      if (!granted) return;
    }
    const serverOk = await sendServerTestPush({ theme, mode });
    const ok = serverOk || (await onSendDailyNow());
    setStatusMsg(
      ok
        ? serverOk
          ? 'Real Web Push sent! Check your notification bar.'
          : 'Today’s Word alert sent! Check your notification bar.'
        : 'Please allow notifications first (on iPhone/iPad, open from your Home Screen icon).'
    );
  };

  const currentMeta = books.find((b) => b.id === currentBookId);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4 modal-backdrop"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl border overflow-hidden shadow-2xl modal-sheet"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          color: 'var(--text-primary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div
          className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2">
            {theme === 'blush' ? (
              <BlushPeaceDoveSvg className="w-8 h-6 shrink-0" />
            ) : theme === 'matcha' ? (
              <MatchaOliveMorningSvg className="w-8 h-6 shrink-0" />
            ) : (
              <Bell className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            )}
            <div>
              <h2
                className={`font-semibold text-base leading-tight ${
                  theme === 'blush' && !isMl
                    ? 'blush-heading-en text-2xl'
                    : theme === 'matcha' && !isMl
                      ? 'matcha-heading-en text-lg'
                      : ''
                }`}
              >
                {isMl ? 'സ്മാർട്ട് അലേർട്ട് എഞ്ചിൻ' : 'Smart Notification Engine'}
              </h2>
              <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                {isMl
                  ? 'വായനാ പദ്ധതി, പുസ്തക യാത്ര, പ്രതിദിന വചനം'
                  : 'Daily Plan · Finish-a-Book Reminders · Daily Word'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:opacity-80">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-3.5 max-h-[82dvh] overflow-y-auto text-xs sm:text-sm">
          {/* iOS Home Screen Friendly Tip when needed */}
          {isIos && !isStandalone && (
            <div
              className="p-3 rounded-2xl border text-xs leading-relaxed"
              style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent)', color: 'var(--text-primary)' }}
            >
              <strong>iPhone / iPad Tip:</strong> Tap <strong>Share</strong> -&gt; <strong>Add to Home Screen</strong>, then open POC Bible from the Home Screen icon for native lock-screen notifications.
            </div>
          )}

          {/* 1. Master Enable & Morning Schedule */}
          <div
            className="p-4 rounded-2xl border space-y-3"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-sm">
                    {isMl ? 'പ്രതിദിന അലേർട്ടുകൾ' : 'Daily Word & Journey Alerts'}
                  </span>
                  {permission === 'granted' && (
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent)',
                      }}
                    >
                      {pushConnected ? 'Web Push Active' : 'Local Ready'}
                    </span>
                  )}
                </div>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                  {isMl
                    ? 'സജീവമായ വായനാ പദ്ധതിയും പുസ്തകങ്ങളും പൂർത്തിയാക്കാൻ ഓർമ്മപ്പെടുത്തുന്നു.'
                    : 'Reminds you daily to finish your active Plan, Book Journey, and Daily Word.'}
                </p>
              </div>
              <input
                type="checkbox"
                checked={reminder.enabled && permission === 'granted'}
                onChange={(e) => {
                  if (e.target.checked) void enableNotifications();
                  else onChange({ ...reminder, enabled: false });
                }}
                className="w-4 h-4 accent-[var(--accent)]"
              />
            </div>

            {permission !== 'granted' && (
              <button
                onClick={() => void enableNotifications()}
                className="w-full py-2.5 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <BellRing className="w-3.5 h-3.5" />
                {isMl ? 'നോട്ടിഫിക്കേഷനുകൾ അനുവദിക്കുക' : 'Allow Notifications'}
              </button>
            )}

            <div className="space-y-2 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <label className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  {isMl ? 'പ്രഭാത സമയം' : 'Morning Time'}
                </span>
                <input
                  type="time"
                  value={reminder.time}
                  onChange={(e) => onChange({ ...reminder, time: e.target.value })}
                  className="px-2.5 py-1.5 rounded-lg border text-xs font-medium outline-none shrink-0"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border-subtle)',
                  }}
                />
              </label>

              <label className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                  <Moon className="w-3.5 h-3.5 shrink-0" />
                  {isMl ? 'രാത്രി ഓർമ്മപ്പെടുത്തൽ' : 'Evening Finish'}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <input
                    type="checkbox"
                    checked={reminder.eveningNudgeEnabled !== false}
                    onChange={(e) =>
                      onChange({ ...reminder, eveningNudgeEnabled: e.target.checked })
                    }
                    className="w-3.5 h-3.5 accent-[var(--accent)]"
                  />
                  <input
                    type="time"
                    value={reminder.eveningTime || '20:30'}
                    disabled={reminder.eveningNudgeEnabled === false}
                    onChange={(e) => onChange({ ...reminder, eveningTime: e.target.value })}
                    className="px-2 py-1.5 rounded-lg border text-xs font-medium outline-none disabled:opacity-45"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-primary)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  />
                </div>
              </label>
            </div>

            <div className="flex flex-wrap gap-3 pt-1 text-xs">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={reminder.planRemindersEnabled !== false}
                  onChange={(e) =>
                    onChange({ ...reminder, planRemindersEnabled: e.target.checked })
                  }
                  className="w-3.5 h-3.5 accent-[var(--accent)]"
                />
                <span>{isMl ? 'പദ്ധതി & പുസ്തക യാത്ര' : 'Plan & Book Progress'}</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={reminder.dailyVerseEnabled !== false}
                  onChange={(e) =>
                    onChange({ ...reminder, dailyVerseEnabled: e.target.checked })
                  }
                  className="w-3.5 h-3.5 accent-[var(--accent)]"
                />
                <span>{isMl ? 'ഇന്നത്തെ വചനം' : 'Daily Verse Alerts'}</span>
              </label>
            </div>
          </div>

          {/* 2. Active Journey Tracker (Plan + Single Book Journey) */}
          <div
            className="p-4 rounded-2xl border space-y-3"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 font-semibold text-xs uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                <BookOpen className="w-3.5 h-3.5" />
                {isMl ? 'പുസ്തക യാത്ര (പൂർത്തിയാക്കും വരെ)' : 'Finish-a-Book Journey Tracker'}
              </div>
              {bookJourney && (
                <button
                  onClick={onClearBookJourney}
                  className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full hover:opacity-80"
                  style={{ color: 'var(--text-muted)', backgroundColor: 'var(--bg-surface)' }}
                  title="Stop tracking this book"
                >
                  <Trash2 className="w-3 h-3" />
                  Clear
                </button>
              )}
            </div>

            {planStep && !planStep.finished && (
              <div
                className="p-2.5 rounded-xl border text-xs"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="font-semibold">
                  Active Plan: {isMl ? planStep.plan.titleMl : planStep.plan.titleEn}
                </div>
                <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                  Day {planStep.nextDay} · {planStep.doneCount}/{planStep.totalCount} chapters read ({planStep.leftCount} left)
                </div>
              </div>
            )}

            {journeyStep ? (
              <div
                className="p-2.5 rounded-xl border text-xs"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--accent)' }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold">
                    {isMl ? journeyStep.book.mlName : journeyStep.book.enName} Journey
                  </span>
                  <span className="text-[11px] font-semibold" style={{ color: 'var(--accent)' }}>
                    {journeyStep.doneCount}/{journeyStep.totalChapters} ch
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden mt-1.5" style={{ backgroundColor: 'var(--border-subtle)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.round((journeyStep.doneCount / Math.max(1, journeyStep.totalChapters)) * 100)}%`,
                      backgroundColor: 'var(--accent)',
                    }}
                  />
                </div>
                <p className="text-[11px] mt-1.5" style={{ color: 'var(--text-secondary)' }}>
                  {journeyStep.finished
                    ? 'Book completed!'
                    : `Next reminder points to Chapter ${journeyStep.nextChapter} (${journeyStep.leftCount} left to finish).`}
                </p>
              </div>
            ) : (
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                Pick a book below to receive daily reminders until you finish every chapter:
              </p>
            )}

            <div className="flex flex-wrap gap-1.5">
              {quickBooks.map((b) => {
                const isActive = bookJourney?.bookId === b.id;
                const isCur = b.id === currentBookId;
                return (
                  <button
                    key={b.id}
                    onClick={() => {
                      onStartBookJourney(b.id, isCur ? currentChapter : 1);
                      setStatusMsg(`Tracking ${b.enName}: daily reminders will guide you until finished!`);
                    }}
                    className="px-2.5 py-1 rounded-full border text-[11px] font-medium transition"
                    style={{
                      backgroundColor: isActive ? 'var(--accent)' : 'var(--bg-surface)',
                      color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                      borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                    }}
                  >
                    {isMl ? b.mlName : b.enName}
                    {isCur && currentMeta ? ` (Current)` : ''}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Live Alert Preview & Instant Test Actions */}
          {(morningPreview || eveningPreview) && (
            <div
              className="p-3.5 rounded-2xl border space-y-2.5"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                  <Sparkles className="w-3.5 h-3.5" />
                  Next Notification Preview
                </span>
                {morningPreview?.progressSummary && (
                  <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {morningPreview.progressSummary}
                  </span>
                )}
              </div>
              {morningPreview && (
                <div
                  className="p-2.5 rounded-xl border flex items-start gap-2.5"
                  style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
                >
                  <img
                    src={morningPreview.icon || getThemeNotificationIcon(theme)}
                    alt="Notification theme icon"
                    className="w-10 h-10 rounded-xl shrink-0 border"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-xs">{morningPreview.title}</div>
                    <p className="text-[11px] mt-0.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {morningPreview.body}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => void handleTestJourney()}
                  className="flex-1 min-w-[140px] py-2 px-3 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <BellRing className="w-3.5 h-3.5" />
                  Test Journey Alert Now
                </button>
                <button
                  onClick={() => void handleTestDaily()}
                  className="flex-1 min-w-[140px] py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                  <Check className="w-3.5 h-3.5" />
                  Test Today&apos;s Word
                </button>
              </div>
            </div>
          )}

          {statusMsg && (
            <p className="text-xs font-medium px-1" style={{ color: 'var(--accent)' }}>
              {statusMsg}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
